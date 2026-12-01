#!/usr/bin/env python3
"""score_trade_ideas.py — mark every published Trade Idea, honestly.

Joe, 2026-08-17: *"Can we somehow track our trade ideas and how they performed?
I'd like to start collecting historical data on our calls."*

The problem this solves is not arithmetic, it is discipline. A note says
"US bank equities — the KBW-style bank complex, held outright", which is prose
and cannot be marked. So every note now carries a `scorecard` block naming the
series, the side, the horizon and the invalidation LEVEL, written at publication
time and never touched afterwards. This script is a pure function of that block
plus public/indicator_history.json. It has no opinions and no inputs a later
session could nudge.

Five rules are enforced here rather than remembered:

  1. ENTRY IS THE LAST CLOSE THAT EXISTED WHEN THE NOTE PUBLISHED. Not a level
     chosen afterwards, not an intraday print, not the best fill that week —
     the most recent settled close as of the note's own `published_at` stamp.

     The first version of this rule said "the first close ON OR AFTER the
     publish date", and it was wrong in a way that took a day to see. Every
     note so far published while its market was shut or mid-session: the FX
     note at 2:17 PM ET Friday, the rates note at 7:28 PM ET Sunday, the equity
     note at 11:01 AM ET Monday. Under the old rule each entered at the NEXT
     close, which silently threw away the first full session of the call.
     Joe, 2026-08-18: "It's 8/18, we've made calls 8/14, 8/16, and 8/17 - all
     made before Monday's market open and we have no performance tracked. This
     doesn't make sense."

     The corrected rule is also the one that agrees with the notes themselves.
     The FX note printed "EUR/USD, spot 1.153" and the last close before it
     published was 1.1535; the rates note printed a 2.27% breakeven and the
     last close was 2.27. A reader acts on the level the note showed them, so
     that is the level the note is graded from.

     This is still not the level TYPED in the prose — it is looked up from
     indicator_history by timestamp, so it cannot be chosen, only computed. A
     close dated D is treated as available from 21:00 UTC on D (5 PM ET, after
     the 17:05 futures and FX settlement), which is deliberately conservative:
     a note published at 4:30 PM ET enters at the PREVIOUS day's close rather
     than claiming a settle that was minutes old.

  2. EVERY NOTE IS SCORED, INCLUDING THE ONES THAT DID NOT WORK. A note whose
     series is missing is reported as `unscoreable` WITH THE REASON and counted
     in the totals — never silently dropped. Silent omission is how a track
     record becomes a marketing document.

  3. THE INVALIDATION LEVEL IS HONOURED. If the note said "this dies above 1.00"
     and 1.00 prints, the call closes there, at whatever it is worth on that
     day. It does not get to run on into a recovery. A stop written before the
     fact and ignored afterwards is worse than no stop.

  4. THE PATH IS RECORDED, NOT JUST THE DESTINATION. Maximum favourable and
     adverse excursion, so a call that was 12% underwater before it came good
     cannot be reported as though it were a straight line.

  5a. A BROKEN THESIS CLOSES THE CALL (2026-09-30). The weekly review
     (scripts/thesis_review.py) can find that the reason for a call is gone
     before price reaches the stop. When its record carries a "broken" verdict
     for a note, the call closes at the last close on or before that review
     date, status `closed_thesis`, and does not run on to the horizon. The
     scorer reads the verdict from public/thesis_reviews.json and computes
     nothing about it; the review file is a second input, like the history.

  5. NO AGGREGATE STATISTICS UNTIL THERE IS A SAMPLE. Below MIN_CLOSED_FOR_STATS
     closed calls the summary block refuses to compute a hit rate and says why.
     Three calls is not a track record, and a number invites being judged on
     noise. This mirrors the `PERFORMANCE_CLAIM` gate in build_trade_idea.py:
     the site may not claim a record it does not have.

Usage:
    python scripts/score_trade_ideas.py                     # write the file
    python scripts/score_trade_ideas.py --print             # ... and show it
    python scripts/score_trade_ideas.py --check             # exit 1 if unscoreable
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import os
import re
import sys

IDEAS_PATH = "public/trade_ideas.json"
HISTORY_PATH = "public/indicator_history.json"
OUT_PATH = "public/trade_idea_scores.json"
REVIEWS_PATH = "public/thesis_reviews.json"

# Below this many CLOSED calls the summary reports no hit rate. Ten is not a
# statistically magic number; it is the point below which a single outcome
# swings the headline by ten percentage points, which makes the headline
# actively misleading.
MIN_CLOSED_FOR_STATS = 10

# 2026-08-18 (Joe): every call is marked as a PRICE RETURN in per cent, on both
# legs, netted, and sized to a common risk budget. Before this, each call was a
# single leg on a pre-computed ratio or spread, so a bank/index pair printed
# "-0.33%", a breakeven printed "+0.01pp", and the two sat in one column as
# though they were comparable bets. They were not comparable in unit, in
# decomposition, or in size.
#
#   pct_change   — a price/level series -> % price return.
#   bond_return  — a YIELD series (per cent) -> the % price return of a par bond
#                  of `maturity_years` at that yield: -ModDur x (y_now - y_entry).
#                  This is what turns "the breakeven widened 1bp" into a number
#                  that can sit next to an equity return.
#   level_change — retained for INVALIDATION only. It is no longer a legal leg
#                  measure: a raw spread move is not a return and cannot be
#                  netted, sized or benchmarked. A note that still uses it is
#                  reported unscoreable WITH the reason rather than quietly
#                  printed in pp.
MEASURES = {"pct_change", "bond_return"}
LEGACY_MEASURES = {"level_change"}
SIDES = {"long": 1.0, "short": -1.0}

# Single-name legs (2026-08-31, Joe: idea sourcing must start in the public
# domain — news, filings, single names — with our indicator set as support).
# The scorecard's series catalogue was indicator_history.json only, which
# structurally limited every publishable note to the 74 macro series: a stock
# idea found in filings could not be marked, so it could not publish. A leg may
# now name "ticker:XYZ"; closes come from the prices_eod table (the same
# split-adjusted store the scanner and backtests read), fetched here at scoring
# time and attached to the history map under that same key, so every rule
# downstream — entry from the last close before publication, invalidation,
# MFE/MAE, sizing, the S&P benchmark — applies to a stock leg unchanged.
# prices_eod is a scoring input like indicator_history.json, not a rendered
# element, so (like DERIVED above) it needs no manifest entry or health row.
TICKER_PREFIX = "ticker:"
TICKER_RE = re.compile(r"^ticker:[A-Z][A-Z0-9.\-]{0,9}$")
TICKER_PAGE_ROWS = 1000
TICKER_MAX_PAGES = 40                     # 4.60 rule 8: no unbounded paging


def is_ticker_key(key) -> bool:
    return isinstance(key, str) and key.startswith(TICKER_PREFIX)


def fetch_ticker_series(symbol: str) -> list:
    """[(date, close)] for one ticker from prices_eod, oldest first.

    Raises ScoreError (with the reason) rather than returning a partial or
    empty list silently — the caller turns that into an `unscoreable` row so
    the failure is visible in the scorecard output and the --check exit code.
    """
    base = os.environ.get("SUPABASE_URL", "").rstrip("/")
    key = os.environ.get("SUPABASE_SERVICE_ROLE_KEY", "")
    if not base or not key:
        raise ScoreError(f"no database credentials in the environment to fetch prices for {symbol}")
    import urllib.parse
    import urllib.request
    out, offset = [], 0
    for _ in range(TICKER_MAX_PAGES):
        q = urllib.parse.urlencode({
            "select": "trade_date,close", "ticker": f"eq.{symbol}",
            "order": "trade_date.asc", "limit": str(TICKER_PAGE_ROWS), "offset": str(offset)})
        req = urllib.request.Request(
            f"{base}/rest/v1/prices_eod?{q}",
            headers={"apikey": key, "Authorization": f"Bearer {key}"})
        with urllib.request.urlopen(req, timeout=60) as r:
            rows = json.loads(r.read().decode("utf-8"))
        for row in rows:
            try:
                out.append((str(row["trade_date"])[:10], float(row["close"])))
            except (TypeError, ValueError, KeyError):
                continue
        if len(rows) < TICKER_PAGE_ROWS:
            break
        offset += TICKER_PAGE_ROWS
    else:
        raise ScoreError(f"prices for {symbol} exceeded {TICKER_MAX_PAGES * TICKER_PAGE_ROWS} rows — refusing to page forever")
    if not out:
        raise ScoreError(f"prices_eod has no rows for ticker {symbol!r}")
    out.sort(key=lambda x: x[0])
    return out


def attach_ticker_series(hist: dict, ideas: list, fetch=fetch_ticker_series) -> dict:
    """Fetch every ticker: key named by any scorecard and add it to hist.

    A fetch failure attaches nothing for that key — the note that named it is
    then reported `unscoreable` with the stored reason instead of the generic
    missing-series message, and every other note still scores (rule 2: no note
    is silently dropped, and one bad ticker must not sink the whole run).
    """
    wanted = set()
    for idea in ideas:
        sc = idea.get("scorecard") if isinstance(idea, dict) else None
        if not isinstance(sc, dict):
            continue
        for leg in sc.get("legs") or []:
            if isinstance(leg, dict) and is_ticker_key(leg.get("series")):
                wanted.add(leg["series"])
        inv = sc.get("invalidation")
        if isinstance(inv, dict) and is_ticker_key(inv.get("series")):
            wanted.add(inv["series"])
    hist.setdefault("__ticker_errors__", {})
    for tkey in sorted(wanted):
        if tkey in hist:
            continue
        if not TICKER_RE.match(tkey):
            hist["__ticker_errors__"][tkey] = f"{tkey!r} is not a valid ticker key (expected ticker:SYMBOL)"
            continue
        try:
            hist[tkey] = fetch(tkey[len(TICKER_PREFIX):])
        except Exception as e:  # noqa: BLE001 — the reason is the product here
            hist["__ticker_errors__"][tkey] = str(e)
    return hist

# Every call is sized so that its unlevered spread would have run at this
# annualised volatility over the year before entry. Without this a duration-
# matched TIPS/UST pair (~1.5% vol) and a bank/Nasdaq pair (~12% vol) print
# side by side as if they were the same bet, and the record is dominated by
# whichever asset class happens to be noisiest.
TARGET_VOL_PCT = 10.0
VOL_LOOKBACK_DAYS = 365
VOL_MIN_OBS = 120
SIZE_MIN, SIZE_MAX = 0.25, 5.0

# ONE benchmark, the S&P 500, on every row — Joe, 2026-08-25: "yes lets put it
# all vs. S&P. How does anyone have a clue what we're measuring against?!"
# The previous scheme picked a per-asset-class alternative (10-year Treasuries
# for rates calls, nothing for FX, each with a defensible rationale) and the
# result was a column no reader could interpret without reading the rationale.
# A benchmark's first job is to be the SAME yardstick everywhere; the honest
# footnote is that a market-neutral spread "trailing the S&P" is not a failure
# — that caveat lives in the method text, once, instead of a different
# benchmark per row. Per-note scorecard.benchmark overrides are ignored for
# the same reason: one page, one yardstick.
BENCHMARK = {"series": "spx_index", "measure": "pct_change", "label": "S&P 500"}
# A long weekend is three days plus a holiday; anything staler is not a comparison.
BENCHMARK_MAX_LAG_DAYS = 4

# Series the scorer builds from stored ones. These are NOT written to
# indicator_history.json and never render on the site, so they need no manifest
# element or health row — they exist only so a leg can name the thing the note
# actually named. bkx_spx is the bank complex DIVIDED BY the S&P, so
# multiplying it back by the S&P recovers the bank index level itself.
DERIVED = {
    "kbw_index": {"op": "mul", "of": ("bkx_spx", "spx_index"),
                  "label": "KBW-style US bank complex"},
}


def build_derived(hist: dict) -> dict:
    """Add DERIVED series to hist, on the dates where every input traded."""
    for name, spec in DERIVED.items():
        a_key, b_key = spec["of"]
        if a_key not in hist or b_key not in hist:
            continue
        bmap = dict(hist[b_key])
        pts = [(d, v * bmap[d]) for d, v in hist[a_key]
               if d in bmap and isinstance(v, (int, float)) and isinstance(bmap[d], (int, float))]
        if pts:
            hist[name] = pts
    return hist


def modified_duration(yield_pct: float, maturity_years: float) -> float:
    """Modified duration of a PAR bond at this yield, semiannual coupons.

    Closed form: (1/y) * (1 - (1 + y/2)^(-2T)). At 4.72% and 10 years this is
    7.899; at a 2.44% real yield it is 8.826 — which is exactly why a TIPS/UST
    pair is not duration-neutral at equal notional and why the two legs are
    priced with their OWN yields rather than one shared constant. Cross-checked
    against Macaulay-then-divide-by-(1+y/2): 8.0851 -> 7.8987, 8.9337 -> 8.8260.

    Convexity is ignored. Over the moves these notes are graded on (tens of
    basis points) the second-order term is under a basis point of return; it is
    stated here rather than silently assumed.
    """
    y = float(yield_pct) / 100.0
    if y <= 0 or maturity_years <= 0:
        return float(maturity_years)          # degenerate: duration -> maturity
    return (1.0 / y) * (1.0 - (1.0 + y / 2.0) ** (-2.0 * maturity_years))


def leg_return_pct(leg: dict, value_now: float) -> float:
    """The % PRICE return of one leg from its entry to `value_now`."""
    ev = leg["entry_value"]
    if leg["measure"] == "bond_return":
        d = modified_duration(ev, leg.get("maturity_years", 10))
        return -d * (float(value_now) - ev)        # yields are already in pp
    return 100.0 * (float(value_now) / ev - 1.0)


def _daily_returns(series: list, measure: str, maturity_years: float) -> list:
    """[(date, one-session % return)] for a series, on the leg's own measure."""
    out = []
    for i in range(1, len(series)):
        (d0, v0), (d1, v1) = series[i - 1], series[i]
        if not (isinstance(v0, (int, float)) and isinstance(v1, (int, float))):
            continue
        if measure == "bond_return":
            out.append((d1, -modified_duration(v0, maturity_years) * (v1 - v0)))
        elif v0:
            out.append((d1, 100.0 * (v1 / v0 - 1.0)))
    return out


