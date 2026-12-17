#!/usr/bin/env python3
"""adjust_splits_retroactive.py — keep prices_eod on one share basis across splits.

Doctrine (LESSONS 4.21): a ticker's whole stored series sits on the CURRENT
post-split basis. MASSIVE-DAILY writes each close at that day's basis, so after
a split the stored history must be re-based.

Rewritten 2026-12-15 (health sweep, LESSONS 4.69). The first version guessed:
it looked for a price gap that resembled the split factor and multiplied the
history by it. That damaged about 170 stocks in eight months:
  - a small stock dividend (LARK 5%, VABK, GPUS) "matched" any ordinary day, so
    the history was re-multiplied on every run, ~60 times over;
  - the vendor listed one split under two dates (NFE, MULL, COSM) and the
    factor was applied twice;
  - a gap outside the tolerance (CHSN, NAKA) was printed and left.
Nothing is guessed now. The vendor's own split-adjusted series is the truth:

  1. Candidates. Compare stored closes with the vendor's adjusted closes on a
     few reference dates (one grouped call covers every ticker), for tickers
     with a split in the last SPLIT_ADJUST_DAYS days. SPLIT_REPAIR_FULL=1
     compares EVERY ticker on one session a month (the one-off repair).
  2. Repair. For each candidate fetch two years of adjusted daily bars and
     overwrite every stored row that differs. Rows older than the vendor's
     window are scaled by the one ratio measured where the two meet.
Idempotent by construction: a ticker that already agrees is never written.

Only dates already on file are touched: the vendor's history for a symbol can
belong to the company that used the symbol before (SPCX, LAZR).

Env: MASSIVE_API_KEY, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, optional
SPLIT_ADJUST_DAYS (10), SPLIT_MAX_TICKERS (25 a run; the rest wait for the next
of the day's runs), SPLIT_REPAIR_FULL.
"""
import json
import math
import os
import sys
import time
from datetime import date, timedelta
from urllib.error import HTTPError, URLError
from urllib.parse import quote
from urllib.request import Request, urlopen

TOL = 0.004          # 0.4%: both sides are the same vendor's closes
FULL_TOL = 0.02      # across the whole panel, older rows came from another source
THROTTLE = 13        # vendor free tier: 5 calls a minute
VENDOR_DAYS = 725    # vendor free tier: two years of history
CHUNK = 500


def env(k, default=None):
    v = (os.environ.get(k) or "").strip() or default
    if v is None:
        sys.exit(f"missing env {k}")
    return v


def http(url, method="GET", headers=None, body=None, timeout=120):
    data = json.dumps(body).encode() if body is not None else None
    h = dict(headers or {})
    if data is not None:
        h["Content-Type"] = "application/json"
    try:
        with urlopen(Request(url, data=data, headers=h, method=method), timeout=timeout) as r:
            raw = r.read()
            return r.status, (json.loads(raw) if raw else None)
    except HTTPError as e:
        return e.code, e.read()[:300].decode("utf-8", "replace")
    except (URLError, TimeoutError) as e:
        return 599, str(e)


class Db:
    def __init__(self):
        self.url = env("SUPABASE_URL").rstrip("/")
        k = env("SUPABASE_SERVICE_ROLE_KEY")
        self.h = {"apikey": k, "Authorization": f"Bearer {k}"}

    def get(self, path):
        """Every row of a query, in pages of 1,000 (LESSONS 4.19)."""
        out, off = [], 0
        while True:
            for attempt in range(4):
                st, body = http(f"{self.url}/rest/v1/{path}&limit=1000&offset={off}", headers=self.h)
                if st < 300:
                    break
                time.sleep(3 * (attempt + 1))
            else:
                raise RuntimeError(f"GET {path[:80]}: HTTP {st} {body}")
            out += body
            if len(body) < 1000:
                return out
            off += 1000

    def rpc(self, fn, payload, timeout=180):
        st, body = http(f"{self.url}/rest/v1/rpc/{fn}", "POST", self.h, payload, timeout)
        if st >= 300:
            raise RuntimeError(f"rpc {fn}: HTTP {st} {body}")
        return body

    def upsert_prices(self, rows):
        h = dict(self.h, Prefer="resolution=merge-duplicates,return=minimal")
        for i in range(0, len(rows), CHUNK):
            for attempt in range(4):
                st, body = http(f"{self.url}/rest/v1/prices_eod?on_conflict=ticker,trade_date",
                                "POST", h, rows[i:i + CHUNK])
                if st < 300:
                    break
                time.sleep(3 * (attempt + 1))
            else:
                raise RuntimeError(f"upsert: HTTP {st} {body}")


_last_call = [0.0]


