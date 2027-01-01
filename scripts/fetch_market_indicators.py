#!/usr/bin/env python3
"""
fetch_market_indicators.py — MacroTilt commodity + FX market indicators.

Each indicator is the daily market price ranked into its own trailing 3-year
range (the same percentile-and-state logic every other indicator uses), so
"crude oil in the top decile of 3 years" reads consistently with the rest of
the page. Intraday market data: refreshed through the session, goes stale in
hours (trading-calendar aware), never a multi-day tolerance.

Read-modify-write MERGE into public/indicator_history.json — never overwrites,
refuses to drop any existing key.

USAGE
  python3 scripts/fetch_market_indicators.py            # pull + merge
  python3 scripts/fetch_market_indicators.py --selftest # offline math check
"""
from __future__ import annotations
import sys, os, json, time
import numpy as np

HISTORY_PATH = os.environ.get("MKT_HISTORY_PATH", "public/indicator_history.json")
WINDOW_DAYS = 756        # trailing window for the percentile/z stats only (~3y)
# 2026-06-16: pull FULL Yahoo history ("max") and MERGE-preserve the stored series
# so the chart carries ~20y depth; daily runs extend it and never truncate. The
# stats below still rank the latest value in its trailing 3y, unchanged.
RANGE = os.environ.get("MKT_RANGE", "max")
YH = "https://query1.finance.yahoo.com/v8/finance/chart"

# id -> (yahoo ticker, plain display name, bucket, unit)
TARGETS = [
    ("cmdty_gold",     "GC=F",       "Gold",              "Commodities", "$/oz"),
    ("cmdty_silver",   "SI=F",       "Silver",            "Commodities", "$/oz"),
    ("cmdty_copper",   "HG=F",       "Copper",            "Commodities", "$/lb"),
    ("cmdty_oil",      "CL=F",       "Crude oil",         "Commodities", "$/bbl"),
    ("cmdty_brent",    "BZ=F",       "Brent crude",       "Commodities", "$/bbl"),
    ("cmdty_natgas",   "NG=F",       "Natural gas",       "Commodities", "$/MMBtu"),
    # 2026-10-07 (Joe): the diesel shock was the macro story of the week and we
    # had no diesel series at all. NY Harbor ULSD (the heating-oil contract IS
    # ultra-low-sulfur diesel since 2013) and RBOB gasoline, in $/gal.
    ("cmdty_heatoil",  "HO=F",       "Diesel (NY Harbor ULSD)", "Commodities", "$/gal"),
    ("cmdty_gasoline", "RB=F",       "Gasoline (RBOB)",   "Commodities", "$/gal"),
    ("cmdty_corn",     "ZC=F",       "Corn",              "Commodities", "c/bu"),
    ("cmdty_soybeans", "ZS=F",       "Soybeans",          "Commodities", "c/bu"),
    ("cmdty_wheat",    "ZW=F",       "Wheat",             "Commodities", "c/bu"),
    ("fx_eur",         "EURUSD=X",   "Euro",              "FX",          "$/€"),
    ("fx_jpy",         "JPY=X",       "Japanese yen",     "FX",          "¥/$"),
    # 2026-06-11 (Joe): flipped from GBP=X (pounds per dollar, ~0.75) to
    # GBPUSD=X — cable, dollars per pound (~1.33), the desk-standard quote.
    ("fx_gbp",         "GBPUSD=X",    "British pound",    "FX",          "$/£"),
    # 2026-10-09 (Joe: widen the market banner — "do some research and
    # homework"). The six things a cross-asset desk expects on a tape that the
    # site did not collect at all: US small caps, the two overseas benchmarks,
    # bitcoin, platinum and European gas. Banner-only: none is ranked on Macro
    # or read by any engine.
    ("rut_index",      "^RUT",        "Russell 2000",     "Equities",    "index"),
    ("n225_index",     "^N225",       "Nikkei 225",       "Equities",    "index"),
    ("dax_index",      "^GDAXI",      "DAX",              "Equities",    "index"),
    ("crypto_btc",     "BTC-USD",     "Bitcoin",          "Crypto",      "$"),
    ("cmdty_platinum", "PL=F",        "Platinum",         "Commodities", "$/oz"),
    ("cmdty_ttf",      "TTF=F",       "European natural gas (Dutch TTF)", "Commodities", "€/MWh"),  # 2026-11-23: same symbol as the registry and the brief; "88.45 EUR/MWh" overran its column on /macro
]


STATS_YEARS = 3

def _stats_window(points, years=STATS_YEARS):
    """The population a "trailing 3-year percentile" is supposed to rank against.

    Two faults this replaces, both found 2026-08-19:

    1. The window was the last 756 OBSERVATIONS, not the last 3 years. For a
       daily series those are the same thing. For uranium -- 462 monthly points
       with 46 daily ones behind them -- 756 observations is the ENTIRE series,
       so a card labelled "trailing 3-year percentile" was ranking today against
       thirty-eight years. It read 97.2 and coloured the pill red.
    2. Cadence. Uranium's raw 3-year window is ~36 monthly points plus ~45 daily
       ones, so the most recent two months supply over half the sample and any
       recent drift mechanically ranks high (92.5). A percentile only means
       something over a population sampled EVENLY IN TIME, so a sparse window is
       normalised to one observation per calendar month (83.3).

    Dense daily series are untouched by both changes: gold, silver, copper, oil
    and natgas each return the identical number to the old code. LESSONS 4.49.
    """
    import datetime as _sd
    pts = [(d, v) for d, v in (points or []) if v is not None]
    if not pts:
        return []
    cut = (_sd.date.fromisoformat(pts[-1][0])
           - _sd.timedelta(days=365 * years)).isoformat()
    latest = pts[-1][0]
    # Bounded at BOTH ends. The upper bound matters: the month-end map is read
    # back in sorted-key order, so a single future-dated point would silently
    # become "today's value" and be ranked against everything else.
    w = [(d, v) for d, v in pts if cut <= d <= latest]
    if len(w) >= 250:                 # genuinely daily across the window
        return [v for _, v in w]
    monthly = {}
    for d, v in w:                    # last observation in each calendar month;
        monthly[d[:7]] = v            # the newest month keeps today's reading
    return [monthly[k] for k in sorted(monthly)]


def pctrank_points(points, years=STATS_YEARS):
    w = _stats_window(points, years)
    if not w:
        return None
    a = np.asarray(w, float)
    return round(float((a <= a[-1]).mean() * 100.0), 1)


def zscore_points(points, years=STATS_YEARS):
    w = _stats_window(points, years)
    if not w:
        return None
    a = np.asarray(w, float)
    mu, sd = a.mean(), a.std(ddof=0)
    return round(float((a[-1] - mu) / sd), 2) if sd else 0.0


def pctrank_latest(vals, window):
    a = np.asarray([v for v in vals if v is not None], float)
    w = a[-window:] if len(a) >= window else a
    cur = w[-1]
    return round(float((w <= cur).mean() * 100.0), 1)


def zscore_latest(vals, window):
    a = np.asarray([v for v in vals if v is not None], float)
    w = a[-window:] if len(a) >= window else a
    mu, sd = w.mean(), w.std(ddof=0)
    return round(float((w[-1] - mu) / sd), 2) if sd else 0.0


def state_for(pct):
    # Bidirectional: a price at either 3-year tail is notable. Direction
    # (which tail is "risk") is a Senior Quant calibration step, done later.
    if pct >= 90 or pct <= 10:
        return "extreme"
    if pct >= 75 or pct <= 25:
        return "elevated"
    return "calm"


def et_today(now=None):
    """Today's date in New York, ISO."""
    import datetime as _dtm
    from zoneinfo import ZoneInfo as _zi
    return (now or _dtm.datetime.now(_zi("America/New_York"))).strftime("%Y-%m-%d")


def last_settled_date(now=None):
    """Newest date whose futures/FX session has settled (17:05 ET): today once
    settlement has passed, otherwise yesterday. Weekends need no special case —
    a date with no bar simply has nothing to keep."""
    import datetime as _dtm
    from zoneinfo import ZoneInfo as _zi
    et = now or _dtm.datetime.now(_zi("America/New_York"))
    if (et.hour, et.minute) >= (17, 5):
        return et.strftime("%Y-%m-%d")
    return (et - _dtm.timedelta(days=1)).strftime("%Y-%m-%d")


def uranium_reading_date(now=None):
    """The business day a spot-uranium reading belongs to (2026-10-30 sweep).
    Numerco publishes one spot price per US business day. A reading taken
    before 17:05 ET is the PREVIOUS day's published price (the 06:40/08:40 UTC
    morning dispatches run at 02:40/04:40 ET), and a weekend reading is
    Friday's. Stamping it with et_today() filed Thursday's 92.25 again under
    Friday 10-30 — a session that had not happened — and the tile printed
    "0.00% close". Same cut as the futures: last_settled_date(), rolled back
    off Saturday/Sunday."""
    import datetime as _dtm
    d = _dtm.date.fromisoformat(last_settled_date(now))
    while d.weekday() >= 5 or d.isoformat() in US_MARKET_HOLIDAYS:
        d -= _dtm.timedelta(days=1)
    return d.isoformat()


# NYSE full-day holidays. Numerco publishes no spot uranium price on a US
# market holiday: on Thanksgiving 2026 the Wednesday reading (89.50) was filed
# again under Thu 11-26 and the tile read "Thu close 0.00%" (LESSONS 4.57).
US_MARKET_HOLIDAYS = {
    "2026-01-01", "2026-01-19", "2026-02-16", "2026-04-03", "2026-05-25",
    "2026-06-19", "2026-07-03", "2026-09-07", "2026-11-26", "2026-12-25",
    "2027-01-01", "2027-01-18", "2027-02-15", "2027-03-26", "2027-05-31",
    "2027-06-18", "2027-07-05", "2027-09-06", "2027-11-25", "2027-12-24",
}


def _uranium_point_ok(date_s, reading_date):
    """A stored daily uranium point is kept only on a weekday that is not a US
    market holiday, on or before the reading date — the same cut applied to
    points already on file (4.41, 4.57)."""
    import datetime as _dtm
    return (date_s <= reading_date and _dtm.date.fromisoformat(date_s).weekday() < 5
            and date_s not in US_MARKET_HOLIDAYS)