def spread_size(legs: list, hist: dict, entry_date: str) -> dict:
    """Risk-parity multiple, computed ONCE at entry and then frozen.

    Frozen is the whole point: recomputing it later would silently restate
    every past mark every time the file is rebuilt, and a track record that
    changes retroactively is not a track record.
    """
    start = (dt.date.fromisoformat(entry_date) - dt.timedelta(days=VOL_LOOKBACK_DAYS)).isoformat()
    per_leg = {}
    for leg in legs:
        w = window(hist[leg["series"]], start, entry_date)
        per_leg[id(leg)] = dict(_daily_returns(w, leg["measure"], leg.get("maturity_years", 10)))
    dates = None
    for m in per_leg.values():
        dates = set(m) if dates is None else (dates & set(m))
    rets = []
    for d in sorted(dates or []):
        rets.append(sum(SIDES[l["side"]] * l["weight"] * per_leg[id(l)][d] for l in legs))
    if len(rets) < VOL_MIN_OBS:
        return {"method": "none", "multiple": 1.0, "spread_vol_pct": None,
                "target_vol_pct": TARGET_VOL_PCT, "observations": len(rets),
                "reason": f"only {len(rets)} common sessions in the year before entry "
                          f"(need {VOL_MIN_OBS}) — sized at 1x rather than off a vol we cannot measure"}
    mean = sum(rets) / len(rets)
    var = sum((r - mean) ** 2 for r in rets) / (len(rets) - 1)
    ann = (var ** 0.5) * (252 ** 0.5)
    if ann <= 0:
        return {"method": "none", "multiple": 1.0, "spread_vol_pct": 0.0,
                "target_vol_pct": TARGET_VOL_PCT, "observations": len(rets),
                "reason": "the spread did not move in the year before entry"}
    raw = TARGET_VOL_PCT / ann
    mult = max(SIZE_MIN, min(SIZE_MAX, raw))
    out = {"method": "risk_parity", "multiple": round(mult, 3),
           "spread_vol_pct": round(ann, 3), "target_vol_pct": TARGET_VOL_PCT,
           "observations": len(rets),
           "basis": f"trailing {VOL_LOOKBACK_DAYS}d daily vol of the unlevered spread "
                    f"to {entry_date}, annualised x sqrt(252), frozen at entry"}
    if abs(raw - mult) > 1e-9:
        out["clamped_from"] = round(raw, 3)
        out["clamp_reason"] = (f"uncapped size {raw:.2f}x fell outside the {SIZE_MIN}-{SIZE_MAX}x band; "
                               f"a 30x notional on a 0.3%-vol spread is a modelling artefact, not a position")
    return out
OPS = {">=": lambda a, b: a >= b, "<=": lambda a, b: a <= b,
       ">": lambda a, b: a > b, "<": lambda a, b: a < b}
BASES = {"close", "weekly_close"}


class ScoreError(Exception):
    pass


# ---------------------------------------------------------------- data access

def load_review_closes(path: str = REVIEWS_PATH) -> dict:
    """{note id: review_date} for every note the weekly review has marked
    BROKEN — the earliest such date wins. Missing file = no closes."""
    try:
        with open(path, encoding="utf-8") as f:
            doc = json.load(f)
    except (OSError, ValueError):
        return {}
    out = {}
    blocks = list(doc.get("history") or []) + ([doc["latest"]] if isinstance(doc.get("latest"), dict) else [])
    for blk in blocks:
        rd = str(blk.get("review_date") or "")[:10]
        if not re.match(r"^\d{4}-\d{2}-\d{2}$", rd):
            continue
        # 2026-12-01: the Monday review is written before the open from
        # Friday's marks ("marks to" the Friday) and its verdict says the call
        # closes at Friday's close. "Last close on or before the review date"
        # picked Monday's close once Monday's marks landed, so the Scorecard
        # showed XLE closed Nov 30 at -4.6% while the review and its email said
        # Nov 27 at -5.5%. The close is the review's own marks date.
        mt = str(blk.get("marked_to") or "")[:10]
        if re.match(r"^\d{4}-\d{2}-\d{2}$", mt) and mt < rd:
            rd = mt
        for c in blk.get("calls") or []:
            if str(c.get("verdict", "")).lower() == "broken" and c.get("id"):
                out[c["id"]] = min(out.get(c["id"], rd), rd)
    return out


def load_history(path: str = HISTORY_PATH) -> dict:
    with open(path, encoding="utf-8") as f:
        raw = json.load(f)
    out = {}
    for key, node in raw.items():
        pts = node.get("points") if isinstance(node, dict) else node
        if not isinstance(pts, list):
            continue
        series = []
        for p in pts:
            try:
                series.append((str(p[0])[:10], float(p[1])))
            except (TypeError, ValueError, IndexError):
                continue
        if series:
            series.sort(key=lambda x: x[0])
            out[key] = series
    # Derived series are attached HERE, not at the call site: the test suite
    # called load_history() directly, missed build_derived(), and reported a
    # live note as unscoreable for a series the production path had. One
    # loader, one shape.
    return build_derived(out)


# A close dated D is not knowable until D's session settles. 21:00 UTC is
# 5:00 PM ET (EDT) — after the 16:15 ET index-vol settle and the 17:05 ET
# futures/FX settle. Under EST it is 4:00 PM ET, which is still at or after the
# equity close, and the half-hour of EST slack only ever makes entry EARLIER
# (i.e. the previous close), never later. Erring conservative is the point.
CLOSE_AVAILABLE_UTC_HOUR = 21


def _published_ts(idea: dict) -> str:
    """The moment the note went out, as a sortable UTC string. `published_at`
    is stamped by build_trade_idea.normalise() at publish time and is never
    edited afterwards, which is what makes the entry lookup non-negotiable."""
    pa = str(idea.get("published_at") or "").strip()
    if re.match(r"^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z?$", pa):
        return pa[:19]
    # No stamp (hand-authored or pre-2026-08 note): assume the very start of
    # the publication day, so the note enters at the prior session's close.
    return f"{str(idea.get('date', ''))[:10]}T00:00:00"


