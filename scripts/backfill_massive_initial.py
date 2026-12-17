#!/usr/bin/env python3
"""
backfill_massive_initial.py — one-shot initial population of the
Massive-sourced tables added by migration 032.

Usage:
    python3 scripts/backfill_massive_initial.py

What it does
------------
1. Reference Tickers (paginated, ~12 calls)  -> universe_master upsert
2. Daily Market Summary (1 call, most recent  -> prices_eod upsert
   trading day)
3. Dividends (last 90 days)                   -> dividends upsert
4. Splits   (last 365 days)                   -> splits upsert
5. Updates pipeline_health rows on success

Designed for the Massive Basic free tier — sleeps 13s between paginated
calls to stay under 5 calls/minute.

Reads MASSIVE_API_KEY, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY from
environment OR from the repo's .env.local (sibling to this script's
parent).
"""
import json
import os
import re
import sys
import time
from datetime import date, timedelta, datetime, timezone
from urllib.request import Request, urlopen
from urllib.parse import urlencode
from urllib.error import HTTPError, URLError

THROTTLE_SECONDS = 15       # 60 / 5 calls per minute, +25% margin (PR was 13s — May 2 still 429'd)
PAGE_SIZE = 1000


# NYSE full-day holidays (LESSONS 4.57) — the Yahoo same-day fallback must not
# treat one as a session Massive is missing.
NYSE_FULL_HOLIDAYS = {
    "2026-01-01", "2026-01-19", "2026-02-16", "2026-04-03", "2026-05-25",
    "2026-06-19", "2026-07-03", "2026-09-07", "2026-11-26", "2026-12-25",
    "2027-01-01", "2027-01-18", "2027-02-15", "2027-03-26", "2027-05-31",
    "2027-06-18", "2027-07-05", "2027-09-06", "2027-11-25", "2027-12-24",
}

def env(name, dotenv=None):
    """Read env var from os.environ or .env.local fallback."""
    if name in os.environ and os.environ[name]:
        return os.environ[name]
    if dotenv and name in dotenv:
        return dotenv[name]
    raise SystemExit(f"missing env var: {name}")

def load_dotenv():
    """Load /sessions/.../market-dashboard/.env.local if present."""
    paths = [
        "/sessions/blissful-wonderful-pasteur/mnt/macrotilt/market-dashboard/.env.local",
        os.path.join(os.path.dirname(__file__), "..", ".env.local"),
    ]
    out = {}
    for p in paths:
        if os.path.exists(p):
            with open(p) as f:
                for line in f:
                    line = line.strip()
                    if not line or line.startswith("#") or "=" not in line:
                        continue
                    k, v = line.split("=", 1)
                    out[k.strip()] = v.strip()
            break
    return out

def http_json(url, method="GET", headers=None, body=None, timeout=60):
    headers = dict(headers or {})
    data = None
    if body is not None:
        data = json.dumps(body).encode("utf-8")
        headers.setdefault("Content-Type", "application/json")
    req = Request(url, data=data, headers=headers, method=method)
    try:
        with urlopen(req, timeout=timeout) as r:
            payload = r.read()
            return r.status, json.loads(payload) if payload else None
    except HTTPError as e:
        return e.code, json.loads(e.read() or b"{}")
    except URLError as e:
        return 0, {"error": str(e)}


def http_json_retry(url, max_attempts=5, **kwargs):
    """Retry wrapper that backs off exponentially on HTTP 429.

    Polygon free tier hits 429 on universe pagination when consumed too
    quickly. The May 2 2026 incident: a single 429 on universe page 2
    killed the entire MASSIVE-DAILY run. With this wrapper, the same
    429 sleeps 30s, 60s, 120s, 240s, 480s and then gives up.
    """
    delay = 30
    for attempt in range(1, max_attempts + 1):
        status, body = http_json(url, **kwargs)
        if status != 429:
            return status, body
        print(f"  HTTP 429 on attempt {attempt}/{max_attempts}; sleeping {delay}s before retry")
        time.sleep(delay)
        delay = min(delay * 2, 480)
    return status, body