def fetch(ticker, since_days=None):
    import requests, time as _t
    # Full DAILY history via explicit date range. range="max" downsamples old
    # data to monthly; period1/period2 with interval=1d returns true daily bars
    # all the way back to the contract's Yahoo inception (~2000 for futures).
    # since_days: a short recent window (named-contract checks need ~3 weeks).
    p1 = int(_t.time()) - since_days * 86400 if since_days else 788918400
    params = {"period1": p1, "period2": int(_t.time()) + 86400, "interval": "1d"}
    # 2026-10-20 (bug #1274): Monday's EOD run left Nikkei, DAX and TTF at
    # Friday's close while every other series advanced, and the same script
    # produced the right bars the next morning with no code change. One
    # transient Yahoo failure (429 / timeout / empty result) used to be one
    # WARNING line and a stale tile under a green "All feeds current" chip.
    # Retry with backoff before giving up on a ticker.
    last_err = None
    for attempt, pause in enumerate((0, 3, 8, 20)):
        if pause:
            _t.sleep(pause)
        try:
            r = requests.get(f"{YH}/{ticker}", params=params,
                             headers={"User-Agent": "Mozilla/5.0"}, timeout=30)
            r.raise_for_status()
            res = r.json()["chart"]["result"]
            if not res:
                raise RuntimeError("no result")
            # Spot FX: a finished Yahoo bar's close is its open (fx_bars).
            bars = fx_bars(res[0]) if ticker.endswith("=X") else daily_bars(res[0])
            if not bars:
                raise RuntimeError("no completed bars in the vendor payload")
            if attempt:
                print(f"  retry {attempt} succeeded for {ticker}")
            # 2026-10-21 (bug #1274, second morning in a row): the completed-
            # session cutoff is the EXCHANGE's, not New York's. See index_cutoff.
            return bars, index_cutoff(res[0])
        except Exception as e:          # noqa: BLE001 — every failure is retried the same way
            last_err = e
            print(f"  attempt {attempt + 1} failed for {ticker}: {e}")
    raise RuntimeError(f"gave up after 4 attempts: {last_err}")


# A finished session is only "complete" in the eyes of the clock of the
# exchange that ran it. Grace after the published end of the regular session,
# because an index's final print lands a few minutes after the bell (Nikkei
# 225: session ends 15:30 JST, Yahoo stamps the final value 15:45).
INDEX_CLOSE_GRACE_MIN = 20


# --- Brent: the vendor's continuous series splices two contracts in expiry week
# 2026-11-25 (health sweep, LESSONS 4.56). In the week before an ICE Brent
# contract expires, Yahoo's continuous BZ=F keeps the EXPIRING month in its
# settled daily history but serves the NEXT month as the live / newest bar.
# Seen twice: the evening pass stored Nov 23 = 86.72 and Nov 24 = 88.50 (the
# February contract) while the overnight pass rewrote both to 89.37 and 91.40
# (January, which Reuters and the explicit BZF27.NYM bar agree on). Every
# evening the tape showed Brent -1.0% on a day the front month rose 2.3% -
# just under the 3-point roll guard on the page, so nothing hid it. The fix
# reads the front contract by name for the recent dates and lets it win.
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from futures_contracts import _FUT_MONTH_CODES, brent_front_symbol, cme_candidate_symbols, copper_gold_from_tape  # noqa: E402  (stdlib-only helper)


BRENT_FRONT_DAYS = 10


def brent_front_fix(pts, fetcher=None, today=None):
    """Replace BZ=F's recent points with ONE named contract's bars: the
    contract that is front on the NEWEST date. Points older than
    BRENT_FRONT_DAYS are left alone (history is the vendor's continuous
    series, as before). A contract that cannot be fetched changes nothing.

    2026-12-02 (health sweep, LESSONS 4.61): the first version took each
    date's OWN front contract, so across an expiry the last two points were
    two contracts - Nov 30 the expiring January (95.66), Dec 1 February
    (94.79) - and the tape, the brief and Macro printed Brent -0.9% on a day
    crude rose about 5% (WTI +4.9%). The roll guard then hid WTI, the true
    leg, as the larger move. Every one-session and one-week change inside the
    window must compare one contract with itself."""
    import datetime as _dtm
    fetcher = fetcher or _named_bars
    today = today or _dtm.date.today()
    since = (today - _dtm.timedelta(days=BRENT_FRONT_DAYS)).isoformat()
    recent = [p for p in pts if str(p[0]) >= since]
    if not recent:
        return pts
    newest = max(str(p[0]) for p in recent)
    sym = brent_front_symbol(newest)
    front = {}
    try:
        got = fetcher(sym)
        # 2027-01-01 (health sweep, LESSONS 4.83): a fetcher may also return
        # the dates whose bar is the vendor's placeholder. On Dec 31 2026, the
        # February contract's expiry day, Yahoo's BZG27.NYM bar was a copy of
        # Dec 30 (open = high = low = close = 87.06, same volume) while March
        # rose 7.1% and WTI 5.9%: the tape printed Brent +0.03% and the roll
        # guard hid WTI, the true leg. When the front contract has no real
        # bar on the newest date, the next contract - the one every quote
        # already shows - is read for the whole window instead.
        bars, flat = got if isinstance(got, tuple) else (got, set())
        if newest in flat:
            nxt = _next_brent_symbol(sym)
            print(f"  brent front month: {sym} {newest} is a placeholder bar; reading {nxt} for the window")
            sym = nxt
            got = fetcher(sym)
            bars, flat = got if isinstance(got, tuple) else (got, set())
        for bd, bv in bars:
            if str(bd) >= since and str(bd) not in flat:
                front[str(bd)] = bv
    except Exception as e:  # noqa: BLE001 - keep the continuous series
        print(f"  brent front month: {sym} unavailable ({e}); continuous series kept")
        return pts
    out = []
    for d, v in pts:
        f = front.get(str(d))
        if f is not None and v and abs(f / v - 1) > 0.002:
            print(f"  brent front month: {d} {v} -> {f} ({sym}, the contract that is front on the newest date)")
            v = f
        out.append([d, v])
    return out


def _next_brent_symbol(sym):
    """BZG27.NYM -> BZH27.NYM (ICE Brent lists every month)."""
    core, _, exch = sym.partition(".")
    i = _FUT_MONTH_CODES.index(core[-3])
    yy = int(core[-2:]) + (1 if i == 11 else 0)
    return f"{core[:-3]}{_FUT_MONTH_CODES[(i + 1) % 12]}{yy % 100:02d}.{exch}"


def placeholder_dates(q):
    """Exchange-local dates whose Yahoo bar is a placeholder, not a session:
    open = high = low = close and a volume of zero or the same as the bar
    before (LESSONS 4.62 on stocks, 4.83 on an expiring Brent contract)."""
    import datetime as _dtm
    from zoneinfo import ZoneInfo as _zi
    tz = _zi(q["meta"]["exchangeTimezoneName"])
    qq = q["indicators"]["quote"][0]
    out, prev_vol = set(), None
    for i, t in enumerate(q["timestamp"]):
        o, h, l, c, v = (qq.get(k, [None] * (i + 1))[i] for k in ("open", "high", "low", "close", "volume"))
        if None not in (o, h, l, c) and o == h == l == c and (not v or v == prev_vol):
            out.add(_dtm.datetime.fromtimestamp(t, tz).date().isoformat())
        prev_vol = v
    return out


def _named_bars(sym):
    """A named contract's completed daily bars plus its placeholder dates."""
    import requests, time as _t
    params = {"period1": int(_t.time()) - 30 * 86400, "period2": int(_t.time()) + 86400, "interval": "1d"}
    last = None
    for pause in (0, 3, 8):
        if pause:
            _t.sleep(pause)
        try:
            r = requests.get(f"{YH}/{sym}", params=params, headers={"User-Agent": "Mozilla/5.0"}, timeout=30)
            r.raise_for_status()
            res = (r.json().get("chart") or {}).get("result")
            if not res:
                raise RuntimeError("no result")
            return daily_bars(res[0]), placeholder_dates(res[0])
        except Exception as e:  # noqa: BLE001
            last = e
    raise RuntimeError(f"{sym}: {last}")


def index_cutoff(q, now_ts=None):
    """For an equity INDEX: the newest exchange-local date whose regular
    session has ended (plus grace), as ISO; None for anything else so the
    caller falls back to the futures/FX settlement clock.

    2026-10-21 (bug #1274): the completed-session guard in run() used ONE
    cutoff for every series — last_settled_date(), the 17:05 ET futures
    settlement. Tokyo's session ends 06:30 UTC, Frankfurt's 15:30 UTC; the
    morning pass (~13-14 UTC after GitHub's delay) had Tuesday's Nikkei close
    sitting in the vendor payload, complete for seven hours, and dropped it as
    "not yet settled" because it was still Tuesday morning in New York. The
    evening run — the only remaining chance — reads the vendor in a window
    where the finished overseas session is not served (see daily_bars), so the
    tile sat a session behind every single pre-open. A window measured on the
    wrong market's clock is not a completed-session guard."""
    import datetime as _dtm
    from zoneinfo import ZoneInfo as _zi
    meta = q.get("meta") or {}
    if meta.get("instrumentType") != "INDEX":
        return None
    reg = ((meta.get("currentTradingPeriod") or {}).get("regular") or {})
    if not reg.get("end") or not meta.get("exchangeTimezoneName"):
        return None
    tz = _zi(meta["exchangeTimezoneName"])
    now_local = _dtm.datetime.fromtimestamp(now_ts if now_ts is not None else _dtm.datetime.now().timestamp(), tz)
    end_local = _dtm.datetime.fromtimestamp(int(reg["end"]), tz)
    end_today = now_local.replace(hour=end_local.hour, minute=end_local.minute, second=0, microsecond=0)
    done = now_local >= end_today + _dtm.timedelta(minutes=INDEX_CLOSE_GRACE_MIN)
    day = now_local.date() if done else now_local.date() - _dtm.timedelta(days=1)
    return day.strftime("%Y-%m-%d")


# --- Every other futures series: the evening bar is the NEXT contract --------
# 2026-12-04 (health sweep, LESSONS 4.63). The 4.56/4.61 Brent shape on CME
# too. In roll season Yahoo's continuous symbol keeps the expiring contract in
# its settled history but serves the NEXT contract as the live quote and as the
# newest bar until its overnight rewrite. Every evening from Nov 25 to Dec 3 the
# 22:15Z pass stored corn and wheat from March over a December history - Dec 3:
# corn 464.75 (ZCH27) after 449.00 (ZCZ26), the tape read +3.5% all evening on
# a day December rose 0.2% and March 0.1%; wheat +4.4% on a day it fell 0.5%.
# Nov 25 natural gas read 3.675 (January) over a December history (3.269
# settled). Fix: find the named contract whose bar equals the continuous
# series on the PREVIOUS date (that is the history contract) and, if its bar
# on the newest date differs from the continuous one, use it. Nothing is
# replaced without that evidence; a contract that cannot be fetched changes
# nothing. Brent keeps brent_front_fix (ICE expiry rule).
SPLICE_MATCH = 0.0005   # 0.05%: same contract, same settled bar
SPLICE_DIFF = 0.002     # 0.2%: newest bar is a different contract


def _contract_bars(sym):
    """One named contract's recent daily bars - ONE request, no retry: an
    expired or unlisted contract answers 404 and is simply not a candidate
    (fetch()'s four-attempt backoff would spend half a minute on each)."""
    import requests, time as _t
    params = {"period1": int(_t.time()) - 25 * 86400, "period2": int(_t.time()) + 86400, "interval": "1d"}
    r = requests.get(f"{YH}/{sym}", params=params, headers={"User-Agent": "Mozilla/5.0"}, timeout=20)
    r.raise_for_status()
    res = r.json()["chart"]["result"]
    if not res:
        raise RuntimeError("no result")
    return daily_bars(res[0])