def last_close_before(series: list[tuple[str, float]], published_ts: str):
    """Rule 1. The most recent close that had SETTLED when the note published.
    Walks backwards, so it can never pick up a price the author had not seen."""
    for d, v in reversed(series):
        if f"{d}T{CLOSE_AVAILABLE_UTC_HOUR:02d}:00:00" <= published_ts:
            return d, v
    return None, None


def first_on_or_after(series: list[tuple[str, float]], iso: str):
    """The first observation on or after a date. Still used for marking a
    benchmark on a given day; NOT used to choose an entry."""
    for d, v in series:
        if d >= iso:
            return d, v
    return None, None


def window(series: list[tuple[str, float]], start: str, end: str | None):
    return [(d, v) for d, v in series if d >= start and (end is None or d <= end)]


def is_week_end(iso: str, all_dates: list[str]) -> bool:
    """Last observation of its ISO week — what "a weekly close" means on a
    series that does not always have a Friday."""
    y, w, _ = dt.date.fromisoformat(iso).isocalendar()
    nxt = [d for d in all_dates if d > iso]
    if not nxt:
        return True
    ny, nw, _ = dt.date.fromisoformat(nxt[0]).isocalendar()
    return (y, w) != (ny, nw)


def add_months(d: dt.date, months: int) -> dt.date:
    y, m = divmod(d.month - 1 + months, 12)
    y, m = d.year + y, m + 1
    day = min(d.day, [31, 29 if y % 4 == 0 and (y % 100 or y % 400 == 0) else 28,
                      31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1])
    return dt.date(y, m, day)


# ------------------------------------------------------------------- scoring

def score_one(idea: dict, hist: dict, today: str, review_closes: dict | None = None) -> dict:
    date = str(idea.get("date", ""))
    pub_ts = _published_ts(idea)
    base = {
        "id": idea.get("id"),
        "date": date,
        # The moment the note actually went out. The page prints THIS as the
        # published date, with its time, so the entry close always reads as the
        # last close before it. The 2026-08-24 note was committed on Aug 26 and
        # marked from the Aug 25 close; shown as "Published Aug 24" that read as
        # marking a day after publication (2026-11-02 check).
        "published_at": pub_ts,
        "kind": idea.get("kind"),
        "title": idea.get("title"),
        "instrument": idea.get("instrument"),
        "position_type": idea.get("position_type"),
    }
    sc = idea.get("scorecard")
    if not isinstance(sc, dict) or not sc.get("legs"):
        return {**base, "status": "unscoreable",
                "reason": "no scorecard block — the note did not state a markable position"}

    # A sub-quarter trade states horizon_weeks (2026-10-07); everything else
    # states whole months.
    horizon_weeks = sc.get("horizon_weeks")
    if horizon_weeks not in (None, ""):
        try:
            horizon_weeks = int(horizon_weeks)
        except (TypeError, ValueError):
            return {**base, "status": "unscoreable", "reason": "scorecard.horizon_weeks is not a whole number"}
        horizon_months = round(horizon_weeks * 7 / 30.44, 2)
        horizon_label = f"{horizon_weeks} week{'s' if horizon_weeks != 1 else ''}"
    else:
        horizon_weeks = None
        try:
            horizon_months = int(sc.get("horizon_months"))
        except (TypeError, ValueError):
            return {**base, "status": "unscoreable", "reason": "scorecard.horizon_months missing or not a number"}
        horizon_label = f"{horizon_months} month{'s' if horizon_months != 1 else ''}"

    legs_out, entry_dates = [], []
    for i, leg in enumerate(sc["legs"]):
        key, side = leg.get("series"), leg.get("side")
        measure = leg.get("measure", "pct_change")
        weight = float(leg.get("weight", 1.0))
        if key not in hist:
            if is_ticker_key(key):
                why = (hist.get("__ticker_errors__") or {}).get(key) or "its prices could not be fetched"
                return {**base, "status": "unscoreable", "reason": f"legs[{i}] names {key!r} — {why}"}
            return {**base, "status": "unscoreable",
                    "reason": f"legs[{i}] names series {key!r}, which is not in indicator_history.json"}
        if side not in SIDES:
            return {**base, "status": "unscoreable", "reason": f"legs[{i}].side must be long or short, got {side!r}"}
        if measure in LEGACY_MEASURES:
            return {**base, "status": "unscoreable",
                    "reason": f"legs[{i}].measure is {measure!r}. A raw level change is not a return: it "
                              f"cannot be netted against another leg, sized to a risk budget or compared "
                              f"to a benchmark. Restate the leg as pct_change, or as bond_return on the "
                              f"underlying yield series with a maturity_years."}
        if measure not in MEASURES:
            return {**base, "status": "unscoreable", "reason": f"legs[{i}].measure must be one of {sorted(MEASURES)}"}
        ed, ev = last_close_before(hist[key], pub_ts)
        if ed is None:
            # NOT a defect. A note published on Sunday, or before tonight's
            # close has printed, simply has no entry price yet — the position
            # exists and is waiting for the tape. Conflating this with a broken
            # scorecard was the first bug in this script: three healthy notes
            # reported as `unscoreable` and the pipeline looked broken on the
            # day it shipped. `unscoreable` means something is wrong; this means
            # nothing has happened yet.
            first = hist[key][0][0] if hist[key] else "never"
            # Say WHY and WHEN. Joe, at 5:15 PM on the day a note published:
            # "It says no close on or after 8/17... Its 515pm on 8/17...." The
            # old wording was true and useless — it read as a bug when the
            # honest fact is that the session HAS closed and the data pipeline
            # simply has not pulled it yet. A staleness message that does not
            # name the schedule makes the reader debug the site.
            return {**base, "status": "pending_entry",
                    "reason": (f"No entry price: {key} has no settled close before this note published "
                               f"({pub_ts}Z); the series only begins at {first}. Nothing can be marked "
                               "from a price that did not exist yet."),
                    "waiting_on": {"series": key, "series_first": first, "published_at": pub_ts}}
        rec = {"series": key, "side": side, "measure": measure, "weight": weight,
               "entry_date": ed, "entry_value": ev,
               "label": leg.get("label") or key,
               # Short form for the scorecard table, authored in the note so the
               # page never has to shorten a name itself.
               "short_label": leg.get("short_label") or leg.get("label") or key}
        if measure == "bond_return":
            try:
                rec["maturity_years"] = float(leg.get("maturity_years"))
            except (TypeError, ValueError):
                return {**base, "status": "unscoreable",
                        "reason": f"legs[{i}].measure is bond_return but maturity_years is missing or not a "
                                  f"number — duration cannot be inferred from a yield alone"}
        legs_out.append(rec)
        entry_dates.append(ed)

    # Rule 1 — one entry date for the whole position: the latest first-available
    # across legs, so no leg is marked from before the position existed.
    # One entry date for the whole position: the latest first-available across
    # legs, so no leg is marked from before the position existed. Each leg is
    # then re-resolved to the last close at or before that date.
    entry_date = max(entry_dates)
    for leg in legs_out:
        for d, v in reversed(hist[leg["series"]]):
            if d <= entry_date:
                leg["entry_date"], leg["entry_value"] = d, v
                break

    if horizon_weeks:
        target_date = (dt.date.fromisoformat(entry_date) + dt.timedelta(days=7 * horizon_weeks)).isoformat()
    else:
        target_date = add_months(dt.date.fromisoformat(entry_date), horizon_months).isoformat()

    # Event notes (2026-10-21, Decision 4) are marked on a different rule:
    # the spread's intrinsic value against the premium paid, from the
    # underlying's close, resolved at expiry. Weight and contribution are
    # added by main() for every row.
    if isinstance(sc.get("event"), dict):
        return score_event(idea, base, sc, hist, legs_out, entry_date, today, review_closes)

    # Option-vehicle notes (2026-10-29, bug #1277): a directional note whose
    # vehicle is a listed put or call is marked on the OPTION, not on the
    # underlying it was written against. See score_option.
    if isinstance(sc.get("option"), dict):
        return score_option(idea, base, sc, hist, legs_out, entry_date, horizon_weeks, horizon_months,
                            horizon_label, target_date, today, review_closes)

    # Risk-parity size, from the year BEFORE entry, frozen here for good.
    #
    # 2026-08-18, second pass (Joe: "This is SO FUCKING WILDLY CONFUSING"):
    # the size no longer scales the headline. The number on the row is the
    # POSITION RETURN — what you bought, minus what you sold — because that is
    # the number a reader can check with their own arithmetic:
    #     buy -0.85%  -  sell -0.32%  =  position -0.53%
    # If the headline is silently multiplied by 0.43, that subtraction stops
    # working and every figure on the page becomes something you have to take
    # on trust. The risk-sized figure is still computed and still carried, on
    # its own labelled line, and it is what the eventual track record will be
    # weighted by — but it is a second number, not the first one.
    sizing = spread_size(legs_out, hist, entry_date)
    mult = float(sizing.get("multiple", 1.0))

    # The mark on a given date: each leg's own % price return, signed by its
    # side, weighted, summed, then scaled by the position size. Legs are only
    # marked on dates where EVERY leg traded, so a stale leg cannot manufacture
    # a move. Per-leg returns are carried through so the page can show what the
    # thing we said to BUY did, what the thing we said to SELL did, and the net
    # — rather than one opaque number off a pre-computed ratio (Joe 2026-08-18).
    common = None
    for leg in legs_out:
        ds = {d for d, _ in window(hist[leg["series"]], entry_date, None)}
        common = ds if common is None else (common & ds)
    vmaps = {id(leg): dict(hist[leg["series"]]) for leg in legs_out}
    marks, leg_paths = [], {id(leg): {} for leg in legs_out}
    for d in sorted(common or []):
        total = 0.0
        for leg in legs_out:
            r = leg_return_pct(leg, vmaps[id(leg)][d])
            leg_paths[id(leg)][d] = r
            total += SIDES[leg["side"]] * leg["weight"] * r
        marks.append((d, round(total, 4)))       # position return, unsized
    if not marks:
        return {**base, "status": "unscoreable", "reason": "no session where every leg has an observation"}

    # Rule 3 — the invalidation level, checked from entry forward.
    inv, inv_hit = sc.get("invalidation"), None
    if isinstance(inv, dict) and inv.get("series"):
        key, op, level = inv["series"], inv.get("op"), inv.get("level")
        basis = inv.get("basis", "close")
        if key not in hist:
            if is_ticker_key(key):
                why = (hist.get("__ticker_errors__") or {}).get(key) or "its prices could not be fetched"
                return {**base, "status": "unscoreable", "reason": f"invalidation names {key!r} — {why}"}
            return {**base, "status": "unscoreable",
                    "reason": f"invalidation names series {key!r}, which is not in indicator_history.json"}
        if op not in OPS or basis not in BASES:
            return {**base, "status": "unscoreable",
                    "reason": f"invalidation op/basis invalid: {op!r}/{basis!r}"}
        all_dates = [d for d, _ in hist[key]]
        for d, v in window(hist[key], entry_date, None):
            if d == entry_date:
                continue           # the setup cannot be invalid on the day it is taken
            if basis == "weekly_close" and not is_week_end(d, all_dates):
                continue
            if OPS[op](v, float(level)):
                inv_hit = {"date": d, "series": key, "value": v,
                           "rule": f"{key} {op} {level} ({basis.replace('_', ' ')})"}
                break

    # Close date: the earliest of the invalidation, a broken-thesis review and
    # the horizon; else open. Rule 5a: a review dated D closes the call at the
    # last mark on or before D (the review runs Monday pre-open on Friday's
    # closes), and only if that is after entry — a verdict cannot pre-date
    # the position.
    close_date, status = None, "open"
    thesis_close = None
    rd = (review_closes or {}).get(idea.get("id"))
    if rd:
        prior = [d for d, _ in marks if d <= rd]
        if prior and prior[-1] >= entry_date:
            thesis_close = prior[-1]
    if inv_hit and (thesis_close is None or inv_hit["date"] <= thesis_close):
        close_date, status = inv_hit["date"], "closed_invalidated"
    elif thesis_close is not None:
        close_date, status = thesis_close, "closed_thesis"
    elif today >= target_date:
        close_date, status = target_date, "closed_horizon"

    scored = [(d, m) for d, m in marks if close_date is None or d <= close_date]
    last_date, last_mark = scored[-1]
    mfe = max(scored, key=lambda x: x[1])
    mae = min(scored, key=lambda x: x[1])

    # Every call is now a per-cent price return, on every leg, in every asset
    # class. One unit, so the column can be read down (Joe 2026-08-18).
    unit = "%"

    # Per-leg report: the asset's OWN return since entry. Nothing else.
    # There used to be a second "contribution" column carrying side x weight x
    # size, which meant the short leg's number flipped sign and the whole row
    # was scaled — two transformations, unexplained, next to the raw figure.
    # It is gone. Sign and size are handled by the one subtraction below.
    legs_report = []
    for leg in legs_out:
        r = leg_paths[id(leg)].get(last_date)
        legs_report.append({**{k: v for k, v in leg.items()},
                            "return_pct": None if r is None else round(r, 4)})
    buy = [l for l in legs_report if l["side"] == "long"]
    sell = [l for l in legs_report if l["side"] == "short"]

    out = {
        **base,
        "status": status,
        "entry_date": entry_date,
        "target_date": target_date,
        "horizon_months": horizon_months,
        "horizon_weeks": horizon_weeks,
        "horizon_label": horizon_label,
        "unit": unit,
        "legs": legs_report,
        "buy_pct": round(sum(l["return_pct"] for l in buy) / len(buy), 4) if buy and all(l["return_pct"] is not None for l in buy) else None,
        "sell_pct": round(sum(l["return_pct"] for l in sell) / len(sell), 4) if sell and all(l["return_pct"] is not None for l in sell) else None,
        # The same number as `mark`, named for what it is so the page can say
        # "position return" out loud: buy minus sell.
        # The trade in one line — "Long KBW / Short NASDAQ" (Joe 2026-08-18).
        # The scorecard row used to carry the note's HEADLINE, which is written
        # to make somebody read the note, not to say what the position is.
        "trade_label": " / ".join(
            [f"Long {l['short_label']}" for l in legs_out if l["side"] == "long"]
            + [f"Short {l['short_label']}" for l in legs_out if l["side"] == "short"]),
        "position_pct": last_mark,
        "risk_sized_pct": round(last_mark * mult, 4),
        "sizing": sizing,
        # 2026-10-29: this used to print the EUR/USD sentence on EVERY one-leg
        # row (an S&P short "because buying EUR/USD already sells dollars").
        # The note's own funding_inside_instrument sentence, or nothing.
        "single_leg_note": ((str(sc.get("funding_inside_instrument") or "").strip() or None)
                            if len(legs_out) == 1 else None),
        "benchmark": None,
        "mark": last_mark,
        "mark_date": last_date,
        "sessions_held": len(scored),
        "max_favourable": {"value": mfe[1], "date": mfe[0]},
        "max_adverse": {"value": mae[1], "date": mae[0]},
        "invalidation": inv_hit or (
            {"rule": f"{inv['series']} {inv.get('op')} {inv.get('level')} "
                     f"({str(inv.get('basis', 'close')).replace('_', ' ')})", "date": None}
            if isinstance(inv, dict) and inv.get("series") else None),
        "result": last_mark if status != "open" else None,
        "thesis_review_close": ({"review_date": rd, "closed_on": close_date} if status == "closed_thesis" else None),
        # 2026-10-09 — what the portfolio view needs. `close_date` is the last
        # mark of a closed call (the day it actually came off, not the day it
        # was planned to); `close_reason` is the reader's wording for why; and
        # `path` is the daily position return the portfolio is built from
        # (main() drops it from the published file).
        "close_date": last_date if status != "open" else None,
        "close_reason": CLOSE_REASONS.get(status),
        "days_held": (dt.date.fromisoformat(last_date) - dt.date.fromisoformat(entry_date)).days,
        "path": [[d, m] for d, m in scored],
    }

    # Benchmark — the passive alternative in this call's own asset class, over
    # exactly the same window and on the same price-return convention. A note
    # may name its own; otherwise the class default applies, so no call goes
    # ungraded because nobody remembered to fill the field in.
    #
    # It is CONTEXT, not alpha. Every one of these calls is a spread that is
    # close to market-neutral by construction, so "did it beat the S&P" is a
    # different question from "did it make money", and the page says so.
    bm = BENCHMARK  # one yardstick for every row (Joe 2026-08-25); note-level
    # benchmark overrides and per-class alternatives are retired
    if isinstance(bm, dict) and bm.get("series") in hist:
        bseries = hist[bm["series"]]
        _, bv = first_on_or_after(bseries, entry_date)
        # The call and the S&P do not always have the same last print: a
        # commodity or currency leg can be marked for a session the index has
        # not closed yet. The old code asked for the S&P on or AFTER the
        # call's last mark, found nothing, and left the column blank (Joe,
        # 2026-10-08: "how come my long Natgas trade shows - in the vs.
        # S&P500 column?"). Use the index's last close on or BEFORE the mark
        # date and record which day that was (`as_of`); the two line up again
        # on the next run. If the index is more than BENCHMARK_MAX_LAG_DAYS
        # behind the mark, the comparison is not "the same days" in any honest
        # sense and the column stays blank rather than show a stale yardstick.
        b_obs = [(d, v) for d, v in bseries if entry_date <= d <= last_date]
        common = None
        if b_obs:
            b_date, b_val = b_obs[-1]
            lag = (dt.date.fromisoformat(last_date) - dt.date.fromisoformat(b_date)).days
            if lag <= BENCHMARK_MAX_LAG_DAYS:
                common = (b_date, last_mark, b_val)
        if bv and common:
            c_date, c_mark, bnow = common
            if bm.get("measure") == "bond_return":
                b_move = -modified_duration(bv, bm.get("maturity_years", 10)) * (bnow - bv)
            else:
                b_move = 100.0 * (bnow / bv - 1.0)
            out["benchmark"] = {
                "series": bm["series"],
                "label": bm.get("label") or bm["series"],
                "measure": bm.get("measure", "pct_change"),
                "entry_value": bv,
                "as_of": c_date,
                "move": round(b_move, 4),
                "difference": round(c_mark - b_move, 4),
                "note": "What the obvious alternative did over exactly the same days.",
            }
    return out