def dedupe_by_keys(rows, keys):
    """Keep the LAST row for each (k1,k2,...) tuple.  Polygon dividends
    sometimes return multiple records for the same (ticker, ex_date, type)
    when records are revised; PostgREST chokes on ON CONFLICT DO UPDATE
    seeing duplicates in the same chunk.  De-duping client-side is the
    simplest fix."""
    seen = {}
    for r in rows:
        k = tuple(r.get(k) for k in keys)
        seen[k] = r
    return list(seen.values())

def supabase_upsert(sb_url, sb_key, table, rows, on_conflict):
    """Chunked upsert via PostgREST with on_conflict resolution."""
    if not rows:
        return 0
    headers = {
        "apikey": sb_key,
        "Authorization": f"Bearer {sb_key}",
        "Prefer": "resolution=merge-duplicates,return=minimal",
    }
    url = f"{sb_url}/rest/v1/{table}?on_conflict={on_conflict}"
    upserted = 0
    CHUNK = 500
    for i in range(0, len(rows), CHUNK):
        slice_ = rows[i:i + CHUNK]
        status, body = http_json(url, method="POST", headers=headers, body=slice_)
        if status >= 300:
            raise SystemExit(f"upsert {table} chunk {i}: HTTP {status} {body}")
        upserted += len(slice_)
    return upserted

def supabase_patch(sb_url, sb_key, table, filter_, patch):
    headers = {
        "apikey": sb_key,
        "Authorization": f"Bearer {sb_key}",
        "Content-Type": "application/json",
        "Prefer": "return=minimal",
    }
    url = f"{sb_url}/rest/v1/{table}?{filter_}"
    status, body = http_json(url, method="PATCH", headers=headers, body=patch)
    if status >= 300:
        raise SystemExit(f"patch {table}: HTTP {status} {body}")

def write_pipeline_run(sb_url, sb_key, pipeline_name, status,
                       rows_processed=None, duration_seconds=None, error=None):
    """Stamp pipeline_runs with last successful (or failed) run.

    Migration 040 introduced this table so freshness chips can reflect
    'did the pipeline run today' rather than 'did new rows land today'.
    See pipeline-health-check edge fn — it reads from here for massive-*
    chips."""
    now_iso = datetime.now(timezone.utc).isoformat()
    headers = {
        "apikey": sb_key,
        "Authorization": f"Bearer {sb_key}",
        "Content-Type": "application/json",
        "Prefer": "resolution=merge-duplicates,return=minimal",
    }
    body = [{
        "pipeline_name":    pipeline_name,
        "last_run_at":      now_iso,
        "last_run_status":  status,
        "last_error":       error,
        "rows_processed":   rows_processed,
        "duration_seconds": duration_seconds,
        "updated_at":       now_iso,
    }]
    url = f"{sb_url}/rest/v1/pipeline_runs?on_conflict=pipeline_name"
    s, b = http_json(url, method="POST", headers=headers, body=body)
    if s >= 300:
        # Don't fail the whole run for a registry-write hiccup; the
        # data tables are already populated. Log + continue.
        print(f"  [pipeline_runs] write {pipeline_name} status={status} HTTP {s}: {b}")