SPLICE_REBASE_DAYS = 10  # one contract across every one-day and one-week change


def hold_recent_window(pts, stored):
    """2026-12-16 (health sweep, LESSONS 4.74). After the 18:00 ET reopen the
    vendor's list ends one session early (the settled session is folded into the
    live bar), so the stored newest point is kept. The contract choice for the
    recent window was made WITH that session; re-making it without it put Dec 14
    back on the expiring December contract under a March Dec 15, and from 21:40
    to 23:30 ET the tape read corn +4.5% and wheat +6.4% on a flat day. While
    the newest session is missing from the vendor's list, the dates already on
    file inside the window stay as they were stored."""
    import datetime as _dtm
    if not pts or not stored or str(stored[-1][0]) <= str(pts[-1][0]):
        return pts
    since = (_dtm.date.fromisoformat(str(pts[-1][0])) - _dtm.timedelta(days=SPLICE_REBASE_DAYS)).isoformat()
    on_file = {str(d): v for d, v in stored}
    return [[d, on_file.get(str(d), v) if str(d) >= since else v] for d, v in pts]


def _in_delivery(sym, d):
    """True when the contract's own month is date d's month: from then its
    daily "close" on Yahoo is a last thin trade, not the settlement."""
    import datetime as _dtm
    d = _dtm.date.fromisoformat(str(d)[:10])
    core = sym.split(".")[0]
    return (_FUT_MONTH_CODES.index(core[-3]) + 1, int(core[-2:])) == (d.month, d.year % 100)


def _rebase(ticker, pts, sym, bars, why):
    """The last SPLICE_REBASE_DAYS days read from ONE contract (the rule Brent
    has had since 4.61), so no short change compares two contracts."""
    import datetime as _dtm
    since = (_dtm.date.fromisoformat(str(pts[-1][0])) - _dtm.timedelta(days=SPLICE_REBASE_DAYS)).isoformat()
    out, n = [], 0
    for d, v in pts:
        b = bars.get(str(d)) if str(d) >= since else None
        if b is not None and v and abs(b / v - 1) > SPLICE_DIFF:
            v, n = b, n + 1
        out.append([d, v])
    if n:
        print(f"  {ticker} {why}: {n} point(s) since {since} read from {sym}")
    return out


def futures_splice_fix(ticker, pts, fetcher=None):
    """Make the recent points of a continuous future ONE contract's points.

    - The newest bar is the history's own contract: nothing spliced. (Once the
      contract is out of its delivery month, the days before the roll are read
      from it too, so the roll never prints as a price move.)
    - The history's contract is not in its delivery month and disagrees with the
      newest bar: its own bar is the right one (4.63).
    - 2026-12-15 (health sweep, LESSONS 4.67): in the delivery month that
      contract's own bar is NOT a settlement (silver Dec 14 was stored as 42.785
      over a correct 41.73), and on and after its last trading day it has no bar
      at all (wheat Dec 14 read 557.00, March, over December's 534.75: +4.2% on a
      day wheat fell 1.1%). When the newest bar is positively a later contract's,
      the window is read from that contract; otherwise the continuous bar stays.
    A contract that cannot be fetched changes nothing."""
    if not ticker.endswith("=F") or len(pts) < 2:
        return pts
    d_last, v_last = str(pts[-1][0]), pts[-1][1]
    d_prev, v_prev = str(pts[-2][0]), pts[-2][1]
    # From the PREVIOUS date's month: on the first session of a month the
    # history can still be last month's contract.
    syms = cme_candidate_symbols(ticker[:-2], d_prev, n=5)
    if not syms or not v_prev or not v_last:
        return pts
    fetcher = fetcher or _contract_bars
    seen = {}
    for sym in syms:
        try:
            seen[sym] = {str(d): v for d, v in fetcher(sym)}
        except Exception as e:  # noqa: BLE001 - an unknown or expired contract is just not this one
            print(f"  {ticker} contract check: {sym} unavailable ({e})")
    own = next((s for s, b in seen.items()
                if b.get(d_prev) is not None and abs(b[d_prev] / v_prev - 1) <= SPLICE_MATCH), None)
    if own:
        hl = seen[own].get(d_last)
        if hl is not None and abs(hl / v_last - 1) <= SPLICE_DIFF:
            if _in_delivery(own, d_last):
                return pts                     # its own thin bars never rewrite settlements
            return _rebase(ticker, pts, own, seen[own], "roll inside the window")
        if hl is not None and not _in_delivery(own, d_last):
            print(f"  {ticker} newest bar is another contract: {d_last} {v_last} -> {hl} ({own}, the contract the history is made of)")
            return pts[:-1] + [[pts[-1][0], hl]]
    later = [(abs(b[d_last] / v_last - 1), s) for s, b in seen.items()
             if s != own and not _in_delivery(s, d_last)
             and b.get(d_last) is not None and b.get(d_prev) is not None
             and abs(b[d_last] / v_last - 1) <= SPLICE_MATCH * 2
             and abs(b[d_prev] / v_prev - 1) > SPLICE_DIFF]
    if later:
        sym = min(later)[1]
        return _rebase(ticker, pts, sym, seen[sym],
                       f"newest bar {d_last} {v_last} is the next contract's")
    return pts


def _fill_prior_index_gap(q, by_date, tz):
    """INDEX only: when the session just before the newest bar is listed with a
    null close, recover it from the vendor's own one-day change
    (regularMarketPrice - fulldayChange). Only when the newest bar IS
    regularMarketPrice's session, and never when the result equals the bar
    before it (a holiday row, not a missing close)."""
    import datetime as _dtm
    meta, closes = q["meta"], q["indicators"]["quote"][0]["close"]
    rmp, chg, rmt = meta.get("regularMarketPrice"), meta.get("fulldayChange"), meta.get("regularMarketTime")
    if rmp is None or chg is None or rmt is None or not by_date:
        return
    iso = lambda t: _dtm.datetime.fromtimestamp(t, tz).strftime("%Y-%m-%d")
    newest = iso(rmt)
    if max(by_date) != newest or abs(by_date[newest] - float(rmp)) > 0.02:
        return
    earlier = [(iso(t), c) for t, c in zip(q["timestamp"], closes) if iso(t) < newest]
    if not earlier or earlier[-1][1] is not None or earlier[-1][0] in by_date:
        return
    gap, val = earlier[-1][0], round(float(rmp) - float(chg), 4)
    before = [by_date[d] for d in sorted(by_date) if d < gap]
    if before and abs(val - before[-1]) <= 0.02:
        return
    by_date[gap] = val
    print(f"  index gap filled from the vendor's one-day change: {meta.get('symbol', '?')} {gap} = {val}")


def daily_bars(q, now_ts=None):
    """Completed daily bars from one Yahoo chart result, dated the way the
    EXCHANGE dates them.

    What gmtime() dating got wrong (2026-10-09):
      - FX daily bars are stamped at London midnight, which in summer is 23:00
        UTC the evening BEFORE — so every FX close was filed one day early.
      - Yahoo appends the live quote as an extra entry stamped "now". Filed as
        a daily bar it became a close nobody traded.
    The live quote is recognised by what it is: the entry stamped at the
    feed's own regularMarketTime, off the series' usual stamp. It is NOT
    recognised by "not at midnight" — the first version of this function did
    that and threw away every half-session close (Jul 3, the Friday after
    Thanksgiving, Dec 24), which Yahoo stamps 09:30 instead of 00:00, and
    would have thrown away every equity-index bar, which are stamped at the
    open. A bar with no close yet is skipped, never guessed."""
    import datetime as _dtm, collections as _co
    from zoneinfo import ZoneInfo as _zi
    tz = _zi(q["meta"]["exchangeTimezoneName"])
    live_ts = q["meta"].get("regularMarketTime")
    rows = []
    for t, c in zip(q["timestamp"], q["indicators"]["quote"][0]["close"]):
        if c is None:
            continue
        rows.append((t, _dtm.datetime.fromtimestamp(t, tz), c))
    if not rows:
        return []
    usual = _co.Counter((l.hour, l.minute) for _, l, _c in rows).most_common(1)[0][0]
    # 2026-10-14 (health sweep): an overseas equity INDEX keeps its finished
    # session stamped at regularMarketTime (the close) for hours after the
    # close, so the evening run read it as "the live quote" and dropped it —
    # every evening Nikkei and DAX landed one session behind, and a Tokyo
    # holiday (Oct 12) on top tipped n225_index red ("1 feed stale"). For an
    # INDEX whose regular session has ENDED, that entry is the session's close
    # and is kept. FX and futures (which trade round the clock and whose
    # live quote really is mid-session) are untouched.
    # "Ended" = the clock is past the period's end, OR Yahoo has already rolled
    # the period to a later local day than the live entry (after local
    # midnight the period describes tomorrow's session).
    reg = ((q["meta"].get("currentTradingPeriod") or {}).get("regular") or {})
    closed_index = False
    if q["meta"].get("instrumentType") == "INDEX" and live_ts is not None and reg.get("end") and reg.get("start"):
        _now = now_ts if now_ts is not None else _dtm.datetime.now().timestamp()
        live_day = _dtm.datetime.fromtimestamp(live_ts, tz).date()
        period_day = _dtm.datetime.fromtimestamp(int(reg["start"]), tz).date()
        closed_index = _now >= int(reg["end"]) or live_day < period_day
    by_date = {}
    for t, local, c in rows:
        if t == live_ts and (local.hour, local.minute) != usual:
            if not closed_index:
                continue                  # the appended live quote, not a bar
            d = local.strftime("%Y-%m-%d")
            if d not in by_date:          # a real bar for the date wins
                by_date[d] = round(float(c), 4)
                print(f"  closed-index session kept: {q['meta'].get('symbol', '?')} {d} = {by_date[d]}")
            continue
        by_date[local.strftime("%Y-%m-%d")] = round(float(c), 4)
    # 2026-10-21 (bug #1274, second morning): the 2026-10-14 branch above never
    # once fired in an evening run — every evening log from Oct 13 to Oct 20
    # shows Nikkei and DAX one session behind with no "kept" line, while the
    # same session was in the payload as an ordinary bar by the next morning
    # pass. So in the evening window the finished session is not served as a
    # bar at all (absent, or present with a null close that the loop above
    # skips). Yahoo's meta still carries that session's close as
    # regularMarketPrice stamped regularMarketTime. For an INDEX whose regular
    # session has ENDED, that IS the official close: use it, say so, and let a
    # later real bar for the date overwrite it on the next merge.
    sym = q["meta"].get("symbol", "?")
    if q["meta"].get("instrumentType") == "INDEX" and live_ts is not None:
        live_day = _dtm.datetime.fromtimestamp(live_ts, tz)
        d = live_day.strftime("%Y-%m-%d")
        rmp = q["meta"].get("regularMarketPrice")
        if closed_index and d not in by_date and rmp is not None:
            by_date[d] = round(float(rmp), 4)
            print(f"  closed-index session filled from regularMarketPrice: {sym} {d} = {by_date[d]}")
        # 2026-12-16 (morning brief): the vendor served Tuesday Dec 15's Nikkei
        # bar with a null close after Wednesday's session, so the purge in run()
        # dropped the stored Tuesday close and the tile read -1.11% (two days)
        # as "Wed close" against a true -0.28%. See _fill_prior_index_gap.
        _fill_prior_index_gap(q, by_date, tz)
        # One diagnostic line per index per run, so the next reader of the log
        # sees the vendor's shape instead of guessing it (LESSONS: never
        # theorise before reading what failed).
        raw = list(zip(q["timestamp"], q["indicators"]["quote"][0]["close"]))[-2:]
        tail = ", ".join(f"{_dtm.datetime.fromtimestamp(t, tz).strftime('%m-%d %H:%M')}={c}" for t, c in raw)
        reg_txt = "?"
        if reg.get("start") and reg.get("end"):
            reg_txt = (f"{_dtm.datetime.fromtimestamp(int(reg['start']), tz).strftime('%m-%d %H:%M')}"
                       f"->{_dtm.datetime.fromtimestamp(int(reg['end']), tz).strftime('%H:%M')}")
        print(f"  index-diag {sym}: tail[{tail}] rmt={live_day.strftime('%m-%d %H:%M')} rmp={rmp} "
              f"period={reg_txt} closed={closed_index} newest={max(by_date) if by_date else None}")
    return [[d, by_date[d]] for d in sorted(by_date)]