def event_intrinsic(structure: str, strikes: list, width, close: float) -> float:
    """Intrinsic value of the structure at `close`, per share.

    call_spread: clamp(close - long strike, 0, width); put_spread the mirror;
    a single call or put is uncapped. Shared with build_trade_idea's
    event_payoff so the contract and the scorer cannot disagree."""
    k_long = float(strikes[0])
    if structure == "call_spread":
        return max(0.0, min(float(width), close - k_long))
    if structure == "put_spread":
        return max(0.0, min(float(width), k_long - close))
    if structure == "call":
        return max(0.0, close - k_long)
    if structure == "put":
        return max(0.0, k_long - close)
    raise ScoreError(f"unknown event structure {structure!r}")


def score_event(idea: dict, base: dict, sc: dict, hist: dict, legs_out: list, entry_date: str,
                today: str, review_closes: dict | None) -> dict:
    """Decision 4 (2026-10-21). The scorer needs no options data: at expiry it
    reads the underlying's closing price and computes the spread's payoff
    from the strikes. Return = intrinsic / premium - 1, so the result runs
    from -100% to the payoff ratio. Before expiry the position is "open —
    resolves <date>", with the underlying's distance to the long strike.
    There is no price stop: the premium is the stop. An early close happens
    only on a broken critical review condition, marked at that day's intrinsic
    value — exactly the mark path at the last close on or before the review."""
    ev = sc["event"]
    structure, strikes = str(ev.get("structure")), list(ev.get("strikes") or [])
    width, premium = ev.get("width"), float(ev.get("premium") or 0)
    if premium <= 0 or not strikes:
        return {**base, "status": "unscoreable", "reason": "event block lacks a premium or strikes — cannot be marked"}
    try:
        expiry = str(ev.get("expiry"))[:10]
        dt.date.fromisoformat(expiry)
    except (TypeError, ValueError):
        return {**base, "status": "unscoreable", "reason": "event block lacks a valid expiry"}
    leg = legs_out[0]
    series = hist[leg["series"]]
    marks, closes = [], {}
    for d, v in window(series, entry_date, None):
        if d > expiry:
            break
        r = 100.0 * (event_intrinsic(structure, strikes, width, v) / premium - 1.0)
        marks.append((d, round(r, 4)))
        closes[d] = v
    if not marks:
        return {**base, "status": "unscoreable", "reason": "no close of the underlying since entry"}

    close_date, status = None, "open"
    rd = (review_closes or {}).get(idea.get("id"))
    thesis_close = None
    if rd:
        prior = [d for d, _ in marks if d <= rd]
        if prior and prior[-1] >= entry_date:
            thesis_close = prior[-1]
    if thesis_close is not None:
        close_date, status = thesis_close, "closed_thesis"
    elif today >= expiry:
        close_date, status = expiry, "closed_horizon"
    scored = [(d, m) for d, m in marks if close_date is None or d <= close_date]
    last_date, last_mark = scored[-1]
    mfe = max(scored, key=lambda x: x[1])
    mae = min(scored, key=lambda x: x[1])
    last_close = closes[last_date]
    k_long = float(strikes[0])
    dist_pct = 100.0 * (k_long / last_close - 1.0) if last_close else None
    legs_report = [{**leg, "return_pct": round(100.0 * (last_close / leg["entry_value"] - 1.0), 4)}]
    label = f"{ev.get('underlying') or leg['short_label']} {structure.replace('_', ' ')}"
    out = {
        **base,
        "status": status,
        "entry_date": entry_date,
        "target_date": expiry,
        "horizon_months": sc.get("horizon_months"),
        "horizon_weeks": None,
        "horizon_label": f"to expiry {expiry}",
        "unit": "%",
        "legs": legs_report,
        "buy_pct": legs_report[0]["return_pct"],
        "sell_pct": None,
        "trade_label": ("Long " if structure.startswith("call") else "Long ") + label,
        "position_pct": last_mark,
        "risk_sized_pct": last_mark,
        "sizing": {"method": "event", "multiple": 1.0, "spread_vol_pct": None, "target_vol_pct": None,
                   "observations": None, "basis": "an event note is sized by premium at risk (sizing.weight), not by volatility"},
        "single_leg_note": None,
        "benchmark": None,
        "mark": last_mark,
        "mark_date": last_date,
        "sessions_held": len(scored),
        "max_favourable": {"value": mfe[1], "date": mfe[0]},
        "max_adverse": {"value": mae[1], "date": mae[0]},
        "invalidation": None,
        "result": last_mark if status != "open" else None,
        "thesis_review_close": ({"review_date": rd, "closed_on": close_date} if status == "closed_thesis" else None),
        "close_date": last_date if status != "open" else None,
        "close_reason": CLOSE_REASONS.get(status),
        "days_held": (dt.date.fromisoformat(last_date) - dt.date.fromisoformat(entry_date)).days,
        "path": [[d, m] for d, m in scored],
        "event": {
            "name": (idea.get("event") or {}).get("name"),
            "structure": structure, "underlying": ev.get("underlying"), "strikes": strikes,
            "width": width, "premium": premium, "premium_pct_of_width": ev.get("premium_pct_of_width"),
            "expiry": expiry, "resolves_by": ev.get("resolves_by"),
            "payoff_ratio": ev.get("payoff_ratio"), "breakeven_odds_pct": ev.get("breakeven_odds_pct"),
            "edge_odds_pct": ev.get("edge_odds_pct"), "implied_odds_pct": ev.get("implied_odds_pct"),
            "max_loss_pct": -100.0,
            "underlying_close": last_close, "underlying_as_of": last_date,
            "distance_to_long_strike_pct": None if dist_pct is None else round(dist_pct, 2),
            "intrinsic_per_share": round(event_intrinsic(structure, strikes, width, last_close), 4),
            "state": (f"open — resolves {ev.get('resolves_by') or expiry}" if status == "open"
                      else "settled at expiry from the underlying's close" if status == "closed_horizon"
                      else "closed early at intrinsic value on the weekly review"),
        },
    }
    # The same S&P yardstick as every other row, over the same days.
    bm = BENCHMARK
    if isinstance(bm, dict) and bm.get("series") in hist:
        bseries = hist[bm["series"]]
        _, bv = first_on_or_after(bseries, entry_date)
        b_obs = [(d, v) for d, v in bseries if entry_date <= d <= last_date]
        if bv and b_obs:
            b_date, b_val = b_obs[-1]
            lag = (dt.date.fromisoformat(last_date) - dt.date.fromisoformat(b_date)).days
            if lag <= BENCHMARK_MAX_LAG_DAYS:
                b_move = 100.0 * (b_val / bv - 1.0)
                out["benchmark"] = {"series": bm["series"], "label": bm.get("label") or bm["series"],
                                    "measure": "pct_change", "entry_value": bv, "as_of": b_date,
                                    "move": round(b_move, 4), "difference": round(last_mark - b_move, 4),
                                    "note": "What the obvious alternative did over exactly the same days."}
    return out


