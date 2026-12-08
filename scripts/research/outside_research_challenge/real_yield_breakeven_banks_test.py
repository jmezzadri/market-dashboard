"""Banks against the S&P 500 after real yields jump while breakevens fall (2026-12-08).

Why: the street reads bank fundamentals as intact and is overweight financials
for 2027, while the stocks fell 11% in a quarter "on higher rates". Question to
ourselves: does the bond-market state of this quarter (10-year real yield up,
10-year breakeven down) say anything about banks against the index?

Method (fixed before reading the result, then scanned for stability)
- Signal day: 10-year TIPS yield up >= 0.40 points over 63 sessions AND the
  10-year breakeven down >= 0.15 over the same 63 sessions (indicator_history
  real_rates, breakeven_10y; 2006 on).
- Episodes: first signal day, then the next one at least 126 sessions later
  (the hold), so holds never overlap. A 63-session spacing is reported too.
- Outcome: KBE return minus SPY return over the next 126 (and 63) sessions,
  in percentage points, price only. Neighbours: KRE, XLF.
- Baseline: the same difference from every start since the first signal.
- Replay with a stop on the pair (short KBE / long SPY, ratio basis).
Data: prices_eod via theme_sweep/pull_prices.py into /tmp/w/px (SPY KBE KRE XLF),
indicator history at /tmp/d/indicator_history.json.
"""
import json, statistics as st
H=json.load(open('/tmp/d/indicator_history.json'))
ind=lambda k:[(d,float(v)) for d,v in H[k]['points'] if v is not None]
etf=lambda t:[(d,float(v)) for d,v in json.load(open(f'/tmp/w/px/{t}.json'))]
rr=ind('real_rates'); be=dict(ind('breakeven_10y')); rd=[d for d,_ in rr]; rv=[v for _,v in rr]
spy=dict(etf('SPY'))
def signal(a,b): return [rd[i] for i in range(63,len(rv)) if rv[i]-rv[i-63]>=a and rd[i] in be and rd[i-63] in be and be[rd[i]]-be[rd[i-63]]<=-b]
def eps(days,cal,gap):
    idx={d:i for i,d in enumerate(cal)}; out=[]; last=-10**9
    for d in days:
        i=idx.get(d)
        if i is not None and i-last>=gap: out.append(d); last=i
    return out
def run(t,a,b,n,gap,show=False):
    px=dict(etf(t)); cal=[d for d in sorted(px) if d in spy]; idx={d:i for i,d in enumerate(cal)}
    sig=[d for d in signal(a,b) if d in idx]; E=eps(sig,cal,gap)
    diff=lambda i:(px[cal[i+n]]/px[cal[i]]-1)-(spy[cal[i+n]]/spy[cal[i]]-1)
    rs=[(d,diff(idx[d])) for d in E if idx[d]+n<len(cal)]
    base=[diff(i) for i in range(idx[E[0]],len(cal)-n)]
    v=[r for _,r in rs]
    print(f"{t} real+{a:.2f}/be-{b:.2f} hold {n} gap {gap}: n={len(v)} mean {100*st.mean(v):+.1f} median {100*st.median(v):+.1f} trailed {sum(x<0 for x in v)}/{len(v)} | any start mean {100*st.mean(base):+.1f} trailed {100*sum(x<0 for x in base)/len(base):.0f}%")
    if show: print('    ',[(d,round(100*r,1)) for d,r in rs],' open:',[d for d in E if idx[d]+n>=len(cal)])
    return E,cal,px
if __name__=='__main__':
    for t in ('KBE','KRE','XLF'):
        run(t,0.40,0.15,126,126,show=True); run(t,0.40,0.15,63,63)
    run('KBE',0.40,0.15,126,63,show=True)
    for a,b in ((0.30,0.10),(0.35,0.15),(0.40,0.10),(0.40,0.20),(0.45,0.15),(0.50,0.15),(0.40,0.0),(0.0,0.20)): run('KBE',a,b,126,126)
    E,cal,px=run('KBE',0.40,0.15,126,126); idx={d:i for i,d in enumerate(cal)}
    ratio=[px[d]/spy[d] for d in cal]
    for stop in (0.06,0.08,0.10,0.12):
        out=[];hit=0
        for d in E:
            i=idx[d]
            if i+126>=len(cal): continue
            r=None
            for j in range(i+1,i+127):
                if ratio[j]/ratio[i]-1>=stop: r=-(ratio[j]/ratio[i]-1); hit+=1; break
            out.append(r if r is not None else -(ratio[i+126]/ratio[i]-1))
        print(f"pair short KBE / long SPY, stop {int(stop*100)}%: hit {hit}/{len(out)} mean {100*st.mean(out):+.1f} median {100*st.median(out):+.1f} won {sum(x>0 for x in out)}/{len(out)}")
    for delay in (0,5,12,21):
        v=[ratio[idx[d]+delay+126]/ratio[idx[d]+delay]-1 for d in E if idx[d]+delay+126<len(cal)]
        print(f"entry {delay} sessions late (ratio basis): mean {100*st.mean(v):+.1f} median {100*st.median(v):+.1f}")