def fx_bars(q, now_ts=None):
    """Daily closes for a Yahoo spot-FX pair ("=X"), dated by the London day.

    2026-11-09 (health sweep): a FINISHED Yahoo FX daily bar carries
    close == open. Measured on the vendor payload: over two years, EURUSD=X,
    JPY=X and GBPUSD=X had |close - open| < 8% of the bar's range on ~97% of
    days (gold, the control, 5%). The bar's "close" is its 00:00-London
    opening print - i.e. roughly the PREVIOUS day's New York close - so every
    stored FX point, every tile move and every FX chart ran one session late
    (Fri 11-06: tile EUR/USD -0.06% while the DXY tile read +0.72%; the real
    Friday move, captured live at 22:15Z, was -0.82%). Only the bar still in
    progress shows a moving close, which is why each evening pass looked right
    and the next pass silently reverted it.

    The close of London day D is therefore the OPEN of the next bar (the
    00:00-London print, ~2h after the 17:00 ET FX close). The newest bar has
    no successor yet: once its New York session has ended (last_settled_date)
    its close is the vendor's regularMarketPrice; before that it is an open
    session and is skipped, never guessed."""
    import datetime as _dtm, collections as _co
    from zoneinfo import ZoneInfo as _zi
    meta = q["meta"]
    tz = _zi(meta["exchangeTimezoneName"])
    live_ts = meta.get("regularMarketTime")
    qq = q["indicators"]["quote"][0]
    n = len(q["timestamp"])
    col = lambda k: (qq.get(k) or [None] * n)
    rows = [(t, _dtm.datetime.fromtimestamp(t, tz), o, c, h, l)
            for t, o, c, h, l in zip(q["timestamp"], col("open"), col("close"), col("high"), col("low"))
            if o is not None]
    if not rows:
        return []
    usual = _co.Counter((r[1].hour, r[1].minute) for r in rows).most_common(1)[0][0]
    bars = {}
    live = None
    for t, local, o, c, h, l in rows:
        if t == live_ts and (local.hour, local.minute) != usual:
            live = (local.strftime("%Y-%m-%d"), float(o))   # the session in progress
            continue
        # Before mid-2010 the vendor's FX bars carry real closes; keep those.
        # A bar whose close sits on its open (within 10% of its range) is the
        # quirk, and takes the next bar's open instead.
        real = (c is not None and h is not None and l is not None and h > l
                and abs(c - o) > 0.1 * (h - l))
        bars[local.strftime("%Y-%m-%d")] = (float(o), float(c) if real else None)
    # The in-progress session is served stamped at the live time, not at
    # London midnight; its OPEN is still the close of the day before it.
    if live and live[0] not in bars:
        bars[live[0]] = (live[1], None)
    dates = sorted(bars)
    out = [[dates[i], round(bars[dates[i]][1] if bars[dates[i]][1] is not None else bars[dates[i + 1]][0], 4)]
           for i in range(len(dates) - 1)]
    last = dates[-1]
    rmp = meta.get("regularMarketPrice")
    ny = _zi("America/New_York")
    now_et = _dtm.datetime.fromtimestamp(now_ts, ny) if now_ts is not None else None
    if rmp is not None and last_settled_date(now_et) >= last:
        out.append([last, round(float(rmp), 4)])
        print(f"  fx close for the newest bar from regularMarketPrice: {meta.get('symbol', '?')} {last} = {round(float(rmp), 4)}")
    return out


def hold_fx_prior_close(pts, stored, now=None):
    """2026-12-18 (health sweep, LESSONS 4.79). Between the 17:00 ET close and
    midnight in London the vendor folds the finished day into the live bar, and
    once the next session is trading that bar's OPEN is the finished day's close.
    fx_bars() reads it as the close of the day before, so on Dec 7, 10 and 17 the
    ~23:00 to 24:00Z pass overwrote the prior close with the newest one and EUR/USD
    read 0.0% until the overnight pass (+0.6% on Dec 17, -1.2% on Dec 10). Inside
    that window the prior day's close stays as it is on file."""
    import datetime as _dtm
    from zoneinfo import ZoneInfo as _zi
    now = now or _dtm.datetime.now(_dtm.timezone.utc)
    if len(pts) < 2 or now.astimezone(_zi("America/New_York")).hour < 17:
        return pts
    if now.astimezone(_zi("Europe/London")).strftime("%Y-%m-%d") != str(pts[-1][0]):
        return pts
    on_file = {str(d): v for d, v in (stored or [])}.get(str(pts[-2][0]))
    if on_file is None or on_file == pts[-2][1]:
        return pts
    print(f"  fx prior close held: {pts[-2][0]} {on_file} on file, {pts[-2][1]} from the vendor's live bar")
    return pts[:-2] + [[pts[-2][0], on_file], pts[-1]]


def fx_closed_day(date_s):
    """2026-12-28 weekly check: spot FX does not trade on Christmas Day or New
    Year's Day anywhere, nor at weekends, but the vendor still prints a bar
    for Dec 25 that repeats Dec 24's close. Filed as a session, it made the
    EUR/USD, yen and sterling tiles read "Fri close 0.00%" on Monday Dec 28
    while Thursday's real move was hidden. Such a date is not a session."""
    import datetime as _dtm
    d = _dtm.date.fromisoformat(str(date_s)[:10])
    return d.weekday() >= 5 or (d.month, d.day) in ((12, 25), (1, 1))


def drop_fx_closed_days(pts):
    """Remove FX points dated on a day the FX market was closed (fx_closed_day),
    from the fresh pull and from the points already on file."""
    kept = [p for p in pts if not fx_closed_day(p[0])]
    if len(kept) != len(pts):
        print(f"  fx: dropped {len(pts) - len(kept)} point(s) dated on a closed FX day")
    return kept


def fetch_uranium_spot():
    """Live spot U3O8 ($/lb) from Numerco via Yellow Cake plc's public endpoint.
    Not a Yahoo ticker — returns the single live spot value (updated daily); we
    append today's reading onto the accumulating history. Returns float or None."""
    import requests, re
    r = requests.get("https://www.yellowcakeplc.com/api/spotUraniumPrice.php",
                     headers={"User-Agent": "Mozilla/5.0"}, timeout=20)
    r.raise_for_status()
    m = re.search(r"US\$([0-9.]+)/lb", r.text)
    return float(m.group(1)) if m else None


def merge(updates):
    hist = {}
    if os.path.exists(HISTORY_PATH):
        with open(HISTORY_PATH) as f:
            hist = json.load(f)
    before = set(hist)
    hist.update(updates)
    lost = before - set(hist)
    if lost:
        raise RuntimeError(f"REFUSING — would drop keys: {sorted(lost)}")
    with open(HISTORY_PATH, "w") as f:
        json.dump(hist, f, separators=(",", ":"))
    return len(hist)



def _sync_pipeline_health(updates):
    """Upsert a pipeline_health row per commodity/FX key so each new feed is
    tracked (shows on Admin·Data, watched by the freshness watchdog) instead
    of being fake-green. Mirrors fetch_history.py's proven upsert. Silent no-op
    if Supabase env is absent."""
    import os as _os, urllib.request as _ur, json as _json, urllib.error as _ue
    url=_os.environ.get("SUPABASE_URL"); key=_os.environ.get("SUPABASE_SERVICE_ROLE_KEY")
    if not (url and key): return
    n=0
    for k,e in updates.items():
        pts=e.get("points") or []
        if not pts: continue
        st=e.get("stats") or {}
        # Honest-stamp rule (2026-06-11): see fetch_history.py — real run time
        # for last_good_at; business date (midnight UTC) for data_as_of.
        import datetime as _dtm
        _now_iso=_dtm.datetime.now(_dtm.timezone.utc).isoformat()
        das=f"{min(str(pts[-1][0])[:10], _now_iso[:10])}T00:00:00+00:00"
        row={"indicator_id":k,"label":st.get("label") or k,"source":st.get("source") or "Yahoo Finance",
             "cadence":e.get("freq") or "D","expected_cadence_minutes":10080 if e.get("freq")=="W" else 1440,
             "data_as_of":das,"last_good_at":_now_iso,"status":"green","last_error":None,"coverage_pct":100.0}
        req=_ur.Request(f"{url}/rest/v1/pipeline_health?on_conflict=indicator_id",data=_json.dumps(row).encode(),method="POST",
            headers={"apikey":key,"Authorization":f"Bearer {key}","Content-Type":"application/json","Prefer":"return=minimal,resolution=merge-duplicates"})
        try:
            with _ur.urlopen(req,timeout=10) as r: r.read(); n+=1
        except Exception as ex: print(f"  pipeline_health upsert {k}: {ex}")
    print(f"  pipeline_health: {n} commodity/FX rows upserted")


GAL_PER_BBL = 42.0

# Refining margins, $/bbl: product price x 42 minus Brent, on the dates both
# settled. Derived from the two series already pulled this run (or the stored
# copies if a pull failed), so a crack can never mix a fresh leg with a stale one
# on the same date — it only exists where BOTH legs have that date.
CRACKS = [
    ("cmdty_diesel_crack",   "cmdty_heatoil",  "Diesel crack (ULSD − Brent)"),
    ("cmdty_gasoline_crack", "cmdty_gasoline", "Gasoline crack (RBOB − Brent)"),
]