# ------------------------------------------------------- option vehicles
#
# 2026-10-29 (bug #1277, Joe): the Oct 22 note told the reader to buy SPY
# at-the-money puts expiring Nov 13, and the Scorecard marked the S&P 500
# index, short. The index was down 0.2%; the put was down about 11% from the
# entry close and 30-40% for anyone who bought at the open after the note
# went out. LESSONS 6.18(a): the scorecard grades the vehicle the reader is
# told to trade. An option leg was marked as its underlying, so every number
# on the row was the return of a trade nobody was told to make.
#
# The fix is a third leg type beside the price leg and the event spread: an
# `option` block {underlying, structure put|call, strike, expiry, premium,
# iv_series, rate_series}. The scorer needs no options vendor: it marks the
# option every session with Black-Scholes from the underlying's close, the
# named implied-volatility series (the VIX for SPY/SPX — a 30-day index
# volatility applied to a 3-week at-the-money put is the closest series we
# carry and is stated on the row) and the named rate series; at expiry it is
# the intrinsic value. Return = value / premium - 1, so the row runs from
# -100% (the premium, which is the most it can lose) upward. The premium is
# either the figure the note stated or, when the note stated none, the same
# model's price at the entry close — recorded on the row as `premium_basis`
# so a reader can see which. A price stop on the underlying (the note's exit
# level) still closes the call, at that day's modelled option value.
#
# What this is NOT: a quote. Listed puts carry a volatility skew the VIX does
# not, and the model is European. The row says "modelled" in so many words.
# It is a far better grade of the trade than its underlying's return, which
# is what it replaces, and it moves in the right direction by the right order
# of magnitude on every session — which is the bar the Scorecard sets.
OPTION_STRUCTURES = {"put", "call"}
OPTION_MODEL = "Black-Scholes (European), from the underlying's close, the named implied-volatility series and the named rate series; intrinsic value at expiry"
DAYS_PER_YEAR = 365.0


def _norm_cdf(x: float) -> float:
    import math
    return 0.5 * (1.0 + math.erf(x / math.sqrt(2.0)))


def black_scholes(structure: str, spot: float, strike: float, years: float, vol: float,
                  rate: float = 0.0, div_yield: float = 0.0) -> float:
    """Price of one European put or call per share. `vol`, `rate` and
    `div_yield` are decimals (0.17, not 17). At or past expiry (years <= 0)
    the intrinsic value is returned."""
    import math
    if structure not in OPTION_STRUCTURES:
        raise ScoreError(f"unknown option structure {structure!r}")
    spot, strike = float(spot), float(strike)
    if years <= 0 or vol <= 0 or spot <= 0 or strike <= 0:
        return max(0.0, strike - spot) if structure == "put" else max(0.0, spot - strike)
    sq = vol * math.sqrt(years)
    d1 = (math.log(spot / strike) + (rate - div_yield + 0.5 * vol * vol) * years) / sq
    d2 = d1 - sq
    df_k = strike * math.exp(-rate * years)
    df_s = spot * math.exp(-div_yield * years)
    if structure == "call":
        return df_s * _norm_cdf(d1) - df_k * _norm_cdf(d2)
    return df_k * _norm_cdf(-d2) - df_s * _norm_cdf(-d1)


def _last_on_or_before_value(series, iso):
    out = None
    for d, v in series or []:
        if d > iso:
            break
        out = v
    return out