def vendor(path):
    key = env("MASSIVE_API_KEY")
    delay = 30
    for _ in range(6):
        wait = THROTTLE - (time.time() - _last_call[0])
        if wait > 0:
            time.sleep(wait)
        _last_call[0] = time.time()
        sep = "&" if "?" in path else "?"
        st, body = http(f"https://api.polygon.io{path}{sep}adjusted=true&apiKey={key}")
        if st == 429 or st >= 500:
            time.sleep(delay)
            delay = min(delay * 2, 240)
            continue
        if st >= 300 or not isinstance(body, dict):
            raise RuntimeError(f"vendor HTTP {st} {str(body)[:150]}")
        return body.get("results") or []
    raise RuntimeError("vendor still refusing after retries")


def off_basis(stored, truth, tol):
    """True when two closes for the same ticker and day are not the same basis."""
    try:
        s, t = float(stored), float(truth)
    except (TypeError, ValueError):
        return False
    return s > 0 and t > 0 and abs(math.log(s / t)) > tol


def plan_repair(stored, bars, tol=TOL):
    """(rows to overwrite, scale for rows older than the vendor's window,
    first shared date). `stored` is [(date, close)] ascending, `bars` is
    {date: vendor row}."""
    shared = [(d, c) for d, c in stored if d in bars]
    if not shared:
        return [], None, None
    fixes = [bars[d] for d, c in shared if off_basis(c, bars[d]["close"], tol)]
    first, c0 = shared[0]
    scale = None
    if stored[0][0] < first and off_basis(c0, bars[first]["close"], tol):
        scale = float(bars[first]["close"]) / float(c0)
    return fixes, scale, first


def repair(db, ticker, today):
    frm = (today - timedelta(days=VENDOR_DAYS)).isoformat()
    res = vendor(f"/v2/aggs/ticker/{quote(ticker)}/range/1/day/{frm}/{today.isoformat()}?limit=50000")
    bars = {}
    for b in res:
        if b.get("c") is None:
            continue
        d = time.strftime("%Y-%m-%d", time.gmtime(b["t"] / 1000))
        bars[d] = {"ticker": ticker, "trade_date": d, "open": b.get("o"), "high": b.get("h"),
                   "low": b.get("l"), "close": b["c"], "volume": b.get("v"), "vwap": b.get("vw"),
                   "transactions": b.get("n"), "source": "massive"}
    stored = [(r["trade_date"], r["close"]) for r in db.get(
        f"prices_eod?select=trade_date,close&ticker=eq.{quote(ticker)}&order=trade_date.asc")]
    fixes, scale, first = plan_repair(stored, bars)
    if scale:
        n = db.rpc("apply_split_adjustment", {"p_ticker": ticker, "p_seam": first, "p_factor": scale})
        print(f"  {ticker}: {n} rows before {first} scaled by {scale:.6g}")
    if fixes:
        db.upsert_prices(fixes)
    orphans = sum(1 for d, _c in stored if first and d >= first and d not in bars)
    print(f"  {ticker}: {len(fixes)} of {len(stored)} rows re-based"
          + (f"; {orphans} stored day(s) the vendor does not list" if orphans else ""))
    return len(fixes)