def crack_points(product_pts, brent_pts):
    """[[date, product*42 - brent], ...] on shared dates, ascending."""
    b = {str(d): v for d, v in (brent_pts or []) if v is not None}
    out = []
    for d, v in (product_pts or []):
        d = str(d)
        if v is None or d not in b:
            continue
        out.append([d, round(float(v) * GAL_PER_BBL - float(b[d]), 2)])
    return sorted(out)


def _load_hist():
    if os.path.exists(HISTORY_PATH):
        with open(HISTORY_PATH) as f:
            return json.load(f)
    return {}


def _merge_points(stored_pts, fresh_pts):
    """Full-history union: stored points kept, fresh points win on shared dates,
    ascending by date. This is the 'hydrate-from-stored' preserve so a one-time
    deep seed is never truncated by later runs (LESSONS 4.8)."""
    m = {str(d): v for d, v in (stored_pts or [])}
    for d, v in (fresh_pts or []):
        m[str(d)] = v
    return [[d, m[d]] for d in sorted(m)]


# The daily Numerco accumulation began on this date. Everything BEFORE it is
# monthly backbone; everything from it on is our own daily readings.
URANIUM_DAILY_FROM = "2026-06-16"

def fetch_uranium_history_cameco():
    """Monthly industry-average spot U3O8 ($/lb), Jan-1988 -> latest, from Cameco.

    Cameco publishes each month-end average of the UxC and TradeTech spot
    prices. That is the SAME benchmark our daily Numerco reading measures:
    Cameco's Jun-2026 average is $85.00 and our first daily point (2026-06-16)
    is $85.75.

    It replaces IndexMundi, which was serving the Nuexco "restricted" price -- a
    DIFFERENT and much lower benchmark. Ours read $40.06 for Jan-2023 against
    Cameco's $50.63, $80.36 for Jan-2024 against $100.25, and $52.41 for
    Mar-2026 against $84.25. Splicing it behind the Numerco daily feed
    manufactured a ~20% step at the seam and made the card's trailing 3-year
    percentile a comparison between two different price definitions -- which is
    why $88.13 was reading 99th percentile. IndexMundi had also published
    nothing since Mar-2026. LESSONS 4.48.

    Returns [[YYYY-MM-01, price], ...] ascending, or raises.
    """
    import requests, re
    r = requests.get("https://www.cameco.com/invest/markets/uranium-price",
                     headers={"User-Agent": "Mozilla/5.0 (X11; Linux x86_64)"},
                     timeout=30)
    r.raise_for_status()
    html = r.text
    # The full-history table is the first one carrying YYYY/MM/DD rows; the two
    # summary grids further down are year-by-month pivots of the same numbers.
    start = html.find("<table")
    out = {}
    while start != -1 and not out:
        tbl = html[start:html.find("</table>", start)]
        for row in re.findall(r"<tr[^>]*>(.*?)</tr>", tbl, re.S):
            cells = [re.sub(r"\s+", " ", re.sub("<[^>]+>", "", c)).strip()
                     for c in re.findall(r"<t[dh][^>]*>(.*?)</t[dh]>", row, re.S)]
            cells = [c for c in cells if c]
            if len(cells) >= 2 and re.match(r"^\d{4}/\d{2}/\d{2}$", cells[0]):
                try:
                    v = float(cells[1].replace(",", ""))
                except ValueError:
                    continue
                y, mo, _ = cells[0].split("/")
                out[f"{y}-{mo}-01"] = round(v, 2)
        start = html.find("<table", start + 1)
    # Sanity gate: a layout change must fail LOUD and leave the held history
    # alone, never quietly hand back three rows that then overwrite 38 years.
    if len(out) < 400:
        raise RuntimeError(f"only {len(out)} monthly rows parsed (expected 400+)")
    bad = [d for d, v in out.items() if not (5.0 <= v <= 500.0)]
    if bad:
        raise RuntimeError(f"{len(bad)} implausible price(s), e.g. {bad[:3]}")
    return [[d, out[d]] for d in sorted(out)]


def run():
    updates = {}
    failed = []            # tickers whose series will ship STALE this run (bug #1274)
    hist0 = _load_hist()
    for key, ticker, name, bucket, unit in TARGETS:
        try:
            pts, idx_cutoff = fetch(ticker)
            # Completed-session guard. Two cases, one cutoff (2026-10-09):
            #  - before futures/FX settlement (17:05 ET) a bar dated today is
            #    an open session (the 2026-06-11 guard);
            #  - AFTER it, Yahoo already serves a bar dated TOMORROW — the
            #    evening session that opened at 18:00 ET. The job really runs
            #    ~20:10-21:30 ET, so every night it stored the first hours of
            #    the next session as the newest "close".
            # A bar is kept only if it is dated on or before the last session
            # that has settled.
            # 2026-10-21 (bug #1274): an equity index is complete on ITS
            # exchange's clock — Tokyo's Tuesday is done seven hours before
            # New York's Tuesday morning pass. index_cutoff() for an INDEX,
            # the futures/FX settlement clock for everything else.
            cutoff = idx_cutoff or last_settled_date()
            dropped = [p for p in pts if p[0] > cutoff]
            if dropped:
                print(f"  completed-session guard: dropped {[p[0] for p in dropped]} for {ticker}")
                pts = [p for p in pts if p[0] <= cutoff]
            if not pts:
                raise RuntimeError("no completed-session bars")
            if key == "cmdty_brent":
                pts = brent_front_fix(pts)
            else:
                pts = futures_splice_fix(ticker, pts)
            # Stored points get the same cut: the merge below keeps anything
            # already on file, so a future-dated bar written by an earlier run
            # would otherwise survive as the newest point forever.
            stored = [p for p in ((hist0.get(key) or {}).get("points") or []) if str(p[0]) <= cutoff]
            # Inside the span the vendor covers, the vendor's dates are the
            # only dates: a stored point there that the vendor does not have
            # is a leftover live-quote snapshot or a mis-dated bar, and it is
            # dropped. History older than the vendor's first bar is kept.
            if pts and not os.environ.get("MKT_RESEED"):
                have = {p[0] for p in pts}
                # 2026-11-03 (sweep): ...or NEWER than the vendor's newest bar.
                # After the 18:00 ET futures reopen (and past 00:00 UTC for
                # crypto) Yahoo's daily list briefly omits the session that just
                # settled - its bar is folded into the live one that
                # daily_bars() drops - so the 00:30Z pass purged Monday's
                # settled close for nine futures and Bitcoin and the tiles fell
                # back to Friday. A stored point past the vendor's last bar but
                # on/before the settled cutoff is a real close the vendor has
                # not re-listed yet, not a mis-dated bar; the cutoff above
                # already removes anything future-dated.
                last_v = pts[-1][0]
                kept = [p for p in stored if str(p[0]) < pts[0][0] or str(p[0]) in have or str(p[0]) > last_v]
                if len(stored) - len(kept):
                    print(f"  purge: {len(stored) - len(kept)} stored point(s) for {key} not in the vendor's daily bars")
                if len(kept) + len(have - {str(p[0]) for p in kept}) < 0.97 * len(stored):
                    raise RuntimeError(f"purge would shrink {key} by more than 3% — refusing")
                stored = kept
                if ticker.endswith("=F"):
                    pts = hold_recent_window(pts, stored)
                elif ticker.endswith("=X"):
                    pts = hold_fx_prior_close(pts, stored)
            # MKT_RESEED replaces with the clean daily pull (one-time, wipes any prior
            # coarse/monthly data); normal runs merge-preserve so depth never regresses.
            allpts = pts if os.environ.get("MKT_RESEED") else _merge_points(stored, pts)
            if ticker.endswith("=X"):
                allpts = drop_fx_closed_days(allpts)
            vals = [p[1] for p in allpts]
            freq = "D"
            thin = len(vals) < 60          # not enough history to rank yet
            pct = None if thin else pctrank_points(allpts)
            z = None if thin else zscore_points(allpts)
            state = "calm" if thin else state_for(pct)
            updates[key] = {
                "freq": freq, "unit": unit, "as_of": allpts[-1][0],
                "points": allpts,
                "stats": {"direction": "bw", "pctile_3yr": pct, "z_3yr": z,
                          "state": state, "bucket": bucket, "label": name,
                          "ranked": not thin},
            }
            pctxt = "  history building" if thin else f"{pct:5.1f}%ile  z={z:+.2f}  [{state}]"
            print(f"  {bucket:11s} {name:16s} {ticker:10s} pts={len(allpts):>5} {allpts[0][0]}->{allpts[-1][0]} last={allpts[-1][1]:>10}  {pctxt}")
        except Exception as e:
            print(f"  WARNING {name} ({ticker}): {e}")
            failed.append(f"{name} ({ticker})")

    for key, leg, name in CRACKS:
        try:
            src = lambda k: (updates.get(k) or hist0.get(k) or {}).get("points") or []
            cpts = crack_points(src(leg), src("cmdty_brent"))
            if len(cpts) < 60:
                raise RuntimeError(f"only {len(cpts)} shared dates")
            cpct, cz = pctrank_points(cpts), zscore_points(cpts)
            updates[key] = {
                "freq": "D", "unit": "$/bbl", "as_of": cpts[-1][0], "points": cpts,
                "stats": {"direction": "bw", "pctile_3yr": cpct, "z_3yr": cz,
                          "state": state_for(cpct), "bucket": "Commodities",
                          "label": name, "source": "Yahoo Finance futures (derived)",
                          "ranked": True},
            }
            print(f"  Commodities {name:30s} pts={len(cpts):>5} last={cpts[-1][1]:>8}  {cpct:5.1f}%ile")
        except Exception as e:
            print(f"  WARNING {name}: {e}")

    # Copper/gold ratio on the two closes just stored (fetch_history.py builds the
    # series; this keeps its recent points on the same contracts as the tape).
    try:
        src = lambda k: (updates.get(k) or hist0.get(k) or {}).get("points") or []
        cg = hist0.get("copper_gold") or {}
        cgpts = copper_gold_from_tape(cg.get("points") or [], src("cmdty_copper"), src("cmdty_gold"))
        if cgpts:
            updates["copper_gold"] = {**cg, "points": cgpts, "as_of": cgpts[-1][0]}
            print(f"  Commodities Copper / gold ratio pts={len(cgpts):>5} last={cgpts[-1]}")
    except Exception as e:
        print(f"  WARNING Copper / gold ratio: {e}")

    # Spot uranium (U3O8) — Numerco via Yellow Cake plc. Daily live value appended
    # onto accumulating history. Fail-loud: on any error we DON'T write, so the
    # chip honestly goes stale (red) rather than fake-green on a frozen value.
    try:
        spot = fetch_uranium_spot()
        if spot is None:
            raise RuntimeError("could not parse spot U3O8 from source")
        # New York date, not the runner's UTC date: the job runs in the US
        # evening, when UTC is already tomorrow, so the reading was being
        # stamped with a day that had not started. 2026-10-09.
        # Then the business day the reading belongs to, not the run's date:
        # see uranium_reading_date (2026-10-30). Daily points already on file
        # that fall on a weekend or after that day are dropped (backbone
        # monthly points, before URANIUM_DAILY_FROM, are untouched).
        today = uranium_reading_date()
        existing = (hist0.get("cmdty_uranium") or {})
        upts = [list(pt) for pt in (existing.get("points") or [])
                if pt[0] != today and (pt[0] < URANIUM_DAILY_FROM or _uranium_point_ok(pt[0], today))]
        # Monthly backbone, rebuilt on EVERY run rather than seeded once.
        # A one-time seed cannot correct itself and cannot extend: this one was
        # seeded in June 2026 from a source that had the wrong benchmark AND had
        # stopped publishing, and both faults sat there for two months because
        # nothing ever looked again. One HTTP call a day fixes that permanently.
        # Pre-seam points are REPLACED, not merged — Cameco is the authority for
        # every date before our own daily readings begin. LESSONS 4.48.
        daily = [p for p in upts if p[0] >= URANIUM_DAILY_FROM]
        try:
            monthly = fetch_uranium_history_cameco()
            backbone = [m for m in monthly if m[0] < URANIUM_DAILY_FROM]
            if len(backbone) < 400:
                raise RuntimeError(f"backbone only {len(backbone)} points before the seam")
            upts = backbone + daily
            print(f"  Uranium backbone: {len(backbone)} monthly points from Cameco "
                  f"({backbone[0][0]}->{backbone[-1][0]}) + {len(daily)} daily since "
                  f"{URANIUM_DAILY_FROM}")
        except Exception as se:
            print(f"  WARNING Uranium Cameco backbone: {se} — keeping existing history")
        upts.append([today, round(spot, 2)])
        um = {p[0]: p[1] for p in upts}
        upts = [[d, um[d]] for d in sorted(um)]   # dedupe + ascending; no truncation
        uvals = [pt[1] for pt in upts]
        uthin = len(uvals) < 60
        upct = None if uthin else pctrank_points(upts)
        uz = None if uthin else zscore_points(upts)
        updates["cmdty_uranium"] = {
            "freq": "D", "unit": "$/lb", "as_of": today, "points": upts,
            "stats": {"direction": "bw", "pctile_3yr": upct, "z_3yr": uz,
                      "state": "calm" if uthin else state_for(upct), "bucket": "Commodities",
                      "label": "Uranium",
                      "source": "Numerco daily spot U3O8 (Yellow Cake plc) over "
                                "Cameco monthly industry-average spot (UxC + TradeTech)",
                      "stats_basis": f"{STATS_YEARS}y window, month-end sampled",
                      "ranked": not uthin},
        }
        print(f"  Commodities Uranium          spot=US${spot}/lb  ({'history building' if uthin else f'{upct:.1f}%ile'})")
    except Exception as e:
        print(f"  WARNING Uranium (Numerco/Yellow Cake): {e} — not written; chip will read stale")

    if not updates:
        print("No market indicators produced; leaving file untouched.")
        sys.exit(1)
    total = merge(updates)
    _ = total
    print(f"\nMerged {len(updates)} market indicators ({total} keys total).")
    _sync_pipeline_health({k: v for k, v in updates.items() if k != "copper_gold"})  # fetch_history.py stamps that row
    if failed:
        # Loud, at the very end where a log reader lands, and in the Actions
        # job summary so a stale series is visible without opening the log.
        msg = f"STALE THIS RUN ({len(failed)}): " + ", ".join(failed)
        print("\n" + msg)
        summary = os.environ.get("GITHUB_STEP_SUMMARY")
        if summary:
            with open(summary, "a") as fh:
                fh.write(f"### fetch_market_indicators\n{msg}\n")