def score_option(idea: dict, base: dict, sc: dict, hist: dict, legs_out: list, entry_date: str,
                 horizon_weeks, horizon_months, horizon_label: str, target_date: str,
                 today: str, review_closes: dict | None) -> dict:
    """Mark a single listed put or call from the underlying's close (see the
    block comment above). legs_out[0] is the underlying's price leg, already
    resolved to the last close before publication; it supplies the entry
    date and the spot path, and its own return is still reported so the
    reader can see what the underlying did next to what the option did."""
    op = sc["option"]
    structure = str(op.get("structure") or "")
    if structure not in OPTION_STRUCTURES:
        return {**base, "status": "unscoreable",
                "reason": f"option.structure must be put or call, got {structure!r}"}
    try:
        strike = float(op.get("strike"))
        if strike <= 0:
            raise ValueError
    except (TypeError, ValueError):
        return {**base, "status": "unscoreable", "reason": "option.strike must be a positive number"}
    try:
        expiry = str(op.get("expiry"))[:10]
        dt.date.fromisoformat(expiry)
    except (TypeError, ValueError):
        return {**base, "status": "unscoreable", "reason": "option block lacks a valid expiry"}
    if expiry <= entry_date:
        return {**base, "status": "unscoreable", "reason": f"option expiry {expiry} is not after the entry date {entry_date}"}
    iv_key = op.get("iv_series")
    if not iv_key or iv_key not in hist:
        return {**base, "status": "unscoreable",
                "reason": f"option.iv_series {iv_key!r} is not in indicator_history.json — the option cannot be valued without an implied-volatility series"}
    rate_key = op.get("rate_series")
    if rate_key and rate_key not in hist:
        return {**base, "status": "unscoreable", "reason": f"option.rate_series {rate_key!r} is not in indicator_history.json"}
    try:
        div_yield = float(op.get("dividend_yield_pct") or 0.0) / 100.0
    except (TypeError, ValueError):
        return {**base, "status": "unscoreable", "reason": "option.dividend_yield_pct must be a number"}

    leg = legs_out[0]
    series = hist[leg["series"]]

    def value_on(d: str, spot: float) -> tuple[float, float, float, float]:
        iv = _last_on_or_before_value(hist[iv_key], d)
        rate = _last_on_or_before_value(hist[rate_key], d) if rate_key else 0.0
        if iv is None:
            raise ScoreError(f"no {iv_key} reading on or before {d}")
        years = (dt.date.fromisoformat(expiry) - dt.date.fromisoformat(d)).days / DAYS_PER_YEAR
        v = black_scholes(structure, spot, strike, years, float(iv) / 100.0, float(rate or 0.0) / 100.0, div_yield)
        return v, float(iv), float(rate or 0.0), years

    # The premium: stated by the note, or modelled at the entry close.
    stated = op.get("premium")
    try:
        premium = float(stated) if stated not in (None, "") else None
        if premium is not None and premium <= 0:
            raise ValueError
    except (TypeError, ValueError):
        return {**base, "status": "unscoreable", "reason": "option.premium must be a positive number per share, or omitted to model it at the entry close"}
    try:
        v0, iv0, r0, _ = value_on(entry_date, float(leg["entry_value"]))
    except ScoreError as e:
        return {**base, "status": "unscoreable", "reason": str(e)}
    if premium is None:
        premium = v0                       # unrounded, so the entry-day mark is exactly 0
        premium_basis = (f"modelled at the entry close: {structure} struck {strike:g} on {leg['entry_value']:g}, "
                         f"{iv_key} {iv0:g}, rate {r0:g}%, {(dt.date.fromisoformat(expiry) - dt.date.fromisoformat(entry_date)).days} days to expiry")
    else:
        premium_basis = (f"stated by the note; the same model at the entry close gives {v0:.2f}")
    if premium <= 0:
        return {**base, "status": "unscoreable", "reason": "the modelled premium at entry is zero — the option cannot be marked"}

    # The horizon: the note's planned close, or the expiry, whichever is first
    # — an option cannot be held past its expiry, and the note's own hold is
    # still the reader's instruction.
    close_by = min(target_date, expiry)

    marks, closes, values, ivs = [], {}, {}, {}
    for d, spot in window(series, entry_date, None):
        if d > close_by:
            break
        try:
            v, iv, _, _ = value_on(d, spot)
        except ScoreError:
            continue
        marks.append((d, round(100.0 * (v / premium - 1.0), 4)))
        closes[d], values[d], ivs[d] = spot, v, iv
    if not marks:
        return {**base, "status": "unscoreable", "reason": "no close of the underlying since entry"}

    # Rule 3 — the note's exit level on the underlying still closes the call.
    inv, inv_hit = sc.get("invalidation"), None
    if isinstance(inv, dict) and inv.get("series"):
        key, iop, level = inv["series"], inv.get("op"), inv.get("level")
        basis = inv.get("basis", "close")
        if key not in hist:
            return {**base, "status": "unscoreable",
                    "reason": f"invalidation names series {key!r}, which is not in indicator_history.json"}
        if iop not in OPS or basis not in BASES:
            return {**base, "status": "unscoreable", "reason": f"invalidation op/basis invalid: {iop!r}/{basis!r}"}
        all_dates = [d for d, _ in hist[key]]
        for d, v in window(hist[key], entry_date, None):
            if d == entry_date:
                continue
            if basis == "weekly_close" and not is_week_end(d, all_dates):
                continue
            if OPS[iop](v, float(level)):
                inv_hit = {"date": d, "series": key, "value": v,
                           "rule": f"{key} {iop} {level} ({basis.replace('_', ' ')})"}
                break

    close_date, status = None, "open"
    thesis_close = None
    rd = (review_closes or {}).get(idea.get("id"))
    if rd:
        prior = [d for d, _ in marks if d <= rd]
        if prior and prior[-1] >= entry_date:
            thesis_close = prior[-1]
    if inv_hit and (thesis_close is None or inv_hit["date"] <= thesis_close):
        # Marked at the option's value on the first mark on or after the stop
        # printed (the stop series and the underlying share the US session).
        after = [d for d, _ in marks if d >= inv_hit["date"]]
        if after:
            close_date, status = after[0], "closed_invalidated"
    if close_date is None and thesis_close is not None:
        close_date, status = thesis_close, "closed_thesis"
    elif close_date is None and today >= close_by:
        close_date, status = close_by, "closed_horizon"
    scored = [(d, m) for d, m in marks if close_date is None or d <= close_date]
    last_date, last_mark = scored[-1]
    mfe = max(scored, key=lambda x: x[1])
    mae = min(scored, key=lambda x: x[1])
    last_close, last_value, last_iv = closes[last_date], values[last_date], ivs[last_date]
    days_left = (dt.date.fromisoformat(expiry) - dt.date.fromisoformat(last_date)).days
    intrinsic = black_scholes(structure, last_close, strike, 0.0, 0.0)
    und = str(op.get("underlying") or leg["short_label"])
    exp_short = dt.date.fromisoformat(expiry).strftime("%b %-d")
    label = f"{und} {strike:g} {structure}, {exp_short}"
    legs_report = [{**leg, "return_pct": round(100.0 * (last_close / leg["entry_value"] - 1.0), 4)}]
    if status == "open":
        state = f"open — {days_left} days to expiry"
    elif status == "closed_horizon" and last_date >= expiry:
        state = "settled at expiry at intrinsic value from the underlying's close"
    elif status == "closed_horizon":
        state = "closed on the planned close date at the modelled value"
    elif status == "closed_invalidated":
        state = "closed at the modelled value on the day the exit level printed"
    else:
        state = "closed early at the modelled value on the weekly review"
    out = {
        **base,
        "status": status,
        "entry_date": entry_date,
        "target_date": close_by,
        "horizon_months": horizon_months,
        "horizon_weeks": horizon_weeks,
        "horizon_label": horizon_label if close_by == target_date else f"to expiry {expiry}",
        "unit": "%",
        "legs": legs_report,
        "buy_pct": legs_report[0]["return_pct"],
        "sell_pct": None,
        "trade_label": f"Long {label}",
        "position_pct": last_mark,
        "risk_sized_pct": last_mark,
        "sizing": {"method": "option", "multiple": 1.0, "spread_vol_pct": None, "target_vol_pct": None,
                   "observations": None, "basis": "an option idea is sized by premium at risk (sizing.weight), not by volatility"},
        "single_leg_note": None,
        "benchmark": None,
        "mark": last_mark,
        "mark_date": last_date,
        "sessions_held": len(scored),
        "max_favourable": {"value": mfe[1], "date": mfe[0]},
        "max_adverse": {"value": mae[1], "date": mae[0]},
        "invalidation": inv_hit or (
            {"rule": f"{inv['series']} {inv.get('op')} {inv.get('level')} "
                     f"({str(inv.get('basis', 'close')).replace('_', ' ')})", "date": None}
            if isinstance(inv, dict) and inv.get("series") else None),
        "result": last_mark if status != "open" else None,
        "thesis_review_close": ({"review_date": rd, "closed_on": close_date} if status == "closed_thesis" else None),
        "close_date": last_date if status != "open" else None,
        "close_reason": CLOSE_REASONS.get(status),
        "days_held": (dt.date.fromisoformat(last_date) - dt.date.fromisoformat(entry_date)).days,
        "path": [[d, m] for d, m in scored],
        "option": {
            "structure": structure, "underlying": und, "strike": strike, "expiry": expiry,
            "premium": round(premium, 4), "premium_basis": premium_basis,
            "model": OPTION_MODEL, "iv_series": iv_key, "rate_series": rate_key,
            "dividend_yield_pct": round(div_yield * 100.0, 4),
            "underlying_entry": leg["entry_value"], "iv_at_entry_pct": iv0,
            "underlying_close": round(last_close, 4), "underlying_as_of": last_date,
            "iv_pct": last_iv, "value_per_share": round(last_value, 4),
            "intrinsic_per_share": round(intrinsic, 4),
            "days_to_expiry": days_left,
            "max_loss_pct": -100.0,
            "state": state,
        },
    }
    bm = BENCHMARK
    if isinstance(bm, dict) and bm.get("series") in hist:
        bseries = hist[bm["series"]]
        _, bv = first_on_or_after(bseries, entry_date)
        b_obs = [(d, v) for d, v in bseries if entry_date <= d <= last_date]
        if bv and b_obs:
            b_date, b_val = b_obs[-1]
            lag = (dt.date.fromisoformat(last_date) - dt.date.fromisoformat(b_date)).days
            if lag <= BENCHMARK_MAX_LAG_DAYS:
                b_move = 100.0 * (b_val / bv - 1.0)
                out["benchmark"] = {"series": bm["series"], "label": bm.get("label") or bm["series"],
                                    "measure": "pct_change", "entry_value": bv, "as_of": b_date,
                                    "move": round(b_move, 4), "difference": round(last_mark - b_move, 4),
                                    "note": "What the obvious alternative did over exactly the same days."}
    return out


CLOSE_REASONS = {
    "closed_horizon": "Planned close date reached",
    "closed_invalidated": "Exit level reached",
    "closed_thesis": "Weekly review",
}

# Decision 5 (2026-10-21): the book is a notional 100; every call's weight
# comes from its note's sizing.weight, written at publication. Notes older
# than the weight field were backfilled to the standard 10 by the migration
# (see scripts/migrations/backfill_trade_idea_weights.py); a note still without
# one is counted at 10 and says so.
STANDARD_WEIGHT = 10.0
BOOK_BASE = 100.0


def note_weight(idea: dict) -> tuple[float, bool]:
    """(weight out of 100, stated?) for a note."""
    sz = idea.get("sizing") if isinstance(idea, dict) else None
    if isinstance(sz, dict):
        try:
            w = float(sz.get("weight"))
            if w > 0:
                # A weight the migration assigned (backfilled_on set) was not
                # stated by the note; the Scorecard marks it as such.
                return w, not bool(sz.get("backfilled_on"))
        except (TypeError, ValueError):
            pass
    return STANDARD_WEIGHT, False