def main():
    db = Db()
    today = date.today()
    full = env("SPLIT_REPAIR_FULL", "0") == "1"
    cap = int(env("SPLIT_MAX_TICKERS", "25"))
    if full:
        days = [r["trade_date"] for r in db.get(
            "prices_eod?select=trade_date&ticker=eq.SPY&trade_date=gte.2025-01-02&order=trade_date.asc")]
        months = {}
        for d in days:
            months.setdefault(d[:7], d)
        refs = sorted(set(months.values()) | {d for d in days if d in ("2026-04-24", "2026-04-27")} | {days[-2]})
        live = {r["ticker"] for r in db.get(f"prices_eod?select=ticker&trade_date=eq.{days[-2]}&order=ticker.asc")}
        found = {}
        for d in refs:
            truth = {b["T"]: b.get("c") for b in vendor(f"/v2/aggs/grouped/locale/us/market/stocks/{d}")}
            rows = db.get(f"prices_eod?select=ticker,close&trade_date=eq.{d}&order=ticker.asc")
            bad = [r["ticker"] for r in rows if r["ticker"] in live and off_basis(r["close"], truth.get(r["ticker"]), FULL_TOL)]
            for t in bad:
                found[t] = found.get(t, 0) + 1
            print(f"{d}: {len(rows)} stored, {len(bad)} off basis")
        cands = sorted(found, key=lambda t: -found[t])
        print(f"full check: {len(cands)} tickers to repair: {', '.join(cands[:600])}")
    else:
        lookback = int(env("SPLIT_ADJUST_DAYS", "10"))
        since = (today - timedelta(days=lookback)).isoformat()
        splits = db.get(f"splits?select=ticker,execution_date&execution_date=gte.{since}"
                        f"&execution_date=lte.{today.isoformat()}&order=execution_date.desc")
        tickers = list(dict.fromkeys(s["ticker"] for s in splits))
        print(f"splits executed since {since}: {len(splits)} ({len(tickers)} tickers)")
        if not tickers and not (os.environ.get("SPLIT_EXTRA_TICKERS") or "").strip():
            return
        # One session before every split in the window, and the newest full one.
        days = [r["trade_date"] for r in db.get(
            f"prices_eod?select=trade_date&ticker=eq.SPY&source=eq.massive"
            f"&trade_date=gte.{(today - timedelta(days=lookback + 8)).isoformat()}&order=trade_date.asc")]
        before = [d for d in days if d < since]
        refs = list(dict.fromkeys(([before[-1]] if before else []) + days[-1:]))
        quoted = ",".join(f'"{t}"' for t in tickers)
        found = {}
        for d in refs:
            truth = {b["T"]: b.get("c") for b in vendor(f"/v2/aggs/grouped/locale/us/market/stocks/{d}")}
            rows = db.get(f"prices_eod?select=ticker,close&trade_date=eq.{d}&ticker=in.({quote(quoted)})&order=ticker.asc")
            for r in rows:
                if off_basis(r["close"], truth.get(r["ticker"]), TOL):
                    found[r["ticker"]] = 1
        # A stock halted on the older reference date has nothing to compare
        # there, so its whole history can sit on the pre-split basis unseen
        # (OPTT, halted Dec 3-11 around a 6.6:1 reverse split). Read it.
        older = {r["ticker"] for r in db.get(
            f"prices_eod?select=ticker&trade_date=eq.{refs[0]}&ticker=in.({quote(quoted)})&order=ticker.asc")}
        for t in {r["ticker"] for r in rows} - older:
            hist = db.get(f"prices_eod?select=trade_date&ticker=eq.{quote(t)}"
                          f"&trade_date=lt.{refs[0]}&order=trade_date.desc")
            if hist:
                found.setdefault(t, 1)
        # A seam inside the window (a day or two on the wrong basis between
        # two right ones) is invisible on the two reference dates.
        prev = {}
        for r in db.get(f"prices_eod?select=ticker,trade_date,close&ticker=in.({quote(quoted)})"
                        f"&trade_date=gte.{refs[0]}&order=ticker.asc,trade_date.asc"):
            t, c = r["ticker"], float(r["close"] or 0)
            p = prev.get(t)
            if p and c and not 0.6 <= c / p <= 1.7:
                found.setdefault(t, 1)
            prev[t] = c
        cands = [t for t in tickers if t in found]
        print(f"{len(cands)} off the vendor's basis: {', '.join(cands[:40])}")
        if len(cands) > cap:
            print(f"  repairing {cap} now, {len(cands) - cap} on the next run")
            cands = cands[:cap]
    # Named by hand: stocks that have stopped trading. Both passes above look
    # only at names with a recent close, so these kept a pre-split history
    # behind a re-based one (VSEE $17.00 -> $0.21 overnight; 2026-12-17).
    extra = [x for x in env("SPLIT_EXTRA_TICKERS", "-").split() if x != "-"]
    cands += [x for x in extra if x not in cands]
    failed = []
    for t in cands:
        try:
            repair(db, t, today)
        except Exception as e:  # noqa: BLE001 - one ticker never stops the rest
            failed.append(t)
            print(f"  {t}: FAILED {e}")
    if failed:
        print(f"WARNING - {len(failed)} ticker(s) not repaired this run: {', '.join(failed)}")
    n = db.rpc("relabel_reused_ticker_rows", {})
    print(f"reused symbols: {n} row(s) of an earlier company moved to <SYMBOL>_old")
    if full:
        print(f"stock_facts_build: {db.rpc('stock_facts_build', {}, 600)}")
    print("split re-basing pass complete")


def selftest():
    b = {d: {"close": c} for d, c in [("2026-04-24", 25.7), ("2026-04-27", 25.9), ("2026-04-28", 26.0)]}
    # history before the window on the wrong basis, one right day, one wrong
    st = [("2024-01-02", 0.5), ("2026-04-24", 1.285), ("2026-04-27", 25.9), ("2026-04-28", 1.3)]
    fx, sc, first = plan_repair(st, b)
    assert [r["close"] for r in fx] == [25.7, 26.0] and first == "2026-04-24" and abs(sc - 20) < 1e-9
    assert plan_repair([("2026-04-27", 25.9), ("2026-04-28", 26.0)], b) == ([], None, "2026-04-27")
    assert plan_repair([("2020-01-02", 5.0)], b) == ([], None, None)
    # an ordinary day in a stock that paid a 5% stock dividend is not a seam
    assert not off_basis(28.82, 28.82, TOL) and off_basis(28.82, 28.82 / 1.05, TOL)
    print("selftest OK")


if __name__ == "__main__":
    selftest() if "--selftest" in sys.argv else main()
