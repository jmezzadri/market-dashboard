"""Compare the three drawdown-term variants, with and without the live MOVE brake.
Brake = production rule: MOVE percentile over trailing 1,260 sessions > 0.95 on two
consecutive readings -> all cash from the next open; < 0.80 -> back in. 5bp per side.
Also run at a one-day data lag. Halves: 2017-21 and 2022-26."""
import json
import numpy as np, pandas as pd

COST = 0.0005
bench = pd.read_parquet("bench.parquet")
spy = bench[bench.symbol == "SPY"].set_index("d").c.sort_index()
bil = bench[bench.symbol == "BIL"].set_index("d").c.sort_index()
ih = json.load(open("indicator_history.json"))
move = pd.Series({pd.Timestamp(d): v for d, v in ih["move"]["points"] if v is not None}).sort_index()

def pct_rank(s, window):
    a = s.values; out = np.full(len(a), np.nan)
    for i in range(len(a)):
        tail = a[max(0, i - window + 1):i + 1]; tail = tail[~np.isnan(tail)]
        if len(tail) < window // 3 or np.isnan(a[i]): continue
        out[i] = ((tail < a[i]).sum() + 0.5 * (tail == a[i]).sum()) / len(tail)
    return pd.Series(out, index=s.index)

def states(comp, on=0.95, off=0.80, confirm=2):
    st, cur, run = np.zeros(len(comp), dtype=bool), False, 0
    for i, x in enumerate(comp.values):
        if not np.isnan(x):
            if not cur:
                run = run + 1 if x > on else 0
                if run >= confirm: cur = True
            elif x < off: cur, run = False, 0
        st[i] = cur
    return pd.Series(st, index=comp.index)

mrank = pct_rank(move, 1260)
VARIANTS = {
    "current_b25": "Drawdown as today, keep until outside top 25% (live rule)",
    "none_b25": "Drawdown dropped, keep until outside top 25%",
    "fixed_b25": "Drawdown fixed, keep until outside top 25%",
    "fixed_b10": "Drawdown fixed, keep until outside top 10% (~80)",
    "fixed_b05": "Drawdown fixed, keep until outside top 5% (~40)",
    "fixed_b00": "Drawdown fixed, top 20 only, no band",
}
rows, books = [], {}
for v in VARIANTS:
    b = pd.read_parquet(f"book_{v}.parquet").dropna(subset=["r_co", "r_oc"]); books[v] = b
    idx = b.index
    rf = bil.pct_change().reindex(idx).fillna(0.0)
    def sim(st):
        e_new = np.where(st.shift(1).fillna(False).values, 0.0, 1.0); e_prev = np.r_[1.0, e_new[:-1]]
        return pd.Series((1 + e_prev * b.r_co.values) * (1 + e_new * b.r_oc.values) - 1 - np.abs(e_new - e_prev) * COST, index=idx)
    def met(r):
        r = r.dropna(); ex = r - rf.reindex(r.index).fillna(0); nav = (1 + r).cumprod()
        down = r[r < 0].std() * np.sqrt(252)
        return {"cagr": nav.iloc[-1] ** (252 / len(r)) - 1, "vol": r.std() * np.sqrt(252),
                "sharpe": ex.mean() / ex.std() * np.sqrt(252), "sortino": (r.mean() - rf.reindex(r.index).mean()) * 252 / down,
                "maxdd": (nav / nav.cummax() - 1).min()}
    st = states(mrank.reindex(idx).ffill())
    for label, r in (("no brake", sim(pd.Series(False, index=idx))), ("MOVE brake", sim(st)), ("MOVE brake, 1-day lag", sim(st.shift(1).fillna(False)))):
        h1 = r.index < pd.Timestamp("2022-01-01")
        yr = (1 + r).groupby(r.index.year).prod() - 1
        m, m1, m2 = met(r), met(r[h1]), met(r[~h1])
        rows.append({"variant": v, "overlay": label, **{k: m[k] for k in m}, "sharpe_17_21": m1["sharpe"], "sharpe_22_26": m2["sharpe"],
                     "worst_year": yr.min(), **{f"y{y}": yr[y] for y in yr.index}})
r_spy = spy.pct_change().reindex(books["current_b25"].index).fillna(0)
nav = (1 + r_spy).cumprod()
rows.append({"variant": "S&P 500", "overlay": "", "cagr": nav.iloc[-1] ** (252 / len(r_spy)) - 1, "vol": r_spy.std() * np.sqrt(252),
             "maxdd": (nav / nav.cummax() - 1).min()})
df = pd.DataFrame(rows); df.to_csv("results.csv", index=False)

h = {v: json.load(open(f"holdings_{v}.json")) for v in books}
ov = [len(set(a["names"]) & set(b["names"])) / max(len(a["names"]), 1) for a, b in zip(h["current_b25"]["holdings"], h["fixed_b25"]["holdings"])]
pct = lambda x: f"{x * 100:.1f}%" if pd.notna(x) else ""
lines = ["# Drawdown-term study", "", "| Variant | Overlay | Return/yr | Volatility | Sharpe | Sortino | Worst fall | Sharpe 2017-21 | Sharpe 2022-26 | Worst year | Turnover/mo |",
         "|---|---|---|---|---|---|---|---|---|---|---|"]
for _, r in df.iterrows():
    to = np.mean(h[r.variant]["turnover"]) if r.variant in h else np.nan
    f2 = lambda x: f"{x:.2f}" if pd.notna(x) else ""
    lines.append(f"| {VARIANTS.get(r.variant, r.variant)} | {r.overlay} | {pct(r.cagr)} | {pct(r.vol)} | {f2(r.get('sharpe'))} | {f2(r.get('sortino'))} | {pct(r.maxdd)} | {f2(r.get('sharpe_17_21'))} | {f2(r.get('sharpe_22_26'))} | {pct(r.get('worst_year'))} | {pct(to)} |")
yrs = sorted(c for c in df.columns if c.startswith("y2"))
lines += ["", "Year by year, with the MOVE brake:", "", "| Year | " + " | ".join(VARIANTS) + " |", "|---|" + "---|" * len(VARIANTS)]
for y in yrs:
    vals = [df[(df.variant == v) & (df.overlay == "MOVE brake")][y].iloc[0] for v in VARIANTS]
    lines.append(f"| {y[1:]} | " + " | ".join(pct(x) for x in vals) + " |")
lines += ["", f"Average overlap of the current and fixed books at each rebalance: {np.mean(ov) * 100:.0f}% of names.",
          ] + [f"{VARIANTS[v]} — last book: {', '.join(h[v]['holdings'][-1]['names'])}" for v in VARIANTS]
open("summary.md", "w").write("\n".join(lines) + "\n"); print("\n".join(lines))
