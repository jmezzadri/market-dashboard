# Index removals (2026-12-04)

Do stocks removed from the Nasdaq-100 at the annual December review fall into the
change and recover after it? Tested ahead of the Dec 11, 2026 announcement
(changes effective Dec 21; CoreWeave reported as an expected removal).

Result (`results_2026-12-04.txt`): against QQQ, removed stocks were flat from the
announcement close to the last close before the change (+0.4%, 51 cases), then
+4.1% over the next 21 sessions (median +2.4%, 34 of 51, both halves, 14 of 20
years) against +0.7% and 50% for the same stocks from any start. Added stocks: no
edge. Drawn as the Dec 4 research chart.

Holes to close before this is a note: (1) only 51 of 128 removals have prices in
prices_eod - the rest were later acquired or delisted, so the sample leans to
survivors; (2) the removals are not named until the announcement, and entry is
the last close before the effective date; (3) from 2026 Nasdaq also reviews
quarterly, so December is no longer the only scheduled change.

- `list.py` - the yearly announcement dates, effective dates, additions and removals
  (Nasdaq releases for 2006, 2011, 2012, 2018-2025; other years from a public list,
  announcement dates for 2005, 2013 and 2017 inferred).
- `lib.py`, `test.py` - the event study (prices under `px/` from theme_sweep/pull_prices.py).
- `sector_tax_loss_test.py` - the year's worst sector fund bought in December: no edge.
- `gold_positioning_test.py` - GLD after managed-money lows (CFTC 088691): no edge.
