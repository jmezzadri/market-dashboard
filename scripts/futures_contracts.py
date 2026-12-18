"""futures_contracts.py - which dated futures contract is front month.

Shared by fetch_market_indicators.py and midday_gates.py (stdlib only, so the
gate script can import it without numpy). See LESSONS 4.56.
"""
from __future__ import annotations

_FUT_MONTH_CODES = "FGHJKMNQUVXZ"


def _last_london_business_day(y, m):
    """Last weekday of the month, skipping the UK summer bank holiday (last
    Monday of August) - the only London holiday that can fall on a month end
    that matters here."""
    import datetime as _dtm, calendar as _cal
    d = _dtm.date(y, m, _cal.monthrange(y, m)[1])
    while d.weekday() >= 5:
        d -= _dtm.timedelta(days=1)
    if m == 8 and d.weekday() == 0:
        d -= _dtm.timedelta(days=3)
    return d


def brent_front_symbol(d):
    """Yahoo symbol of the ICE Brent contract that is front month on date d
    (date or ISO string). Month M expires on the last London business day of
    month M-2, and trades (and settles) on that day."""
    import datetime as _dtm
    if isinstance(d, str):
        d = _dtm.date.fromisoformat(d[:10])
    y, m = d.year, d.month
    if d > _last_london_business_day(y, m):
        m += 1
        if m > 12:
            y, m = y + 1, 1
    cm, cy = m + 2, y
    if cm > 12:
        cm, cy = cm - 12, cy + 1
    return f"BZ{_FUT_MONTH_CODES[cm - 1]}{cy % 100:02d}.NYM"


# CME contracts by root: (listed months the continuous symbol walks through,
# Yahoo exchange suffix, first month offset). LESSONS 4.63. Silver and copper
# list every month near the front, so all twelve are candidates for them. The
# NYMEX energy contract named for the current month has always expired before
# that month starts (CL ~20th, NG ~3 business days before, HO/RB last business
# day of the month before), so energy candidates start one month later.
_ALL = _FUT_MONTH_CODES
CME_CYCLES = {
    "ZC": ("HKNUZ", "CBT", 0), "ZW": ("HKNUZ", "CBT", 0), "ZS": ("FHKNQUX", "CBT", 0),
    "GC": ("GJMQVZ", "CMX", 0), "SI": (_ALL, "CMX", 0), "HG": (_ALL, "CMX", 0),
    "PL": ("FJNV", "NYM", 0),
    "CL": (_ALL, "NYM", 1), "NG": (_ALL, "NYM", 1), "HO": (_ALL, "NYM", 1), "RB": (_ALL, "NYM", 1),
}


def cme_candidate_symbols(root, d, n=4):
    """The next n listed contracts of `root` from the month of date d onward
    (the expiring month first), as Yahoo symbols, e.g. ZCZ26.CBT. Empty for a
    root this table does not know."""
    import datetime as _dtm
    if root not in CME_CYCLES:
        return []
    months, exch, skip = CME_CYCLES[root]
    if isinstance(d, str):
        d = _dtm.date.fromisoformat(d[:10])
    y, m, out = d.year, d.month + skip, []
    if m > 12:
        y, m = y + 1, m - 12
    for _ in range(36):
        code = _FUT_MONTH_CODES[m - 1]
        if code in months:
            out.append(f"{root}{code}{y % 100:02d}.{exch}")
            if len(out) == n:
                break
        m += 1
        if m > 12:
            y, m = y + 1, 1
    return out


def copper_gold_from_tape(base, copper, gold):
    """Copper/gold ratio ($/lb over $/oz, x1000) on the tape's own closes.

    2026-12-18 (health sweep, LESSONS 4.79): the ratio was computed from the
    vendor's raw continuous futures, which splice the next contract onto the
    newest bar in a delivery month. The tape's copper and gold are corrected for
    that; the ratio was not, so from Dec 15 to 17 it was 1 to 3% too high every
    evening and overnight. Dates the tape holds are read from it; older dates
    keep `base`; a base point newer than the tape is left out until the tape has
    that session."""
    g = {str(d): v for d, v in (gold or []) if v}
    tape = {str(d): round(v / g[str(d)] * 1000.0, 3) for d, v in (copper or []) if v and str(d) in g}
    if not tape or not base:
        return base
    first, last = str(base[0][0]), max(tape)
    out = {str(d): v for d, v in base if str(d) <= last}
    out.update({d: v for d, v in tape.items() if d >= first})
    return [[d, out[d]] for d in sorted(out)]