def score_row(idea: dict, hist: dict, today: str, review_closes: dict | None = None) -> dict:
    """score_one plus the Decision-5 fields every row carries: the weight the
    note stated (out of 100), whether it was stated or backfilled, and the
    call's contribution to the book = mark x weight / 100, in points."""
    r = score_one(idea, hist, today, review_closes)
    w, stated = note_weight(idea)
    r["weight"] = w
    r["weight_stated"] = stated
    bf = ((idea.get("sizing") or {}) if isinstance(idea.get("sizing"), dict) else {}).get("backfilled_on")
    r["weight_note"] = (None if stated else
                        f"weight assigned on {bf}, when the book gained its capital base; the note did not state one"
                        if bf else f"no weight stated; counted at the standard {STANDARD_WEIGHT:g} of 100")
    mark = r.get("mark")
    r["contribution_pct"] = round(w / BOOK_BASE * mark, 4) if isinstance(mark, (int, float)) else None
    # The most this call ever added to the book, and the day it did. The
    # cumulative line can peak far above a call's final contribution (an
    # option worth 3.5x its premium for one session); the page names that
    # day under the chart so the peak is explained (2026-11-16 weekly check).
    mfe = r.get("max_favourable")
    r["peak_contribution_pct"] = (round(w / BOOK_BASE * mfe["value"], 4)
                                  if isinstance(mfe, dict) and isinstance(mfe.get("value"), (int, float)) else None)
    return r
MIN_DAYS_TO_ANNUALIZE = 28


def _last_on_or_before(series, iso):
    out = None
    for d, v in series:
        if d > iso:
            break
        out = (d, v)
    return out


def portfolio(rows: list[dict], hist: dict) -> dict | None:
    """One book that follows every marked call — Joe, 2026-10-09: "I want
    to know performance of our calls overall ... whats the performance of
    closed trades (i.e., realized gain/loss) and ... open trades (unrealized)
    ... we need to somehow show annualized returns ... I dont even know what
    the total return is."

    2026-10-21 (Decision 5, LESSONS 6.26): the book is a NOTIONAL 100. Each
    call holds the weight its note stated at publication (standard 10, a
    fewer-than-five-cases fallback 5, an event idea 1–2 of premium); the rest
    is cash, which earns nothing. A call is held from the session after its
    entry close through its close date. The book's return, in points of the
    100, is the sum of each call's contribution = weight x its own return /
    100 — exactly, so realized + unrealized = total by construction, and the
    figure on a row IS the arithmetic the reader can check. The benchmark is
    the S&P 500 held at the same total weight the book had invested each
    session (cash in both).

    * Everything is cut at ONE as-of date — the benchmark's last close — so a
      commodity that has printed for a session the index has not finished is
      not ahead of the yardstick (LESSONS 6.24). Each row gets a `book` block
      on that same date; the page shows those figures, not the row's own mark.
    * A call with no print on a session carries its last value (earns zero).
    * Annualized is compounded from calendar days and withheld below
      MIN_DAYS_TO_ANNUALIZE, where it is noise.

    Mutates each marked row (adds `book`) and returns
    {"summary": {...}, "line": [[date, book %, benchmark %, calls open]]},
    or None when nothing can be computed. The page renders this verbatim.
    """
    bseries = hist.get(BENCHMARK["series"]) if isinstance(BENCHMARK, dict) else None
    marked = [r for r in rows
              if (r.get("status") == "open" or str(r.get("status", "")).startswith("closed"))
              and r.get("path") and r.get("entry_date")]
    if not bseries or not marked:
        return None
    inception = min(r["entry_date"] for r in marked)
    days = [d for d, _ in bseries if d >= inception]
    if len(days) < 2:
        return None
    # ...and never AHEAD of the open calls either (2026-11-13 health sweep).
    # Calls marked from the stock-price panel (vendor T+1) trail the index by a
    # session every evening until the panel lands next morning. Carrying their
    # last value through the index's newest session priced the S&P's move
    # against a flat book: on the evening of Nov 12 the summary read "+0.27%
    # as of Nov 12 vs S&P -0.98%" — Nov 11 marks against a Nov 12 yardstick —
    # and the morning email printed it. The book now stops on the last session
    # every open call has a mark for. A call whose marks have stalled for longer
    # than BENCHMARK_MAX_LAG_DAYS is a dead feed, not a pending print, and does
    # not hold the whole book back (it carries, as before).
    bench_last = days[-1]
    trailing = []
    for r in marked:
        if r.get("status") != "open":
            continue
        last = max((d for d, _ in r["path"]), default=None)
        if not last or last >= bench_last or last < days[0]:
            continue
        lag = (dt.date.fromisoformat(bench_last) - dt.date.fromisoformat(last)).days
        if lag <= BENCHMARK_MAX_LAG_DAYS:
            trailing.append(last)
    if trailing:
        cut = [d for d in days if d <= min(trailing)]
        if len(cut) >= 2:
            days = cut
    as_of = days[-1]
    bmap = dict(bseries)
    paths = {id(r): dict((d, float(m)) for d, m in r["path"]) for r in marked}
    weights = {id(r): float(r.get("weight") or STANDARD_WEIGHT) for r in marked}
    prev = {id(r): 0.0 for r in marked}
    contrib = {id(r): 0.0 for r in marked}
    book_pts, bench_pts = 0.0, 0.0
    line, n_open_seen, invested_seen = [[days[0], 0.0, 0.0, 0]], [], []
    for i, d in enumerate(days[1:], start=1):
        active = []
        for r in marked:
            if d <= r["entry_date"]:
                continue
            closed_on = r.get("close_date")
            if closed_on and d > closed_on:
                continue
            cur = paths[id(r)].get(d, prev[id(r)])
            step = weights[id(r)] / BOOK_BASE * (cur - prev[id(r)])     # points of the book
            prev[id(r)] = cur
            contrib[id(r)] += step
            book_pts += step
            active.append(r)
        invested = sum(weights[id(r)] for r in active)
        b0, b1 = bmap[days[i - 1]], bmap[d]
        if b0 and active:
            bench_pts += invested / BOOK_BASE * 100.0 * (b1 / b0 - 1.0)
        if active:
            n_open_seen.append(len(active))
            invested_seen.append(invested)
        line.append([d, round(book_pts, 4), round(bench_pts, 4), len(active)])

    # Per-row figures on the book's as-of date.
    for r in marked:
        end = min(r.get("close_date") or as_of, as_of)
        ret = prev[id(r)] if end >= r["entry_date"] else 0.0
        _, b0 = first_on_or_after(bseries, r["entry_date"])
        b1 = _last_on_or_before(bseries, end)
        bench = (100.0 * (b1[1] / b0 - 1.0)) if (b0 and b1 and b1[0] >= r["entry_date"]) else None
        w = weights[id(r)]
        r["book"] = {
            "as_of": end,
            "weight": w,
            "return_pct": round(ret, 4),
            "benchmark_pct": None if bench is None else round(bench, 4),
            "excess_pct": None if bench is None else round(ret - bench, 4),
            # = weight x return / 100, exactly; the daily sum above is the same number.
            "contribution_pct": round(w / BOOK_BASE * ret, 4),
            "days_held": max(0, (dt.date.fromisoformat(end) - dt.date.fromisoformat(r["entry_date"])).days),
        }
        # One number for "days held", end-to-end: the row's own figure ran to
        # the leg series' last date and the book's to the scorecard's as-of,
        # and they differed by a day on every open row (2026-11-02). The book's
        # as-of is the date the whole page is marked to, so it wins.
        r["days_held"] = r["book"]["days_held"]

    total = book_pts
    bench_total = bench_pts
    cal_days = (dt.date.fromisoformat(as_of) - dt.date.fromisoformat(days[0])).days
    open_rows = [r for r in marked if r["status"] == "open"]
    closed_rows = [r for r in marked if r["status"] != "open"]
    realized = sum(r["book"]["contribution_pct"] for r in closed_rows)
    unrealized = sum(r["book"]["contribution_pct"] for r in open_rows)
    by_year: dict = {}
    for r in closed_rows:
        y = str(r.get("close_date") or r.get("mark_date") or "")[:4]
        by_year[y] = round(by_year.get(y, 0.0) + r["book"]["contribution_pct"], 4)
    invested_now = sum(weights[id(r)] for r in open_rows)
    summary = {
        "inception": days[0],
        "as_of": as_of,
        "calendar_days": cal_days,
        "history_weeks": int(round(cal_days / 7.0)),
        "benchmark_label": BENCHMARK.get("label") or "S&P 500",
        "book_base": BOOK_BASE,
        "invested_now": round(invested_now, 2),
        "cash_now": round(BOOK_BASE - invested_now, 2),
        "total_return_pct": round(total, 4),
        "benchmark_total_pct": round(bench_total, 4),
        "excess_total_pct": round(total - bench_total, 4),
        "annualized_pct": None,
        "benchmark_annualized_pct": None,
        "excess_annualized_pct": None,
        "annualized_withheld_reason": None,
        "realized_contribution_pct": round(realized, 4),
        "unrealized_contribution_pct": round(unrealized, 4),
        "realized_by_year": dict(sorted(by_year.items())),
        "positions_open": len(open_rows),
        "positions_closed": len(closed_rows),
        "min_positions_held": min(n_open_seen) if n_open_seen else 0,
        "max_positions_held": max(n_open_seen) if n_open_seen else 0,
        "min_invested": round(min(invested_seen), 2) if invested_seen else 0,
        "max_invested": round(max(invested_seen), 2) if invested_seen else 0,
        "basis": ("A model book of 100. Each call is held at the weight its note stated when it was published; "
                  "the rest is cash and earns nothing. A call's contribution is its weight times its own return. "
                  "Price returns only; not the returns of any account."),
    }
    if cal_days >= MIN_DAYS_TO_ANNUALIZE:
        ann = ((1.0 + total / 100.0) ** (365.0 / cal_days) - 1.0) * 100.0
        b_ann = ((1.0 + bench_total / 100.0) ** (365.0 / cal_days) - 1.0) * 100.0
        summary["annualized_pct"] = round(ann, 4)
        summary["benchmark_annualized_pct"] = round(b_ann, 4)
        summary["excess_annualized_pct"] = round(ann - b_ann, 4)
    else:
        summary["annualized_withheld_reason"] = (
            f"{cal_days} days of history. An annualized figure is not shown below {MIN_DAYS_TO_ANNUALIZE} days.")
    return {"summary": summary, "line": line}


