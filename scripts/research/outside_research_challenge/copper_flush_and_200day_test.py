"""2026-12-01 outside-research test (Tuesday read) plus the day's closest trade-idea candidate.

Test A - the S&P 500 back at its 200-day average from below after a 10% correction:
         does the next two weeks to six months favour either side, and does a rising
         two-year yield change it?  (Question raised by a public post of Nov 30 that
         refuses to buy a low until trend measures turn.)
Test B - copper after a fall of 15% or more in 21 sessions: copper, Freeport-McMoRan and
         the metals-miner fund six months later, with stops, a threshold scan, and the
         dependence on the dollar over the hold (the today's-conditions test, LESSONS 6.23).

Data: /tmp/d/indicator_history.json (macrotilt.com) and prices pulled with
theme_sweep/pull_prices.py into /tmp/w/px (SPY, FCX, XME).
Independent episodes (no repeat inside the hold), unconditional baseline over the same
sample, first and second half shown, every stop replayed on the same cases.
"""
import json, statistics as st, bisect

H = json.load(open('/tmp/d/indicator_history.json'))
def ind(k): return [(d[:10], float(v)) for d, v in H[k]['points'] if v is not None]
def etf(t): return [(d, v) for d, v in json.load(open(f'/tmp/w/px/{t}.json'))]
def chg(s, w): return {s[i][0]: s[i][1] / s[i - w][1] - 1 for i in range(w, len(s))}
def sma(s, w):
    out = {}; tot = 0; v = [x for _, x in s]
    for i in range(len(v)):
        tot += v[i]
        if i >= w: tot -= v[i - w]
        if i >= w - 1: out[s[i][0]] = tot / w
    return out
def episodes(days, cal, gap):
    idx = {d: i for i, d in enumerate(cal)}; out = []; last = -10**9
    for d in sorted(days):
        i = idx.get(d)
        if i is None:
            j = bisect.bisect_left(cal, d)
            if j >= len(cal): continue
            i = j
        if i - last >= gap: out.append(i); last = i
    return out
def test(days, series, n, gap, stops, label):
    cal = [d for d, _ in series]; val = [v for _, v in series]
    days = [d for d in days if d >= cal[0]]
    eps = [i for i in episodes(days, cal, gap) if i + n < len(val)]
    r = [(val[i + n] / val[i] - 1) * 100 for i in eps]
    i0 = bisect.bisect_left(cal, days[0])
    base = [(val[i + n] / val[i] - 1) * 100 for i in range(i0, len(val) - n)]
    h = len(r) // 2
    print(f"\n{label} | hold {n} sessions | n={len(r)} mean {st.mean(r):+.1f} median {st.median(r):+.1f} "
          f"higher {sum(x > 0 for x in r)} of {len(r)} worst {min(r):+.1f} || any start: mean {st.mean(base):+.1f} "
          f"median {st.median(base):+.1f} higher {sum(x > 0 for x in base) / len(base) * 100:.0f}% || halves {st.mean(r[:h]):+.1f} / {st.mean(r[h:]):+.1f}")
    for sp in stops:
        rr = []; hit = 0
        for i in eps:
            out = None
            for j in range(i + 1, i + n + 1):
                x = (val[j] / val[i] - 1) * 100
                if x <= -sp: out = x; hit += 1; break
            rr.append(out if out is not None else (val[i + n] / val[i] - 1) * 100)
        print(f"   {sp}% stop: hit {hit}, mean {st.mean(rr):+.1f}, median {st.median(rr):+.1f}, higher {sum(x > 0 for x in rr)} of {len(rr)}")
    print('   cases:', [(cal[i], round(x, 1)) for i, x in zip(eps, r)])
    return eps, r, cal
def corr(a, b):
    ma, mb = st.mean(a), st.mean(b)
    return sum((x - ma) * (y - mb) for x, y in zip(a, b)) / (sum((x - ma) ** 2 for x in a) * sum((y - mb) ** 2 for y in b)) ** .5

if __name__ == '__main__':
    spy = etf('SPY'); sv = [v for _, v in spy]; sc = [d for d, _ in spy]; m200 = sma(spy, 200)
    y2 = ind('ust_2y'); y2c = [d for d, _ in y2]; y2v = [v for _, v in y2]
    print('=== A. S&P 500 within 1% under its 200-day after a 10% correction and a 4% bounce ===')
    days = []
    for i in range(260, len(spy)):
        d = spy[i][0]; v = sv[i]; hi = max(sv[i - 252:i + 1]); lo = min(sv[i - 30:i + 1])
        if lo / hi <= 0.905 and v < m200[d] and v / m200[d] >= 0.99 and v / lo >= 1.04 and sv[i - 10] < m200[spy[i - 10][0]] * 0.98:
            days.append(d)
    for n in (10, 21, 63, 126): test(days, spy, n, 126, (5, 7.5, 10), 'SPY')
    eps = [i for i in episodes(days, sc, 126) if i + 63 < len(sv)]
    print('low of the prior 30 sessions broken within 63 sessions:', sum(min(sv[i + 1:i + 64]) < min(sv[i - 30:i + 1]) for i in eps), 'of', len(eps))
    def y2chg(d):
        j = bisect.bisect_right(y2c, d) - 1
        return y2v[j] - y2v[j - 63] if j >= 63 else None
    up = [d for d in days if d >= '2006-06-01' and (y2chg(d) or 0) > 0.25]
    if up: test(up, spy, 63, 126, (5, 7.5), 'SPY, two-year yield up 25bp+ in the prior quarter')

    print('\n=== B. Copper after a fall of 15% or more in 21 sessions ===')
    cu = ind('cmdty_copper'); c = chg(cu, 21)
    usd = ind('usd'); uc = [d for d, _ in usd]; uv = [v for _, v in usd]
    for name, s in (('copper', cu), ('FCX', etf('FCX')), ('XME', etf('XME'))):
        for thr in (-0.12, -0.13, -0.14, -0.15, -0.16, -0.17, -0.18):
            cal = [d for d, _ in s]; val = [v for _, v in s]
            dd = [d for d, x in c.items() if x <= thr and d >= cal[0]]
            e = [i for i in episodes(dd, cal, 126) if i + 126 < len(val)]
            r = [(val[i + 126] / val[i] - 1) * 100 for i in e]
            print(f"  {name} threshold {thr:.2f}: n={len(r)} mean {st.mean(r):+.1f} median {st.median(r):+.1f} higher {sum(x > 0 for x in r)}")
        eps, r, cal = test([d for d, x in c.items() if x <= -0.15], s, 126, 126, (10, 15, 20), name)
        du = []; hi = []; rr = []
        for i, x in zip(eps, r):
            d, d2 = cal[i], cal[i + 126]
            if d < '2006-01-10': continue
            j = bisect.bisect_right(uc, d) - 1; j2 = bisect.bisect_right(uc, d2) - 1
            du.append((uv[j2] / uv[j] - 1) * 100); hi.append(uv[j] / max(uv[max(0, j - 252):j + 1])); rr.append(x)
        print(f"   correlation of case return with the dollar's change over the hold: {corr(rr, du):+.2f} ({len(rr)} cases with dollar data)")
        print('   cases starting with the dollar within 2% of its one-year high:', [round(x, 1) for x, h in zip(rr, hi) if h >= 0.98])
        print('   dollar fell over the hold:', [round(x, 1) for x, u in zip(rr, du) if u < 0], '| rose:', [round(x, 1) for x, u in zip(rr, du) if u >= 0])