def update_health(sb_url, sb_key, indicator_id, status, error=None,
                  data_as_of=None, coverage_pct=None, expected_next_run=None):
    """
    Writes a pipeline_health row.

    Phase 1b - Data Steward overhaul (2026-05-12). The signature now
    accepts three new columns added by migration 054:

      data_as_of         The trading-day / observation-date of the LATEST
                         data point this run produced. NOT the cron time.
                         For prices_eod we pass the actual trade_date used
                         (date_used in the EOD branch); for universe we
                         pass today (current state); for corp actions
                         likewise today.

      coverage_pct       rows_written / rows_expected * 100. Catches
                         silent coverage failures (e.g. a 'success' that
                         only pulled 2,000 of 12,500 expected). Pass None
                         for elements that don't have a knowable
                         denominator.

      expected_next_run  When this pipeline is next due per
                         pipeline_schedule.yml. Floor of +24h applied if
                         the caller doesn't pass one.

    The freshness chips on the site rebind to pipeline_health.data_as_of
    in Phase 2 so the day Joe sees on a chip is the actual trading day
    the value is from, not 'today 4:07 AM ET because the cron ran'.
    """
    now = datetime.now(timezone.utc)
    now_iso = now.isoformat()
    patch = {
        "last_check_at": now_iso,
        "status": status,
        "last_error": error,
    }
    if status == "green":
        patch["last_good_at"] = now_iso
        patch["prev_status"] = "red"  # we know we started red
    # Phase 1b additions ------------------------------------------------
    if data_as_of is not None:
        if hasattr(data_as_of, "isoformat"):
            patch["data_as_of"] = data_as_of.isoformat()
        else:
            # YYYY-MM-DD -> EOD timestamp at 20:00 UTC (16:00 EDT close)
            patch["data_as_of"] = f"{data_as_of}T20:00:00+00:00"
    if coverage_pct is not None:
        patch["coverage_pct"] = float(coverage_pct)
    if expected_next_run is None:
        expected_next_run = now + timedelta(hours=24)
    if hasattr(expected_next_run, "isoformat"):
        patch["expected_next_run"] = expected_next_run.isoformat()
    else:
        patch["expected_next_run"] = expected_next_run
    supabase_patch(sb_url, sb_key, "pipeline_health",
                   f"indicator_id=eq.{indicator_id}", patch)

def fetch_paginated(base_url, params, key, throttle=True, label=""):
    """Generic paginated fetch for Massive (Polygon) v3 endpoints."""
    out = []
    params = dict(params)
    params["apiKey"] = key
    url = f"{base_url}?{urlencode(params)}"
    page = 0
    while url:
        page += 1
        status, body = http_json_retry(url, timeout=60)
        if status >= 300:
            raise SystemExit(f"{label} page {page} HTTP {status}: {body}")
        results = body.get("results", []) if isinstance(body, dict) else []
        out.extend(results)
        next_url = body.get("next_url") if isinstance(body, dict) else None
        if next_url:
            sep = "&" if "?" in next_url else "?"
            url = f"{next_url}{sep}apiKey={key}"
        else:
            url = None
        print(f"  [{label}] page {page} +{len(results)} (cum {len(out)})")
        if url and throttle:
            time.sleep(THROTTLE_SECONDS)
    return out

def vendor_spelling(ticker):
    """How the vendor's dividend and split files spell one of our symbols, or
    None when both sides spell it the same way.

    Prices, names and our own pages write a share class after a dot (BF.B) and
    a preferred with a small p (BACpK). The dividend file writes BFB and BACPRK
    (LESSONS 4.77)."""
    m = re.fullmatch(r"([A-Z]+)\.([A-Z])", ticker)
    if m:
        return m.group(1) + m.group(2)
    m = re.fullmatch(r"([A-Z]+)p([A-Z]*)", ticker)
    if m:
        return f"{m.group(1)}PR{m.group(2)}"
    return None


def listed_symbol_map(sb_url, sb_key):
    """{vendor spelling: our symbol} for every listed class share and preferred.
    A spelling that is itself a listed symbol is left out: it belongs to that
    other company."""
    headers = {"apikey": sb_key, "Authorization": f"Bearer {sb_key}"}
    listed, step, off = set(), 1000, 0
    while True:
        status, body = http_json(
            f"{sb_url}/rest/v1/ticker_reference?select=ticker&order=ticker&limit={step}&offset={off}",
            headers=headers)
        if status >= 300 or not isinstance(body, list):
            raise RuntimeError(f"ticker_reference read: HTTP {status} {body}")
        listed.update(r["ticker"] for r in body)
        if len(body) < step:
            break
        off += step
    pairs = ((vendor_spelling(t), t) for t in listed)
    return {v: t for v, t in pairs if v and v not in listed}


