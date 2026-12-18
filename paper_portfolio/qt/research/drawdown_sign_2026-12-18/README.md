# Drawdown-term and sell-rule study — 2026-12-18

**Question (Joe):** the 10% "worst 1-year drawdown" input is ranked backwards — `rank_score(-mdd)`
with `mdd` negative puts the DEEPEST fall on top, while every label said "holds up when hit".
Fix it? And is the sell rule (keep a holding until it leaves the top 25%, ~200 names, for a
20-name book) too loose?

**Method:** survivorship-free walk-forward rebuild, same as the 2026-09-10 brake study
(Alpaca adjusted daily bars for every active and delisted non-OTC US stock, SEC companyfacts
for every CIK), Feb 2017 – Dec 2026, 20 names, 5bp per side, score at the month-end close,
trade at the next open. MOVE brake = the live rule. Insider input omitted (exists only from
2026-04; identical across variants). Run: GitHub Actions `QT-DRAWDOWN-SIGN-STUDY`, run 50297025551.

**Answer:** keep both. The input as coded beats the "fixed" version and beats dropping it, in
both halves, with and without the brake — combined with 75% momentum it selects stocks that
fell hard and have since recovered. Tighter sell bands double turnover for no Sharpe gain.
The labels were wrong, not the behaviour: code comments, QUALITY_TREND_V3.md and the
Methodology page now describe it as it is. Caveat: the weights were chosen in 2026-08 with
this sign in place, so the as-coded edge is partly in-sample.

## Results

| Variant | Overlay | Return/yr | Volatility | Sharpe | Sortino | Worst fall | Sharpe 2017-21 | Sharpe 2022-26 | Worst year | Turnover/mo |
|---|---|---|---|---|---|---|---|---|---|---|
| Drawdown as today, keep until outside top 25% (live rule) | no brake | 18.5% | 25.3% | 0.70 | 0.91 | -36.7% | 0.85 | 0.56 | -6.6% | 38.3% |
| Drawdown as today, keep until outside top 25% (live rule) | MOVE brake | 22.3% | 21.4% | 0.94 | 1.16 | -26.7% | 1.27 | 0.61 | 0.0% | 38.3% |
| Drawdown as today, keep until outside top 25% (live rule) | MOVE brake, 1-day lag | 22.4% | 21.3% | 0.94 | 1.16 | -26.7% | 1.29 | 0.61 | 0.0% | 38.3% |
| Drawdown dropped, keep until outside top 25% | no brake | 16.1% | 24.1% | 0.64 | 0.83 | -35.0% | 0.82 | 0.45 | -8.3% | 38.8% |
| Drawdown dropped, keep until outside top 25% | MOVE brake | 20.1% | 20.3% | 0.89 | 1.09 | -25.0% | 1.22 | 0.54 | 0.0% | 38.8% |
| Drawdown dropped, keep until outside top 25% | MOVE brake, 1-day lag | 20.3% | 20.2% | 0.90 | 1.10 | -25.0% | 1.25 | 0.55 | 0.0% | 38.8% |
| Drawdown fixed, keep until outside top 25% | no brake | 14.7% | 22.9% | 0.61 | 0.78 | -35.1% | 0.79 | 0.40 | -6.9% | 37.7% |
| Drawdown fixed, keep until outside top 25% | MOVE brake | 18.4% | 19.1% | 0.85 | 1.05 | -23.5% | 1.17 | 0.51 | 0.0% | 37.7% |
| Drawdown fixed, keep until outside top 25% | MOVE brake, 1-day lag | 18.5% | 19.0% | 0.86 | 1.06 | -23.5% | 1.19 | 0.51 | 0.0% | 37.7% |
| Drawdown fixed, keep until outside top 10% (~80) | no brake | 15.7% | 23.1% | 0.64 | 0.82 | -34.3% | 0.77 | 0.50 | -5.8% | 62.4% |
| Drawdown fixed, keep until outside top 10% (~80) | MOVE brake | 18.1% | 19.4% | 0.83 | 1.01 | -24.1% | 1.11 | 0.54 | 0.0% | 62.4% |
| Drawdown fixed, keep until outside top 10% (~80) | MOVE brake, 1-day lag | 18.1% | 19.3% | 0.83 | 1.01 | -24.1% | 1.11 | 0.54 | 0.0% | 62.4% |
| Drawdown fixed, keep until outside top 5% (~40) | no brake | 16.7% | 23.2% | 0.68 | 0.86 | -34.2% | 0.75 | 0.60 | -0.0% | 78.4% |
| Drawdown fixed, keep until outside top 5% (~40) | MOVE brake | 18.5% | 19.5% | 0.84 | 1.01 | -25.8% | 1.11 | 0.57 | 0.0% | 78.4% |
| Drawdown fixed, keep until outside top 5% (~40) | MOVE brake, 1-day lag | 18.4% | 19.5% | 0.84 | 1.01 | -25.8% | 1.11 | 0.57 | 0.0% | 78.4% |
| Drawdown fixed, top 20 only, no band | no brake | 16.6% | 23.2% | 0.68 | 0.85 | -34.2% | 0.75 | 0.59 | -0.0% | 79.6% |
| Drawdown fixed, top 20 only, no band | MOVE brake | 18.3% | 19.5% | 0.84 | 1.01 | -25.2% | 1.11 | 0.56 | 0.0% | 79.6% |
| Drawdown fixed, top 20 only, no band | MOVE brake, 1-day lag | 18.2% | 19.4% | 0.84 | 1.00 | -25.2% | 1.11 | 0.56 | 0.0% | 79.6% |
| S&P 500 |  | 13.6% | 18.0% |  |  | -33.8% |  |  |  |  |

