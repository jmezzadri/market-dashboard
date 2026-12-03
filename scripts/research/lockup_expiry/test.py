import json, datetime as dt, statistics as st, bisect, sys
R=json.load(open('ipos.json')); SPY=json.load(open('SPY.json'))
spd=[r[0] for r in SPY]; spc={r[0]:r[1] for r in SPY}
def d(s): return dt.date.fromisoformat(s)
PRE,POST=3,5
def run(PRE=3,POST=5,stop=None,verbose=False):
    ev=[];base=[]
    for t,v in R.items():
        px=v['px']; L=d(v['list'])
        if len(px)<140: continue
        dates=[p[0] for p in px]; cl=[p[1] for p in px]
        # SPAC-like filter: first 60 sessions range tiny around 10
        f=cl[:60]
        if max(f)/min(f)<1.06 and 9<f[0]<11.5: continue
        E=(L+dt.timedelta(days=180)).isoformat()
        i=bisect.bisect_left(dates,E)
        if i-PRE<20 or i+POST>=len(px): continue
        if (d(dates[i])-d(E)).days>5: continue
        a,b=i-PRE,i+POST
        if dates[a] not in spc or dates[b] not in spc: continue
        r=(cl[b]/cl[a]-1)*100; m=(spc[dates[b]]/spc[dates[a]]-1)*100
        # short with stop on closes
        sr=-r; stopped=False
        if stop is not None:
            for k in range(a+1,b+1):
                if (cl[k]/cl[a]-1)*100>=stop: sr=-(cl[k]/cl[a]-1)*100; stopped=True; break
        dv=st.mean([p[1]*p[2] for p in px[:10]])
        ev.append(dict(t=t,L=v['list'],E=dates[i],abs=r,rel=r-m,short=sr,stopped=stopped,since=(cl[a]/cl[0]-1)*100,dv=dv,run20=(cl[a]/cl[a-20]-1)*100))
        n=PRE+POST
        for s in range(30,min(len(px)-n,250),n):
            if s+n>=i-10 and s<=i+10: continue
            if dates[s] in spc and dates[s+n] in spc:
                rr=(cl[s+n]/cl[s]-1)*100; mm=(spc[dates[s+n]]/spc[dates[s]]-1)*100
                base.append((t,v['list'],rr,rr-mm))
    return ev,base
def summ(name,xs,key='rel'):
    v=[x[key] for x in xs]
    if len(v)<3: print(name,'n',len(v)); return
    print(f"{name:42s} n={len(v):3d} mean {st.mean(v):+6.2f} median {st.median(v):+6.2f} share<0 {100*sum(1 for q in v if q<0)/len(v):4.0f}%  t {st.mean(v)/(st.pstdev(v)/len(v)**.5):+5.2f}")
for PRE,POST in [(3,5),(5,5),(1,1),(3,10),(5,20)]:
    ev,base=run(PRE,POST)
    print(f"=== window E-{PRE} .. E+{POST}")
    summ('ALL relative to S&P',ev); summ('ALL absolute',ev,'abs')
    b=[dict(rel=x[3],abs=x[2]) for x in base]; summ('BASELINE same stocks, other windows rel',b); summ('BASELINE abs',b,'abs')
    old=[e for e in ev if e['L']<'2025-01-01']; new=[e for e in ev if e['L']>='2025-01-01']
    summ(' listed 1996-2024 (survivors) rel',old); summ(' listed 2025-26 (full cohort) rel',new); summ(' listed 2025-26 abs',new,'abs')
    bo=[dict(rel=x[3]) for x in base if x[1]<'2025-01-01']; bn=[dict(rel=x[3]) for x in base if x[1]>='2025-01-01']
    summ(' baseline 1996-2024',bo); summ(' baseline 2025-26',bn)
    if (PRE,POST)==(3,5):
        h=sorted(old,key=lambda e:e['L']); summ(' 1996-2009',[e for e in old if e['L']<'2010']); summ(' 2010-2024',[e for e in old if e['L']>='2010'])
        summ(' above first-day close',[e for e in ev if e['since']>0]); summ(' below first-day close',[e for e in ev if e['since']<=0])
        summ(' below first close, 2025-26',[e for e in new if e['since']<=0]); summ(' above first close, 2025-26',[e for e in new if e['since']>0])
        dvs=sorted(e['dv'] for e in new); 
        if dvs:
            cut=dvs[int(len(dvs)*2/3)]; summ(' 2025-26 biggest third by early $ volume',[e for e in new if e['dv']>=cut]); summ(' 2025-26 rest',[e for e in new if e['dv']<cut])
        summ(' up >10% in prior 20 sessions',[e for e in ev if e['run20']>10]); summ(' down >10% prior 20',[e for e in ev if e['run20']<-10])
        json.dump(ev,open('ev.json','w'))
        for s in [3,5,7.5,10]:
            e2,_=run(3,5,stop=s); v=[x['short'] for x in e2]; n2=[x['short'] for x in e2 if x['L']>='2025-01-01']
            print(f"  short w/ {s}% stop: all n={len(v)} mean {st.mean(v):+.2f} median {st.median(v):+.2f} win {100*sum(1 for q in v if q>0)/len(v):.0f}% stopped {sum(x['stopped'] for x in e2)} | 2025-26 n={len(n2)} mean {st.mean(n2):+.2f} median {st.median(n2):+.2f}")