def use_listed_symbols(rows, symbol_map):
    """Rewrite each row's ticker to ours. Rows the vendor already spells our way
    go last, so dedupe_by_keys keeps them when it sends both spellings."""
    renamed = [{**r, "ticker": symbol_map[r["ticker"]]} for r in rows if r["ticker"] in symbol_map]
    return renamed + [r for r in rows if r["ticker"] not in symbol_map]


def copy_vendor_spelled_dividends(sb_url, sb_key, symbol_map):
    """Copy dividends already stored under the vendor's spelling to our symbol.
    Insert only: a row our symbol already has is left as it is, nothing is
    deleted, and a second run adds nothing."""
    headers = {"apikey": sb_key, "Authorization": f"Bearer {sb_key}"}
    cols = "ticker,ex_dividend_date,pay_date,record_date,declaration_date,cash_amount,currency,frequency,dividend_type"
    names, copied = sorted(symbol_map), 0
    for i in range(0, len(names), 60):   # 60 names x ~12 rows a year stays under the 1,000-row page
        status, rows = http_json(
            f"{sb_url}/rest/v1/dividends?select={cols}&ticker=in.({','.join(names[i:i + 60])})&limit=1000",
            headers=headers)
        if status >= 300 or not isinstance(rows, list):
            raise RuntimeError(f"dividends read: HTTP {status} {rows}")
        rows = use_listed_symbols(rows, symbol_map)
        if not rows:
            continue
        status, body = http_json(
            f"{sb_url}/rest/v1/dividends?on_conflict=ticker,ex_dividend_date,dividend_type",
            method="POST", body=rows,
            headers={**headers, "Prefer": "resolution=ignore-duplicates,return=minimal"})
        if status >= 300:
            raise RuntimeError(f"dividends copy: HTTP {status} {body}")
        copied += len(rows)
    print(f"  class shares and preferreds: {copied} stored dividend rows checked under our symbols")


# ─────────────────────────────────────────────────────────────────────
# main
# ─────────────────────────────────────────────────────────────────────

