#!/usr/bin/env python3
"""backfill_panel_gap.py — fill the pre-2026-04-27 hole in the full prices_eod panel.

Health sweep 2026-12-14 (LESSONS 4.66). The full Massive panel (every US listing,
~12,000 a day) only starts on 2026-04-27; before that prices_eod holds the
~3,600-name deep universe (yfinance bootstrap). 8,405 tickers therefore had a
first close of 2026-04-27, and every page treated that first close as the
listing date: /ticker/BRK.A read "Since listing (Apr 27)", the Watchlist printed
"—" for MINT's YTD and 52-week figures, and risk figures were "since listing".

This walks every weekday from START to END, asks Massive for that day's grouped
daily bars (split-adjusted, the same call MASSIVE-DAILY makes) and INSERTS only
rows that are not already there (resolution=ignore-duplicates), so the deep
yfinance history and the canonical rows are never touched. A day already
holding >= SKIP_IF_ROWS rows is skipped, so re-runs are cheap and idempotent.
Free-tier throttle: one Massive call every 15 s. Ends by rebuilding stock_facts.
"""
import json, os, sys, time
from datetime import date, timedelta
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError

START = os.environ.get("GAP_START", "2025-12-01")
END = os.environ.get("GAP_END", "2026-04-24")
SKIP_IF_ROWS = int(os.environ.get("GAP_SKIP_IF_ROWS", "10000"))
THROTTLE = 15
CHUNK = 1000

def env(n):
    v = os.environ.get(n, "").strip()
    if not v:
        raise SystemExit(f"missing env var: {n}")
    return v

KEY = env("MASSIVE_API_KEY"); URL = env("SUPABASE_URL").rstrip("/"); SK = env("SUPABASE_SERVICE_ROLE_KEY")
HDR = {"apikey": SK, "Authorization": f"Bearer {SK}"}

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
    except URLError as e:
        return 599, str(e)

def has_rows(d):
    st, body = http(f"{URL}/rest/v1/prices_eod?select=ticker&trade_date=eq.{d}&limit=1&offset={SKIP_IF_ROWS - 1}", headers=HDR)
    return st < 300 and isinstance(body, list) and len(body) > 0

def grouped(d):
    delay = 30
    for attempt in range(6):
        st, body = http(f"https://api.polygon.io/v2/aggs/grouped/locale/us/market/stocks/{d}?adjusted=true&apiKey={KEY}")
        if st == 429:
            print(f"  {d}: 429, sleeping {delay}s"); time.sleep(delay); delay = min(delay * 2, 480); continue
        if st >= 300 or not isinstance(body, dict):
            raise RuntimeError(f"{d}: HTTP {st} {str(body)[:200]}")
        return body.get("results") or []
    raise RuntimeError(f"{d}: still 429 after retries")

def insert(rows):
    h = dict(HDR); h["Prefer"] = "resolution=ignore-duplicates,return=minimal"
    for i in range(0, len(rows), CHUNK):
        for attempt in range(4):
            st, body = http(f"{URL}/rest/v1/prices_eod?on_conflict=ticker,trade_date", "POST", h, rows[i:i + CHUNK])
            if st < 300:
                break
            print(f"  insert chunk {i}: HTTP {st} {body} (attempt {attempt + 1})"); time.sleep(5 * (attempt + 1))
        else:
            raise RuntimeError(f"insert failed at chunk {i}")

def main():
    d, end = date.fromisoformat(START), date.fromisoformat(END)
    filled = days = 0
    while d <= end:
        ds = d.isoformat()
        if d.weekday() < 5:
            if has_rows(ds):
                print(f"{ds}: already full, skipped")
            else:
                res = grouped(ds)
                seen = {}
                for b in res:
                    t = b.get("T")
                    if t and b.get("c") is not None:
                        seen[t] = {"ticker": t, "trade_date": ds, "open": b.get("o"), "high": b.get("h"), "low": b.get("l"),
                                   "close": b.get("c"), "volume": b.get("v"), "vwap": b.get("vw"),
                                   "transactions": b.get("n"), "source": "massive"}
                rows = list(seen.values())
                if rows:
                    insert(rows); filled += len(rows); days += 1
                print(f"{ds}: {len(rows)} bars offered (existing rows kept)")
                time.sleep(THROTTLE)
        d += timedelta(days=1)
    print(f"done: {days} sessions, {filled} bars offered")
    st, body = http(f"{URL}/rest/v1/rpc/stock_facts_build", "POST", HDR, {}, timeout=600)
    print(f"stock_facts_build: HTTP {st} {str(body)[:200]}")

if __name__ == "__main__":
    main()