Year by year, with the MOVE brake:

| Year | current_b25 | none_b25 | fixed_b25 | fixed_b10 | fixed_b05 | fixed_b00 |
|---|---|---|---|---|---|---|
| 2017 | 30.7% | 32.9% | 30.9% | 31.1% | 31.1% | 31.1% |
| 2018 | 2.6% | 0.1% | 0.3% | 0.1% | 0.1% | 0.1% |
| 2019 | 28.9% | 31.3% | 27.9% | 29.9% | 27.3% | 27.3% |
| 2020 | 44.2% | 39.8% | 34.4% | 32.9% | 32.4% | 32.4% |
| 2021 | 41.0% | 33.3% | 32.5% | 23.7% | 26.7% | 26.7% |
| 2022 | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| 2023 | 10.1% | 13.8% | 13.6% | 12.7% | 13.6% | 13.6% |
| 2024 | 38.1% | 35.3% | 35.2% | 39.4% | 31.9% | 31.9% |
| 2025 | 9.7% | 3.2% | 5.4% | 3.4% | 3.6% | 2.0% |
| 2026 | 23.3% | 17.7% | 8.7% | 12.6% | 22.4% | 22.7% |

Average overlap of the current and fixed books at each rebalance: 76% of names.
Drawdown as today, keep until outside top 25% (live rule) — last book: DINO, CHRD, ETSY, FTNT, CROX, HNGE, NTAP, ILMN, QLYS, EAT, SN, RNG, DBX, CAKE, WSM, PAYC, ZBRA, COP, DOCU, LNG
Drawdown dropped, keep until outside top 25% — last book: DINO, ROST, FTNT, CROX, NTAP, HNGE, ILMN, EAT, QLYS, SN, CART, RNG, CAKE, PAYC, ETSY, COP, ZBRA, DBX, LNG, MPC
Drawdown fixed, keep until outside top 25% — last book: DINO, FTI, ROST, FTNT, CROX, NTAP, HNGE, ILMN, EAT, SN, GWW, QLYS, RNG, CAKE, PAYC, ETSY, COP, ZBRA, LNG, DBX
Drawdown fixed, keep until outside top 10% (~80) — last book: DINO, CROX, NTAP, ILMN, EXEL, HNGE, EAT, SN, QLYS, CAKE, RNG, WSM, DBX, PAYC, ETSY, COP, ZBRA, LNG, ABNB, MTCH
Drawdown fixed, keep until outside top 5% (~40) — last book: DINO, CROX, NTAP, EAT, SN, QLYS, CAKE, RNG, WSM, DBX, MRK, ZBRA, PAYC, ETSY, COP, LNG, ABNB, MTCH, MPC, PSX
Drawdown fixed, top 20 only, no band — last book: DINO, CROX, NTAP, EAT, SN, QLYS, CAKE, WSM, RNG, DBX, ZBRA, PAYC, ETSY, COP, LNG, ABNB, MTCH, MPC, PSX, VLO