def main():
    dotenv = load_dotenv()
    KEY  = env("MASSIVE_API_KEY", dotenv)
    URL  = env("SUPABASE_URL", dotenv)
    SK   = env("SUPABASE_SERVICE_ROLE_KEY", dotenv)

    started = time.time()
    print(f"[backfill] start  ts={datetime.now(timezone.utc).isoformat()}")

    # 1) Universe Master
    print("\n[1/4] Universe Master (Reference Tickers, paginated)…")
    try:
        rows = fetch_paginated(
            "https://api.polygon.io/v3/reference/tickers",
            {"market": "stocks", "active": "true", "limit": PAGE_SIZE,
             "order": "asc", "sort": "ticker"},
            KEY, throttle=True, label="universe",
        )
        um_rows = [{
            "ticker":           t.get("ticker"),
            "name":             t.get("name"),
            "market":           t.get("market") or "stocks",
            "locale":           t.get("locale") or "us",
            "primary_exchange": t.get("primary_exchange"),
            "type":             t.get("type"),
            "active":           bool(t.get("active", True)),
            "currency_name":    t.get("currency_name") or "usd",
            "cik":              t.get("cik"),
            "composite_figi":   t.get("composite_figi"),
            "share_class_figi": t.get("share_class_figi"),
            "last_updated_utc": t.get("last_updated_utc"),
        } for t in rows if t.get("ticker")]
        um_rows = dedupe_by_keys(um_rows, ["ticker"])
        n = supabase_upsert(URL, SK, "universe_master", um_rows, "ticker")
        print(f"  upserted {n} into universe_master")
        # Phase 1b: report data_as_of (current date — universe is "snapshot of now")
        # and coverage_pct relative to the manifest-declared expected universe
        # (~12,562 US-listed equities per data_manifest.json market.universe-massive).
        EXPECTED_UNIVERSE = 12562
        cov = (len(um_rows) / EXPECTED_UNIVERSE) * 100 if um_rows else 0
        update_health(URL, SK, "massive-universe", "green",
                      data_as_of=date.today(),
                      coverage_pct=cov)
        write_pipeline_run(URL, SK, "massive-universe", "success", rows_processed=len(um_rows))
    except Exception as e:
        update_health(URL, SK, "massive-universe", "red", str(e))
        write_pipeline_run(URL, SK, "massive-universe", "failure", error=str(e))
        raise

    # 2) Daily EOD Prices — most recent trading day.  We try T-0 first
    #    (today's close — Polygon publishes within minutes of 4PM ET on
    #    Basic tier), then fall back T-1, T-2, T-3, T-4 (covers weekends
    #    + market holidays + the case where this script runs before today's
    #    bars have published).
    #
    #    BUG FIX 2026-05-04: prior loop was range(1, 6) — never asked for
    #    today's date, so the script always lagged 1 trading day even when
    #    run after market close. Joe caught the discrepancy vs his Chase
    #    holdings. Now starts at back=0 (today) and falls back if today
    #    isn't published yet.
    print("\n[2/4] Daily EOD Prices (Daily Market Summary, 1 call)…")
    try:
        eod_rows = []
        date_used = None
        for back in range(0, 6):
            d = (date.today() - timedelta(days=back)).isoformat()
            url = (f"https://api.polygon.io/v2/aggs/grouped/locale/us/"
                   f"market/stocks/{d}?adjusted=true&apiKey={KEY}")
            status, body = http_json_retry(url, timeout=60)
            if status >= 300 or not isinstance(body, dict):
                print(f"  {d}: HTTP {status} {body}")
                continue
            results = body.get("results", []) or []
            if results:
                date_used = d
                eod_rows = [{
                    "ticker":       b.get("T"),
                    "trade_date":   d,
                    "open":         b.get("o"),
                    "high":         b.get("h"),
                    "low":          b.get("l"),
                    "close":        b.get("c"),
                    "volume":       b.get("v"),
                    "vwap":         b.get("vw"),
                    "transactions": b.get("n"),
                    "source":       "massive",
                } for b in results if b.get("T")]
                print(f"  {d}: {len(eod_rows)} bars")
                break
            else:
                print(f"  {d}: no bars (probably non-trading day)")
        if not eod_rows:
            raise RuntimeError("no trading day with bars in last 5 days")
        eod_rows = dedupe_by_keys(eod_rows, ["ticker","trade_date"])
        n = supabase_upsert(URL, SK, "prices_eod", eod_rows, "ticker,trade_date")
        print(f"  upserted {n} into prices_eod for {date_used}")
        # Phase 1b: data_as_of = the actual trade_date used (not today). This is
        # the single most important freshness signal in the whole site — it's
        # what the consumer chips will rebind to in Phase 2 so "Last close: Mon
        # May 11" comes from THIS field, not 'today 4:07 AM ET'.
        EXPECTED_EOD = 12500
        cov = (len(eod_rows) / EXPECTED_EOD) * 100 if eod_rows else 0
        update_health(URL, SK, "massive-eod", "green",
                      data_as_of=date_used,
                      coverage_pct=cov)
        write_pipeline_run(URL, SK, "massive-eod", "success", rows_processed=len(eod_rows))
    except Exception as e:
        update_health(URL, SK, "massive-eod", "red", str(e))
        write_pipeline_run(URL, SK, "massive-eod", "failure", error=str(e))
        raise

    # 2.5) Same-day fallback via Yahoo for the names the user actually
    #      looks at. Polygon's grouped Daily Market Summary endpoint
    #      returns HTTP 403 NOT_AUTHORIZED on Basic tier for today's
    #      date until T+1, so prices_eod sits a trading day behind
    #      between market close and tomorrow morning's ingest.
    #
    #      Yahoo's free chart endpoint publishes today's close within
    #      minutes of the bell, so we pull it for the union of
    #      (active positions ∪ watchlist ∪ today's scored scan universe).
    #      The eod-same-day edge function upserts the bar with
    #      source='yahoo-sameday'; the next morning's Polygon run
    #      overwrites those rows with the canonical Massive bar via
    #      the same (ticker, trade_date) upsert key.
    #
    #      This step is skipped only when the Polygon step already
    #      landed today's date — otherwise it always fires (idempotent
    #      on weekends + holidays: Yahoo returns the most recent
    #      session, which is already in the table).
    today_utc = date.today().isoformat()
    # 2026-11-23 (health sweep): skip when Massive already holds the last
    # COMPLETED New York session. Before this, every weekend run (and every
    # run on a weekday morning or evening once the panel had landed) asked
    # Yahoo for "the latest bar", got the very session Massive had just
    # written, and upserted it over the canonical bar on the same
    # (ticker, trade_date) key: on Sat 2026-11-21 ~500 Friday rows (AAPL,
    # SPY...) were rewritten as yahoo-sameday with Yahoo's volume and float
    # closes (342.5599975...) and stayed that way all weekend. The fallback
    # exists only to supply a session Massive does not have yet.
    try:
        from zoneinfo import ZoneInfo
        ny = datetime.now(ZoneInfo("America/New_York"))
        last_done = ny.date()
        if ny.weekday() >= 5 or (ny.hour, ny.minute) < (16, 5):
            last_done -= timedelta(days=1)
        # 2026-11-27 (health sweep, LESSONS 4.57): an NYSE holiday is not a
        # session either. At 01:17 ET the day after Thanksgiving this took
        # Thursday 11-26 as "last completed", saw Massive at 11-25, fired the
        # fallback and rewrote 519 canonical Wednesday rows as yahoo-sameday.
        while last_done.weekday() >= 5 or last_done.isoformat() in NYSE_FULL_HOLIDAYS:
            last_done -= timedelta(days=1)
        last_done = last_done.isoformat()
    except Exception:
        last_done = today_utc
    if date_used and date_used >= last_done:
        print(f"\n[2.5/5] Yahoo same-day fallback skipped: Massive already has {date_used}, "
              f"the last completed New York session ({last_done})")
    elif date_used != today_utc:
        print(f"\n[2.5/5] Yahoo same-day fallback (Polygon landed {date_used}, today is {today_utc})…")
        try:
            # Build the universe of names worth pulling intraday — the
            # tickers the user actually sees on screen.
            sb_headers = {
                "apikey": SK,
                "Authorization": f"Bearer {SK}",
            }
            # (0) Benchmark ETFs — ALWAYS included (2026-07-21 fix).
            #     The Paper page index comps (SPY/QQQ/DIA/IWM) read
            #     prices_eod. On 2026-07-21 Polygon's T+0 batch hadn't
            #     published by the last evening fire, the fallback
            #     universe (positions ∪ watchlist ∪ scan) didn't contain
            #     the benchmark ETFs, and the Paper page rendered
            #     MONDAY's index moves labeled as "today" all evening
            #     while the book's NAV was current. Benchmarks must be
            #     same-day fresh whenever the book is.
            tickers_set = {"SPY", "QQQ", "DIA", "IWM"}

            # (a) Active positions
            status, body = http_json(
                f"{URL}/rest/v1/positions?select=ticker&closed_at=is.null",
                headers=sb_headers,
            )
            if status < 300 and isinstance(body, list):
                for r in body:
                    t = (r.get("ticker") or "").strip().upper()
                    if t: tickers_set.add(t)

            # (b) Watchlist
            status, body = http_json(
                f"{URL}/rest/v1/watchlist_items?select=ticker",  # table is watchlist_items (watchlist 404s)
                headers=sb_headers,
            )
            if status < 300 and isinstance(body, list):
                for r in body:
                    t = (r.get("ticker") or "").strip().upper()
                    if t: tickers_set.add(t)

            # (c) Today's scored scan universe — restricted to TOP 500
            #     by MT Score so we stay well under Yahoo's gentle
            #     rate limit. Anything outside the top 500 won't show
            #     in the Trading Opps surface anyway.
            status, body = http_json(
                f"{URL}/rest/v1/signal_intel_v5_daily?select=ticker&scan_date=eq.{today_utc}&order=mt_score.desc.nullslast&limit=500",
                headers=sb_headers,
            )
            if status < 300 and isinstance(body, list):
                for r in body:
                    t = (r.get("ticker") or "").strip().upper()
                    if t: tickers_set.add(t)

            tickers = sorted(tickers_set)
            print(f"  union of (positions ∪ watchlist ∪ top-500 scan) = {len(tickers)} tickers")

            if tickers:
                # Call the eod-same-day edge function in chunks of 100
                # to stay within the function wall-clock budget.
                fn_url = f"{URL}/functions/v1/eod-same-day"
                fn_headers = {
                    "Authorization": f"Bearer {SK}",
                    "Content-Type": "application/json",
                }
                CHUNK = 100
                total_written = 0
                total_errors = 0
                for i in range(0, len(tickers), CHUNK):
                    chunk = tickers[i:i+CHUNK]
                    status, body = http_json(
                        fn_url, method="POST",
                        headers=fn_headers,
                        body={"tickers": chunk},
                    )
                    if status >= 300:
                        print(f"  chunk {i}-{i+len(chunk)} HTTP {status}: {body}")
                        continue
                    total_written += body.get("written", 0) if isinstance(body, dict) else 0
                    total_errors += len(body.get("errors", []) if isinstance(body, dict) else [])
                print(f"  Yahoo fallback: wrote {total_written}/{len(tickers)} same-day rows, {total_errors} errors")
        except Exception as e:
            print(f"  Yahoo same-day fallback failed (non-fatal): {e}")

    # 3) Dividends — last 90 days
    print("\n[3/4] Dividends (last 90 days)…")
    time.sleep(THROTTLE_SECONDS)
    try:
        cutoff = (date.today() - timedelta(days=int(os.environ.get("DIVIDENDS_DAYS", "90")))).isoformat()
        rows = fetch_paginated(
            "https://api.polygon.io/v3/reference/dividends",
            {"ex_dividend_date.gte": cutoff, "limit": PAGE_SIZE,
             "order": "desc", "sort": "ex_dividend_date"},
            KEY, throttle=True, label="dividends",
        )
        div_rows = [{
            "ticker":           d.get("ticker"),
            "ex_dividend_date": d.get("ex_dividend_date"),
            "pay_date":         d.get("pay_date"),
            "record_date":      d.get("record_date"),
            "declaration_date": d.get("declaration_date"),
            "cash_amount":      d.get("cash_amount"),
            "currency":         d.get("currency") or "USD",
            "frequency":        d.get("frequency"),
            "dividend_type":    d.get("dividend_type"),
        } for d in rows if d.get("ticker") and d.get("ex_dividend_date")]
        symbol_map = listed_symbol_map(URL, SK)
        div_rows = use_listed_symbols(div_rows, symbol_map)
        div_rows = dedupe_by_keys(div_rows, ["ticker","ex_dividend_date","dividend_type"])
        n = supabase_upsert(URL, SK, "dividends", div_rows,
                            "ticker,ex_dividend_date,dividend_type")
        print(f"  upserted {n} into dividends")
        copy_vendor_spelled_dividends(URL, SK, symbol_map)
        update_health(URL, SK, "massive-corporate-actions", "green",
                      data_as_of=date.today())
        write_pipeline_run(URL, SK, "massive-corporate-actions", "success", rows_processed=len(div_rows))
    except Exception as e:
        update_health(URL, SK, "massive-corporate-actions", "red", str(e))
        write_pipeline_run(URL, SK, "massive-corporate-actions", "failure", error=str(e))
        raise

    # 4) Splits — last 365 days
    print("\n[4/4] Splits (last 365 days)…")
    time.sleep(THROTTLE_SECONDS)
    try:
        cutoff = (date.today() - timedelta(days=int(os.environ.get("SPLITS_DAYS", "365")))).isoformat()
        rows = fetch_paginated(
            "https://api.polygon.io/v3/reference/splits",
            {"execution_date.gte": cutoff, "limit": PAGE_SIZE,
             "order": "desc", "sort": "execution_date"},
            KEY, throttle=True, label="splits",
        )
        sp_rows = [{
            "ticker":         s.get("ticker"),
            "execution_date": s.get("execution_date"),
            "split_from":     s.get("split_from"),
            "split_to":       s.get("split_to"),
        } for s in rows if s.get("ticker") and s.get("execution_date")]
        sp_rows = use_listed_symbols(sp_rows, symbol_map)
        sp_rows = dedupe_by_keys(sp_rows, ["ticker","execution_date"])
        n = supabase_upsert(URL, SK, "splits", sp_rows,
                            "ticker,execution_date")
        print(f"  upserted {n} into splits")
        # 2026-12-03 (health sweep): splits have their OWN health row
        # (massive-splits), which nothing in this run ever stamped. Its only
        # writer was the once-a-day reconciler, so every morning between the
        # 49h budget running out and the reconciler's next pass the site header
        # read "1 feed stale: Massive splits" over a table refreshed the night
        # before. The run that pulls the splits stamps them.
        update_health(URL, SK, "massive-splits", "green", data_as_of=date.today())
        write_pipeline_run(URL, SK, "massive-splits", "success", rows_processed=len(sp_rows))
    except Exception as e:
        # Non-fatal for the run (dividends and prices are already saved), but
        # the splits row says so instead of ageing silently.
        print(f"  splits backfill failed (non-fatal): {e}")
        update_health(URL, SK, "massive-splits", "red", str(e))
        write_pipeline_run(URL, SK, "massive-splits", "failure", error=str(e))

    # 5) Refresh positions.price from prices_eod (Joe directive 2026-05-04)
    #    The EOD ingest above writes to public.prices_eod. This step copies
    #    the latest close into public.positions.price + value for every
    #    active stock position. Without this, positions stay at whatever
    #    was last written there (often months old or NULL after manual
    #    cleanup) — exactly the staleness Joe caught tonight comparing
    #    his $109K Macrotilt to $101K Chase.
    print("\n[5/5] Refresh positions.price from prices_eod (mig 046)…")
    try:
        # Call the SECURITY DEFINER function via PostgREST RPC
        rpc_url = f"{URL}/rest/v1/rpc/refresh_positions_from_eod"
        rpc_headers = {
            "apikey": SK,
            "Authorization": f"Bearer {SK}",
            "Content-Type": "application/json",
        }
        status, body = http_json(rpc_url, method="POST", headers=rpc_headers, body={})
        if status >= 300:
            print(f"  RPC call HTTP {status}: {body}")
        else:
            row = body[0] if isinstance(body, list) and body else body
            n = row.get("rows_updated", 0) if isinstance(row, dict) else 0
            asof = row.get("prices_as_of") if isinstance(row, dict) else None
            print(f"  refreshed {n} active stock positions; prices as of {asof}")
    except Exception as e:
        print(f"  positions.price refresh failed (non-fatal): {e}")

    elapsed = time.time() - started
    print(f"\n[backfill] done in {elapsed:.1f}s")

if __name__ == "__main__":
    main()