def summarise(rows: list[dict]) -> dict:
    closed = [r for r in rows if str(r.get("status", "")).startswith("closed")]
    open_ = [r for r in rows if r.get("status") == "open"]
    pending = [r for r in rows if r.get("status") == "pending_entry"]
    unscoreable = [r for r in rows if r.get("status") == "unscoreable"]
    s = {
        "published": len(rows),
        "open": len(open_),
        "pending_entry": len(pending),
        "closed": len(closed),
        "unscoreable": len(unscoreable),
        "pending_reasons": [{"id": r["id"], "reason": r["reason"]} for r in pending],
        "unscoreable_reasons": [{"id": r["id"], "reason": r["reason"]} for r in unscoreable],
        "min_closed_for_stats": MIN_CLOSED_FOR_STATS,
    }

    # "How we're doing" — Joe, 2026-09-10: "Can we somehow sum up the
    # scorecard, like how we're doing overall. Its tough to tell just by
    # looking at the Scorecard page." One equal-weight read across every
    # MARKED call (open + closed), stated in the same two currencies as the
    # table's columns: the call's own return, and the gap to the S&P 500 over
    # the same days. This is deliberately NOT a hit rate — the hit-rate
    # withhold below MIN_CLOSED_FOR_STATS stands untouched. It is the table's
    # existing numbers averaged, nothing a reader could not compute from the
    # rows; the page renders this block verbatim and computes nothing.
    marked = open_ + closed
    marks = [r["mark"] for r in marked if isinstance(r.get("mark"), (int, float))]
    diffs = [r["benchmark"]["difference"] for r in marked
             if isinstance(r.get("benchmark"), dict)
             and isinstance(r["benchmark"].get("difference"), (int, float))]
    if marks:
        avg_mark = sum(marks) / len(marks)
        best = max(marked, key=lambda r: r.get("mark") if isinstance(r.get("mark"), (int, float)) else float("-inf"))
        worst = min(marked, key=lambda r: r.get("mark") if isinstance(r.get("mark"), (int, float)) else float("inf"))
        overall = {
            "marked": len(marked),
            "open": len(open_),
            "closed": len(closed),
            "avg_mark_pct": round(avg_mark, 2),
            "best": {"id": best.get("id"), "trade_label": best.get("trade_label"),
                     "mark": round(best.get("mark"), 2)},
            "worst": {"id": worst.get("id"), "trade_label": worst.get("trade_label"),
                      "mark": round(worst.get("mark"), 2)},
            "basis": ("Equal-weight average of every marked call. Open calls are still moving, "
                      "and these are price-only moves of the named series, not the returns of "
                      "any account."),
        }
        if diffs:
            avg_vs = sum(diffs) / len(diffs)
            overall["avg_vs_spx_pp"] = round(avg_vs, 2)
            overall["ahead_of_spx"] = sum(1 for d in diffs if d > 0)
            overall["behind_spx"] = sum(1 for d in diffs if d < 0)
            vs_word = "level with" if abs(avg_vs) < 0.05 else ("ahead of" if avg_vs > 0 else "behind")
            vs_txt = (f"level with the S&P 500" if vs_word == "level with"
                      else f"{abs(avg_vs):.1f} points {vs_word} the S&P 500")
            counts = (f"{len(marked)} calls marked" if not closed
                      else f"{len(marked)} calls marked ({len(open_)} open, {len(closed)} closed)")
            overall["line"] = (
                f"{counts}. Taken as one book they average {avg_mark:+.1f}% a call and sit "
                f"{vs_txt} over the same days — {overall['ahead_of_spx']} ahead of the index, "
                f"{overall['behind_spx']} behind. Best: {best.get('trade_label') or best.get('id')}, "
                f"{best.get('mark'):+.1f}%. Worst: {worst.get('trade_label') or worst.get('id')}, "
                f"{worst.get('mark'):+.1f}%.")
        else:
            overall["line"] = (
                f"{len(marked)} calls marked. Taken as one book they average {avg_mark:+.1f}% a call. "
                f"Best: {best.get('trade_label') or best.get('id')}, {best.get('mark'):+.1f}%. "
                f"Worst: {worst.get('trade_label') or worst.get('id')}, {worst.get('mark'):+.1f}%.")
        s["overall"] = overall

    # Rule 5 — no hit rate on a sample that cannot carry one.
    if len(closed) < MIN_CLOSED_FOR_STATS:
        s["stats_withheld"] = True
        s["stats_withheld_reason"] = (
            f"{len(closed)} closed call(s). A hit rate is not reported below {MIN_CLOSED_FOR_STATS}, "
            "because at that sample a single outcome moves it by ten points or more and the number "
            "would mislead more than it informs. Every individual call is listed regardless.")
        return s
    s["stats_withheld"] = False
    wins = [r for r in closed if (r.get("result") or 0) > 0]
    s["hit_rate"] = round(100.0 * len(wins) / len(closed), 1)
    s["mean_result"] = round(sum((r.get("result") or 0) for r in closed) / len(closed), 3)
    s["median_result"] = round(sorted((r.get("result") or 0) for r in closed)[len(closed) // 2], 3)
    s["worst"] = min(closed, key=lambda r: r.get("result") or 0)["id"]
    s["best"] = max(closed, key=lambda r: r.get("result") or 0)["id"]
    s["closed_by_invalidation"] = sum(1 for r in closed if r["status"] == "closed_invalidated")
    s["closed_by_thesis_review"] = sum(1 for r in closed if r["status"] == "closed_thesis")
    return s


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--ideas", default=IDEAS_PATH)
    ap.add_argument("--history", default=HISTORY_PATH)
    ap.add_argument("--out", default=OUT_PATH)
    ap.add_argument("--reviews", default=REVIEWS_PATH, help="weekly thesis-review record; a BROKEN verdict closes a call")
    ap.add_argument("--print", dest="show", action="store_true")
    ap.add_argument("--check", action="store_true", help="exit 1 if any note is unscoreable")
    args = ap.parse_args(argv)

    with open(args.ideas, encoding="utf-8") as f:
        doc = json.load(f)
    ideas = [i for i in (doc.get("ideas") or []) if isinstance(i, dict)]
    hist = load_history(args.history)      # already derived
    hist = attach_ticker_series(hist, ideas)   # single-name legs from prices_eod
    today = dt.date.today().isoformat()
    review_closes = load_review_closes(args.reviews)

    rows = [score_row(i, hist, today, review_closes) for i in ideas]
    rows.sort(key=lambda r: str(r.get("date")), reverse=True)
    port = portfolio(rows, hist)          # adds each marked row's `book` block
    for r in rows:
        r.pop("path", None)               # the daily path is working data, not output
    payload = {
        "generated_at": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "as_of": today,
        "method": (
            "Each call is marked from the last closing price that existed when the note was published — the "
            "price a reader was actually looking at. We then show what the thing we said to buy has done, "
            "what the thing we said to sell has done, and the difference between them, which is the return on "
            "the position. Next to every call, whatever its market, is the same yardstick: what the S&P 500 did "
            "over the same days, and the gap between the two. One caveat, stated once: some calls are spreads "
            "built to be roughly neutral to the stock market, so trailing the S&P is not by itself failure — "
            "the comparison answers \u201cwas this better than doing the obvious thing\u201d, not \u201cdid it work\u201d. Returns are price only — no dividends on shares, no "
            "interest on bonds — on both sides of every trade. If a note named a level at which it would be "
            "wrong and that level printed, the call is closed there. If the weekly thesis review finds the reason "
            "for a call has gone, the call is closed at the last close before that review. Every note is listed, including the ones "
            "that did not work, and no win rate is shown until there are enough closed calls for one to mean "
            "anything. The book is a notional 100: each call is held at the weight its note stated when it was "
            "published (10 for a standard idea, 5 for one published with fewer than five matching past cases, 1 to 2 "
            "of premium for an event idea), the rest is cash, and a call's contribution is its weight times its own "
            "return. An event idea — a defined-risk options spread on a named event — is marked at expiry from the "
            "underlying's closing price against its strikes; the premium paid is the most it can lose, and before "
            "expiry it is shown as open. Nothing on this page is typed in by hand."),
        "disclaimer": ("MacroTilt research is published for information only. It is not investment advice and it "
                       "is not a recommendation to buy or sell any security. These marks are the movement of the "
                       "named reference series; they are not the returns of any account and include no costs, "
                       "financing or slippage."),
        "summary": summarise(rows),
        "portfolio_line": port["line"] if port else [],
        "scores": rows,
    }
    payload["summary"]["portfolio"] = port["summary"] if port else None

    os.makedirs(os.path.dirname(args.out) or ".", exist_ok=True)
    with open(args.out, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2, ensure_ascii=False)
        f.write("\n")

    s = payload["summary"]
    print(f"scored {s['published']} note(s): {s['open']} open, {s['pending_entry']} awaiting entry, "
          f"{s['closed']} closed, {s['unscoreable']} unscoreable -> {args.out}")
    for r in rows:
        if r["status"] == "unscoreable":
            print(f"  UNSCOREABLE {r['date']} {r['id']}: {r['reason']}", file=sys.stderr)
        elif r["status"] == "pending_entry":
            print(f"  {r['date']}  awaiting entry       {r['reason']}")
        else:
            inv = r.get("invalidation") or {}
            tail = f"  [invalidated {inv['date']}]" if inv.get("date") else ""
            print(f"  {r['date']}  {r['status']:20s} mark {r['mark']:+7.2f}{r['unit']} "
                  f"(MFE {r['max_favourable']['value']:+.2f} / MAE {r['max_adverse']['value']:+.2f}, "
                  f"{r['sessions_held']} sessions){tail}")
    if args.show:
        print(json.dumps(payload, indent=2)[:4000])
    if args.check and s["unscoreable"]:
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