def selftest():
    ok = True
    vals = list(range(1, 201))
    p = pctrank_latest(vals, WINDOW_DAYS)
    ok &= abs(p - 100.0) < 1e-9
    print(f"  {'OK' if abs(p-100)<1e-9 else 'FAIL'} pctrank(max) = {p}")
    z = zscore_latest(vals, WINDOW_DAYS)
    ok &= z > 1.5
    print(f"  {'OK' if z>1.5 else 'FAIL'} zscore(max) = {z:+.2f}")
    fxp = drop_fx_closed_days([["2026-12-23", 1.0673], ["2026-12-24", 1.0696], ["2026-12-25", 1.0696],
                               ["2026-12-28", 1.0701], ["2027-01-01", 1.07]])
    good = [p[0] for p in fxp] == ["2026-12-23", "2026-12-24", "2026-12-28"]
    ok &= good
    print(f"  {'OK' if good else 'FAIL'} fx Christmas / New Year rows dropped: {[p[0] for p in fxp]}")
    # _stats_window: a dense daily window passes through; a sparse mixed one is
    # normalised to one point per month and is bounded by the 3-year cut.
    import datetime as _td
    base = _td.date(2026, 8, 19)
    dense = [[(base - _td.timedelta(days=i)).isoformat(), float(i)] for i in range(1500)][::-1]
    w1 = _stats_window(dense)
    ok &= 250 <= len(w1) <= 1100
    print(f"  {'OK' if 250 <= len(w1) <= 1100 else 'FAIL'} dense kept daily and cut at 3y, n={len(w1)} (of 1500)")
    sparse = ([[f"2015-{m:02d}-01", 10.0] for m in range(1, 13)]
              + [[f"{y}-{m:02d}-01", 20.0] for y in (2024, 2025) for m in range(1, 13)]
              + [[f"2026-{m:02d}-01", 20.0] for m in range(1, 8)]
              + [[f"2026-08-{d:02d}", 30.0] for d in range(1, 20)])
    w2 = _stats_window(sparse)
    ok &= len(w2) <= 40 and w2[-1] == 30.0
    print(f"  {'OK' if len(w2) <= 40 and w2[-1] == 30.0 else 'FAIL'} sparse window month-end sampled, n={len(w2)}, last={w2[-1]}")
    ok &= all(v != 10.0 for v in w2)
    print(f"  {'OK' if all(v != 10.0 for v in w2) else 'FAIL'} 2015 points excluded by the 3y cut")
    # null close on the session before the newest index bar (Nikkei, 2026-12-15)
    from zoneinfo import ZoneInfo as _zg
    _gq = {"meta": {"regularMarketPrice": 58033.11, "fulldayChange": -165.102, "regularMarketTime": 1797403503},
           "timestamp": [1797206400, 1797292800, 1797379200],
           "indicators": {"quote": [{"close": [58683.5586, None, 58033.1094]}]}}
    _gd = {"2026-12-14": 58683.5586, "2026-12-16": 58033.1094}
    _fill_prior_index_gap(_gq, _gd, _zg("Asia/Tokyo"))
    _gh = {"2026-12-14": 58198.212, "2026-12-16": 58033.1094}
    _fill_prior_index_gap(_gq, _gh, _zg("Asia/Tokyo"))
    good = _gd.get("2026-12-15") == 58198.212 and "2026-12-15" not in _gh
    ok &= good
    print(f"  {'OK' if good else 'FAIL'} null prior index close recovered; holiday row left alone")
    ok &= state_for(95) == "extreme" and state_for(50) == "calm" and state_for(8) == "extreme"
    print(f"  states: 95->{state_for(95)} 50->{state_for(50)} 8->{state_for(8)}")
    # crack: product $/gal x 42 - Brent, only on dates both legs have
    cp = crack_points([["2026-10-01", 3.0], ["2026-10-02", 3.1], ["2026-10-03", 3.2]],
                      [["2026-10-01", 90.0], ["2026-10-03", 100.0]])
    good = cp == [["2026-10-01", 36.0], ["2026-10-03", 34.4]]
    ok &= good
    print(f"  {'OK' if good else 'FAIL'} crack = 3.00*42-90 = 36.0 on shared dates only: {cp}")
    # completed-session cutoff: before settlement -> yesterday; after -> today,
    # and tomorrow's already-open evening session is never "settled".
    from zoneinfo import ZoneInfo as _zi2
    _ny = _zi2("America/New_York")
    c1 = last_settled_date(_td.datetime(2026, 10, 9, 8, 0, tzinfo=_ny))
    c2 = last_settled_date(_td.datetime(2026, 10, 8, 20, 40, tzinfo=_ny))
    good = c1 == "2026-10-08" and c2 == "2026-10-08" and "2026-10-09" > c2
    ok &= good
    print(f"  {'OK' if good else 'FAIL'} settled cutoff: 8:00 ET Oct 9 -> {c1}; 20:40 ET Oct 8 -> {c2}")
    # Uranium reading date (2026-10-30): Fri 04:40 ET -> Thu; Thu 21:00 ET ->
    # Thu; Sat and Mon-morning readings -> Fri; weekend/future points dropped.
    u1 = uranium_reading_date(_td.datetime(2026, 10, 30, 4, 40, tzinfo=_ny))
    u2 = uranium_reading_date(_td.datetime(2026, 10, 29, 21, 0, tzinfo=_ny))
    u3 = uranium_reading_date(_td.datetime(2026, 10, 24, 22, 0, tzinfo=_ny))
    u4 = uranium_reading_date(_td.datetime(2026, 11, 2, 2, 40, tzinfo=_ny))
    keep = [d for d in ("2026-10-23", "2026-10-24", "2026-10-29", "2026-10-30") if _uranium_point_ok(d, u1)]
    good = (u1, u2, u3, u4) == ("2026-10-29", "2026-10-29", "2026-10-23", "2026-10-30") and keep == ["2026-10-23", "2026-10-29"]
    ok &= good
    print(f"  {'OK' if good else 'FAIL'} uranium reading date: {u1} {u2} {u3} {u4}; kept {keep}")
    # Thanksgiving 2026 (4.57): Fri 04:40 ET -> Wed; the Thursday point is dropped.
    u5 = uranium_reading_date(_td.datetime(2026, 11, 27, 4, 40, tzinfo=_ny))
    keep5 = [d for d in ("2026-11-25", "2026-11-26") if _uranium_point_ok(d, u5)]
    good = u5 == "2026-11-25" and keep5 == ["2026-11-25"]
    ok &= good
    print(f"  {'OK' if good else 'FAIL'} uranium holiday: {u5}; kept {keep5}")
    # daily_bars: London-midnight FX bar is dated by London, the appended live
    # quote and a null close are not bars.
    _lon = _zi2("Europe/London")
    _b = lambda y, m, d, hh=0, mm=0, z=_lon: int(_td.datetime(y, m, d, hh, mm, tzinfo=z).timestamp())
    _live = _b(2026, 10, 9, 13, 50)
    got = daily_bars({"meta": {"exchangeTimezoneName": "Europe/London", "regularMarketTime": _live},
                      "timestamp": [_b(2026, 10, 7), _b(2026, 10, 8), _b(2026, 10, 9), _live],
                      "indicators": {"quote": [{"close": [1.1254, 1.1201, None, 1.1198]}]}})
    good = got == [["2026-10-07", 1.1254], ["2026-10-08", 1.1201]]
    ok &= good
    print(f"  {'OK' if good else 'FAIL'} daily_bars drops the live quote and the null bar: {got}")
    # fx_bars (2026-11-09): a finished FX bar's close is its open, so day D's
    # close is the next bar's open; the newest bar takes regularMarketPrice
    # only once its New York session has ended.
    _nyz = _zi2("America/New_York")
    _fxq = lambda live_ts: {"meta": {"exchangeTimezoneName": "Europe/London", "regularMarketTime": live_ts,
                                     "regularMarketPrice": 1.1143, "symbol": "EURUSD=X"},
                            "timestamp": [_b(2026, 11, 5), _b(2026, 11, 6), live_ts],
                            "indicators": {"quote": [{"open": [1.1237, 1.1221, 1.1143],
                                                      "close": [1.1235, 1.1228, 1.1143]}]}}
    _fri_eve = int(_td.datetime(2026, 11, 6, 17, 15, tzinfo=_nyz).timestamp())
    _fri_mid = int(_td.datetime(2026, 11, 6, 11, 0, tzinfo=_nyz).timestamp())
    eve = fx_bars(_fxq(_fri_eve - 60), now_ts=_fri_eve)
    mid = fx_bars(_fxq(_fri_mid - 60), now_ts=_fri_mid)
    _mon = int(_td.datetime(2026, 11, 9, 6, 10, tzinfo=_nyz).timestamp())
    _mq = {"meta": {"exchangeTimezoneName": "Europe/London", "regularMarketTime": _mon,
                    "regularMarketPrice": 1.1198, "symbol": "EURUSD=X"},
           "timestamp": [_b(2026, 11, 5), _b(2026, 11, 6), _mon],
           "indicators": {"quote": [{"open": [1.1237, 1.1227, 1.1141], "close": [1.1235, 1.1228, 1.1198]}]}}
    mon = fx_bars(_mq, now_ts=_mon)
    good = (eve == [["2026-11-05", 1.1221], ["2026-11-06", 1.1143]] and mid == [["2026-11-05", 1.1221]]
            and mon == [["2026-11-05", 1.1227], ["2026-11-06", 1.1141]])
    ok &= good
    print(f"  {'OK' if good else 'FAIL'} fx_bars: next open closes day D, newest bar only after NY close: {eve} / {mid} / {mon}")
    # Dec 17, 18:54 ET: the live bar opened the NEXT session, so its open
    # (Dec 17's close) was read as Dec 16's. At 01:40 ET the vendor wins again.
    _st = [["2026-12-15", 1.076], ["2026-12-16", 1.0672], ["2026-12-17", 1.073]]
    _pv = [["2026-12-15", 1.076], ["2026-12-16", 1.0732], ["2026-12-17", 1.0733]]
    _at = lambda h, m, d=17: _td.datetime(2026, 12, d, h, m, tzinfo=_nyz)
    good = (hold_fx_prior_close(_pv, _st, _at(18, 54)) == [["2026-12-15", 1.076], ["2026-12-16", 1.0672], ["2026-12-17", 1.0733]]
            and hold_fx_prior_close(_pv, _st, _at(1, 40, 18)) == _pv
            and hold_fx_prior_close(_pv, _st, _at(20, 0)) == _pv
            and hold_fx_prior_close(_pv, [], _at(18, 54)) == _pv)
    ok &= good
    print(f"  {'OK' if good else 'FAIL'} fx prior close held between the NY close and London midnight")
    # Copper/gold follows the tape: spliced 1.476 becomes 1.449; a raw point the
    # tape does not have yet is left out; older history is untouched.
    _cg = copper_gold_from_tape([["2005-01-03", 9.0], ["2026-12-16", 1.435], ["2026-12-17", 1.476], ["2026-12-18", 1.5]],
                                [["2004-01-02", 1.0], ["2026-12-16", 5.2225], ["2026-12-17", 5.4115]],
                                [["2004-01-02", 400.0], ["2026-12-16", 3638.8], ["2026-12-17", 3734.6001]])
    good = _cg == [["2005-01-03", 9.0], ["2026-12-16", 1.435], ["2026-12-17", 1.449]]
    ok &= good
    print(f"  {'OK' if good else 'FAIL'} copper/gold ratio from the tape: {_cg}")
    # A half-session close is stamped 09:30, not 00:00, and is still a close.
    _ny = _zi2("America/New_York")
    got = daily_bars({"meta": {"exchangeTimezoneName": "America/New_York", "regularMarketTime": _b(2026, 1, 2, 9, 47, _ny)},
                      "timestamp": [_b(2025, 12, 22, 0, 0, _ny), _b(2025, 12, 23, 0, 0, _ny), _b(2025, 12, 24, 9, 30, _ny), _b(2025, 12, 26, 0, 0, _ny)],
                      "indicators": {"quote": [{"close": [58.0, 58.38, 58.35, 56.74]}]}})
    good = ["2025-12-24", 58.35] in got and len(got) == 4
    ok &= good
    print(f"  {'OK' if good else 'FAIL'} daily_bars keeps a half-session close stamped 09:30: {got[-2:]}")
    # An overseas INDEX after its close: Yahoo stamps the finished session at
    # regularMarketTime (15:30 Tokyo), not the usual 09:00 open stamp. Once the
    # regular session has ended that entry is the close and is kept; while the
    # session is still open it is a live quote and is dropped.
    _tk = _zi2("Asia/Tokyo")
    _close = _b(2026, 10, 13, 15, 30, _tk)
    _q = {"meta": {"exchangeTimezoneName": "Asia/Tokyo", "instrumentType": "INDEX",
                   "regularMarketTime": _close,
                   "currentTradingPeriod": {"regular": {"start": _b(2026, 10, 13, 9, 0, _tk), "end": _close}}},
          "timestamp": [_b(2026, 10, 8, 9, 0, _tk), _b(2026, 10, 9, 9, 0, _tk), _close],
          "indicators": {"quote": [{"close": [69042.1, 69030.9, 69500.0]}]}}
    after = daily_bars(_q, now_ts=_close + 6 * 3600)
    during = daily_bars(_q, now_ts=_close - 2 * 3600)
    good = after[-1] == ["2026-10-13", 69500.0] and during[-1] == ["2026-10-09", 69030.9]
    ok &= good
    print(f"  {'OK' if good else 'FAIL'} daily_bars keeps a closed INDEX session, drops it mid-session: {after[-1]} / {during[-1]}")
    # Evening run in New York = next morning in Tokyo: the period has rolled to
    # Oct 14 (not yet open), and the Oct 13 close must still be kept.
    _q3 = json.loads(json.dumps(_q))
    _q3["meta"]["currentTradingPeriod"] = {"regular": {"start": _b(2026, 10, 14, 9, 0, _tk), "end": _b(2026, 10, 14, 15, 30, _tk)}}
    got = daily_bars(_q3, now_ts=_b(2026, 10, 14, 8, 55, _tk))
    good = got[-1] == ["2026-10-13", 69500.0]
    ok &= good
    print(f"  {'OK' if good else 'FAIL'} daily_bars keeps the close after the period rolls to the next day: {got[-1]}")
    # The same shape on FX (not an INDEX) is still dropped after the 'end'.
    _q2 = json.loads(json.dumps(_q)); _q2["meta"]["instrumentType"] = "CURRENCY"
    good = daily_bars(_q2, now_ts=_close + 6 * 3600)[-1] == ["2026-10-09", 69030.9]
    ok &= good
    print(f"  {'OK' if good else 'FAIL'} non-INDEX live quote still dropped after the period end")
    # 2026-10-21 (bug #1274): the evening window — the finished session is not
    # served as a bar (absent, or a null close); meta still carries the close.
    # Ended session -> filled from regularMarketPrice; open session -> not.
    _q4 = json.loads(json.dumps(_q3)); _q4["meta"]["regularMarketPrice"] = 69500.0
    _q4["timestamp"] = _q4["timestamp"][:2]; _q4["indicators"]["quote"][0]["close"] = [69042.1, 69030.9]
    got_abs = daily_bars(_q4, now_ts=_b(2026, 10, 14, 8, 55, _tk))
    _q5 = json.loads(json.dumps(_q3)); _q5["meta"]["regularMarketPrice"] = 69500.0
    _q5["indicators"]["quote"][0]["close"] = [69042.1, 69030.9, None]
    got_null = daily_bars(_q5, now_ts=_b(2026, 10, 14, 8, 55, _tk))
    _q6 = json.loads(json.dumps(_q5)); _q6["meta"]["currentTradingPeriod"] = _q["meta"]["currentTradingPeriod"]
    got_open = daily_bars(_q6, now_ts=_close - 2 * 3600)
    good = (got_abs[-1] == ["2026-10-13", 69500.0] and got_null[-1] == ["2026-10-13", 69500.0]
            and got_open[-1] == ["2026-10-09", 69030.9])
    ok &= good
    print(f"  {'OK' if good else 'FAIL'} ended INDEX session with no bar filled from regularMarketPrice "
          f"(absent {got_abs[-1]}, null {got_null[-1]}); open session not: {got_open[-1]}")
    # index_cutoff: Tokyo's Tuesday is complete at 23:00 JST Tuesday (New
    # York's Tuesday morning pass) and not at 15:40 JST (inside the grace);
    # Frankfurt at 16:00 CEST is mid-session -> Monday; a future is None.
    _q7 = {"meta": {"instrumentType": "INDEX", "exchangeTimezoneName": "Asia/Tokyo",
                    "currentTradingPeriod": {"regular": {"start": _b(2026, 10, 20, 9, 0, _tk), "end": _b(2026, 10, 20, 15, 30, _tk)}}}}
    _de = _zi2("Europe/Berlin")
    _q8 = {"meta": {"instrumentType": "INDEX", "exchangeTimezoneName": "Europe/Berlin",
                    "currentTradingPeriod": {"regular": {"start": _b(2026, 10, 20, 9, 0, _de), "end": _b(2026, 10, 20, 17, 30, _de)}}}}
    c_tk_eve = index_cutoff(_q7, now_ts=_b(2026, 10, 20, 23, 0, _tk))
    c_tk_grace = index_cutoff(_q7, now_ts=_b(2026, 10, 20, 15, 40, _tk))
    c_de_mid = index_cutoff(_q8, now_ts=_b(2026, 10, 20, 16, 0, _de))
    c_fut = index_cutoff({"meta": {"instrumentType": "FUTURE", "exchangeTimezoneName": "America/New_York"}})
    good = c_tk_eve == "2026-10-20" and c_tk_grace == "2026-10-19" and c_de_mid == "2026-10-19" and c_fut is None
    ok &= good
    print(f"  {'OK' if good else 'FAIL'} index_cutoff: Tokyo 23:00 -> {c_tk_eve}; Tokyo 15:40 -> {c_tk_grace}; "
          f"Frankfurt 16:00 -> {c_de_mid}; future -> {c_fut}")
    # Brent front month (2026-11-25): Jan-27 expires Mon Nov 30 2026, so Nov 24
    # and Nov 30 are BZF27, Dec 1 and Dec 31 (its expiry day) BZG27; an Aug month end on the summer
    # bank holiday rolls back to the Friday; the explicit contract wins on
    # recent dates and nothing older is touched.
    import datetime as _dtb
    syms = (brent_front_symbol("2026-11-24"), brent_front_symbol("2026-11-30"),
            brent_front_symbol("2026-12-01"), brent_front_symbol("2026-12-31"),
            brent_front_symbol("2026-08-31"), brent_front_symbol("2026-08-28"))
    good = syms == ("BZF27.NYM", "BZF27.NYM", "BZG27.NYM", "BZG27.NYM", "BZX26.NYM", "BZV26.NYM")
    _cont = [["2026-11-10", 90.0], ["2026-11-23", 86.72], ["2026-11-24", 88.50]]
    _fix = brent_front_fix(_cont, fetcher=lambda s: [["2026-11-23", 89.37], ["2026-11-24", 91.40]],
                           today=_dtb.date(2026, 11, 24))
    good &= _fix == [["2026-11-10", 90.0], ["2026-11-23", 89.37], ["2026-11-24", 91.40]]
    def _boom(s):
        raise RuntimeError("429")
    good &= brent_front_fix(_cont, fetcher=_boom, today=_dtb.date(2026, 11, 24)) == _cont
    # Across the Jan-27 expiry (Mon Nov 30): Dec 1's front is BZG27, so Nov 27
    # and Nov 30 are read from BZG27 too and the Dec 1 change is one contract.
    _exp = [["2026-11-27", 95.44], ["2026-11-30", 95.66], ["2026-12-01", 94.79]]
    _seen = []
    def _g27(s):
        _seen.append(s)
        return [["2026-11-27", 88.10], ["2026-11-30", 88.40], ["2026-12-01", 94.79]]
    _fx2 = brent_front_fix(_exp, fetcher=_g27, today=_dtb.date(2026, 12, 1))
    good &= _seen == ["BZG27.NYM"] and _fx2 == [["2026-11-27", 88.10], ["2026-11-30", 88.40], ["2026-12-01", 94.79]]
    # Feb-27 expiry day (Thu Dec 31 2026, LESSONS 4.83): BZG27's Dec 31 bar is
    # a placeholder copy of Dec 30, so the window is read from BZH27 and the
    # Dec 31 change is March against March (+7.1%), not +0.03%.
    _dec = [["2026-12-29", 89.37], ["2026-12-30", 87.03], ["2026-12-31", 90.33]]
    _bk3 = {"BZG27.NYM": ([["2026-12-29", 89.37], ["2026-12-30", 87.03], ["2026-12-31", 87.06]], {"2026-12-31"}),
            "BZH27.NYM": ([["2026-12-29", 87.18], ["2026-12-30", 84.32], ["2026-12-31", 90.33]], set())}
    _seen3 = []
    def _dec31(s):
        _seen3.append(s)
        return _bk3[s]
    _fx3 = brent_front_fix(_dec, fetcher=_dec31, today=_dtb.date(2026, 12, 31))
    good &= _seen3 == ["BZG27.NYM", "BZH27.NYM"] and _fx3 == [["2026-12-29", 87.18], ["2026-12-30", 84.32], ["2026-12-31", 90.33]]
    good &= _next_brent_symbol("BZZ26.NYM") == "BZF27.NYM" and _next_brent_symbol("BZG27.NYM") == "BZH27.NYM"
    _pq = {"meta": {"exchangeTimezoneName": "America/New_York"}, "timestamp": [1798606800, 1798693200],
           "indicators": {"quote": [{"open": [88.95, 87.06], "high": [88.95, 87.06], "low": [86.87, 87.06],
                                     "close": [87.03, 87.06], "volume": [928, 928]}]}}
    good &= placeholder_dates(_pq) == {"2026-12-31"}
    ok &= good
    print(f"  {'OK' if good else 'FAIL'} brent front month: {syms}; fixed {_fix[-2:]}")
    # CME splice (2026-12-04): Dec 3 evening, ZC=F's newest bar was March
    # (464.75) over a December history (Dec 2 449.00). December is in its
    # delivery month, so the window is read from March. A same-contract
    # newest bar, a missing contract and a non-futures symbol change nothing.
    _zc = [["2026-12-01", 446.0], ["2026-12-02", 449.0], ["2026-12-03", 464.75]]
    _bk = {"ZCZ26.CBT": [["2026-12-02", 449.0], ["2026-12-03", 450.0]],
           "ZCH27.CBT": [["2026-12-02", 464.75], ["2026-12-03", 465.0]]}
    def _cbt(s):
        if s not in _bk:
            raise RuntimeError("404")
        return _bk[s]
    good = futures_splice_fix("ZC=F", _zc, fetcher=_cbt) == [["2026-12-01", 446.0], ["2026-12-02", 464.75], ["2026-12-03", 464.75]]
    # Nov 30, before delivery: December's own bar is the right one.
    _bn = {"ZCZ26.CBT": [["2026-11-27", 449.0], ["2026-11-30", 450.0]],
           "ZCH27.CBT": [["2026-11-27", 464.0], ["2026-11-30", 465.0]]}
    good &= futures_splice_fix("ZC=F", [["2026-11-27", 449.0], ["2026-11-30", 465.0]],
                               fetcher=lambda s: _bn[s]) == _bn["ZCZ26.CBT"]
    _same = [["2026-12-02", 449.0], ["2026-12-03", 450.0]]
    good &= futures_splice_fix("ZC=F", _same, fetcher=_cbt) == _same
    good &= futures_splice_fix("ZC=F", _zc, fetcher=_boom) == _zc
    good &= futures_splice_fix("^RUT", _zc, fetcher=_cbt) == _zc
    # Delivery month (2026-12-09): Dec 8 evening, ZW=F's newest bar was March
    # (580.75) over a December history (Dec 7 552.75); ZWZ26's own Dec 7 bar
    # was a thin trade at 553.25, so nothing matches exactly. The March bar is
    # recognised and the window is read from March (2026-12-15: it used to be
    # left out), so the day reads +0.7%, March against March.
    _zw = [["2026-12-04", 557.5], ["2026-12-07", 552.75], ["2026-12-08", 580.75]]
    _bw = {"ZWZ26.CBT": [["2026-12-07", 553.25], ["2026-12-08", 561.75]],
           "ZWH27.CBT": [["2026-12-07", 576.5], ["2026-12-08", 580.75]]}
    def _wcbt(s):
        if s not in _bw:
            raise RuntimeError("404")
        return _bw[s]
    good &= futures_splice_fix("ZW=F", _zw, fetcher=_wcbt) == [["2026-12-04", 557.5], ["2026-12-07", 576.5], ["2026-12-08", 580.75]]
    _zw_ok = [["2026-12-07", 552.75], ["2026-12-08", 553.25]]
    good &= futures_splice_fix("ZW=F", _zw_ok, fetcher=_wcbt) == _zw_ok
    # Corn's December contract is in delivery on Dec 3, so the March window is
    # used there too (see the first corn case above).
    # Last trading day (Dec 14): ZWZ26 has no bar, the newest bar is March.
    _zx = [["2026-12-10", 541.0], ["2026-12-11", 534.75], ["2026-12-14", 557.0]]
    _bx = {"ZWZ26.CBT": [["2026-12-10", 541.0], ["2026-12-11", 534.75]],
           "ZWH27.CBT": [["2026-12-10", 568.0], ["2026-12-11", 563.0], ["2026-12-14", 557.0]]}
    good &= futures_splice_fix("ZW=F", _zx, fetcher=lambda s: _bx[s]) == _bx["ZWH27.CBT"]
    # The day after: Dec 14 December settlement, Dec 15 March -> March window;
    # two days after the roll both newest bars are March and it still holds.
    _bx["ZWH27.CBT"] = _bx["ZWH27.CBT"] + [["2026-12-15", 560.0], ["2026-12-16", 561.0]]
    _zy = [["2026-12-11", 534.75], ["2026-12-14", 528.75], ["2026-12-15", 560.0]]
    good &= futures_splice_fix("ZW=F", _zy, fetcher=lambda s: _bx[s]) == _bx["ZWH27.CBT"][1:4]
    good &= futures_splice_fix("ZW=F", _zy + [["2026-12-16", 561.0]], fetcher=lambda s: _bx[s]) == _bx["ZWH27.CBT"][1:]
    # Silver Dec 14: the continuous bar is the settlement (41.73), SIZ26's own
    # bar a thin trade (42.785), no later contract matches -> unchanged.
    _si = [["2026-12-11", 43.292], ["2026-12-14", 41.73]]
    _bs = {"SIZ26.CMX": [["2026-12-11", 43.292], ["2026-12-14", 42.785]],
           "SIH27.CMX": [["2026-12-11", 43.71], ["2026-12-14", 42.13]]}
    good &= futures_splice_fix("SI=F", _si, fetcher=lambda s: _bs[s]) == _si
    good &= cme_candidate_symbols("ZC", "2026-12-03")[:2] == ["ZCZ26.CBT", "ZCH27.CBT"]
    good &= cme_candidate_symbols("NG", "2026-11-25")[:2] == ["NGZ26.NYM", "NGF27.NYM"] and cme_candidate_symbols("CL", "2026-12-31")[0] == "CLF27.NYM"
    good &= cme_candidate_symbols("GC", "2026-12-03")[:2] == ["GCZ26.CMX", "GCG27.CMX"]
    # Dec 15, 21:40 ET: the vendor's list stops at Dec 14 (December contract)
    # while the stored window is March's; once Dec 15 is listed, fresh wins.
    _st = [["2026-12-04", 440.0], ["2026-12-14", 445.0], ["2026-12-15", 444.25]]
    good &= hold_recent_window([["2026-11-20", 430.0], ["2026-12-14", 425.25]], _st) == [["2026-11-20", 430.0], ["2026-12-14", 445.0]]
    _fr = [["2026-12-14", 445.0], ["2026-12-15", 443.75]]
    good &= hold_recent_window(_fr, _st) == _fr and hold_recent_window(_fr, []) == _fr
    ok &= good
    print(f"  {'OK' if good else 'FAIL'} CME splice: Dec 3 corn over a December history -> March window; same contract / no contract unchanged")
    # merge guard
    import tempfile
    global HISTORY_PATH
    with tempfile.TemporaryDirectory() as d:
        HISTORY_PATH = os.path.join(d, "h.json")
        json.dump({"vix": {"keep": 1}}, open(HISTORY_PATH, "w"))
        merge({"cmdty_gold": {"new": 1}})
        back = json.load(open(HISTORY_PATH))
        ok &= "vix" in back and "cmdty_gold" in back
        print(f"  {'OK' if ('vix' in back and 'cmdty_gold' in back) else 'FAIL'} merge preserves keys")
    print("\nSELFTEST", "PASSED" if ok else "FAILED")
    return ok


if __name__ == "__main__":
    if "--selftest" in sys.argv:
        sys.exit(0 if selftest() else 1)
    run()
