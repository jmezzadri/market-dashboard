import sys, json, os, bisect, numpy as np
sys.path.insert(0,'.')
from list import *
from lib import load, ev, Q
rows=[]; adds=[]
for y,a,e,ad,rm in EVENTS:
    for t in rm:
        r=ev(t,a,e,hs=(5,10,21,42,63))
        if r: r['y']=y; r['ann']=a; r['eff']=e; rows.append(r)
    for t in ad:
        r=ev(t,a,e,hs=(5,10,21,42,63))
        if r: r['y']=y; adds.append(r)
def st(c): 
    c=np.array(c)*100; return f"n={len(c)} mean {c.mean():.2f} med {np.median(c):.2f} win {100*(c>0).mean():.0f}%"
# baseline: same stocks, every 21-session window (non-event), relative to QQQ
qd,qp=Q; qmap={d:i for i,d in enumerate(qd)}
for h in (21,63):
    base=[]; 
    for r in rows:
        d,p=load(r['t'])
        # align to QQQ dates
        idx=[(i,qmap[x]) for i,x in enumerate(d) if x in qmap]
        pi=np.array([i for i,_ in idx]); qi=np.array([j for _,j in idx])
        P=p[pi]; QQ=qp[qi]
        rel=(P[h:]/P[:-h])-(QQ[h:]/QQ[:-h])
        base.append((rel.mean(), np.median(rel), (rel>0).mean()))
    b=np.array(base)*100
    print(f"baseline {h}: same {len(rows)} stocks, any start vs QQQ: mean {b[:,0].mean():.2f} med {b[:,1].mean():.2f} win {b[:,2].mean():.0f}%")
print('removed a5',st([r['a5'] for r in rows]),'| a10',st([r['a10'] for r in rows]),'| a21',st([r['a21'] for r in rows]),'| a42',st([r['a42'] for r in rows]),'| a63',st([r['a63'] for r in rows]))
print('removed pre',st([r['pre'] for r in rows]),'| run',st([r['run'] for r in rows]))
print('added  pre',st([r['pre'] for r in adds]),'| run',st([r['run'] for r in adds]),'| a21',st([r['a21'] for r in adds]),'| a63',st([r['a63'] for r in adds]))
# yearly basket (equal weight within year)
yrs=sorted(set(r['y'] for r in rows))
for k in ('run','a21','abs21','a63'):
    ym=np.array([np.mean([r[k] for r in rows if r['y']==y]) for y in yrs])*100
    print(k,'yearly baskets: n',len(ym),'mean',round(ym.mean(),2),'med',round(np.median(ym),2),'win',int((ym>0).sum()),'t',round(ym.mean()/(ym.std(ddof=1)/np.sqrt(len(ym))),2), 'first half',round(ym[:len(ym)//2].mean(),2),'second',round(ym[len(ym)//2:].mean(),2))
# excluding top 3 outliers
a=np.sort(np.array([r['a21'] for r in rows])*100); print('a21 trimmed (drop best 3, worst 3):',round(a[3:-3].mean(),2),'best',a[-3:],'worst',a[:3])
# only names that had lagged before (pre<0) vs led
lo=[r['a21'] for r in rows if r['pre']<0]; hi=[r['a21'] for r in rows if r['pre']>=0]; print('pre-laggards',st(lo),'| pre-leaders',st(hi))
# since 2015 / 2018
for y0 in (2015,2018,2020): print('since',y0,'a21',st([r['a21'] for r in rows if r['y']>=y0]),'a63',st([r['a63'] for r in rows if r['y']>=y0]))
# absolute 21 with stops
for stp in (8,10,12,15):
    rr=[]
    for r in rows:
        d,p=load(r['t']); e=bisect.bisect_left(d,r['eff'])-1; path=p[e:e+22]/p[e]-1; hit=np.where(path<=-stp/100)[0]; rr.append(path[hit[0]] if len(hit) else path[-1])
    rr=np.array(rr)*100; print(f'abs 21 stop {stp}: stopped {int((rr<=-stp).sum())} mean {rr.mean():.2f} med {np.median(rr):.2f} win {100*(rr>0).mean():.0f}%')
json.dump([{k:(float(v) if isinstance(v,(float,np.floating)) else v) for k,v in r.items()} for r in rows],open('out_removed_rows.json','w'))
json.dump([{k:(float(v) if isinstance(v,(float,np.floating)) else v) for k,v in r.items()} for r in adds],open('out_added_rows.json','w'))
# theme state: 126-session return vs SPY, expanding percentile
S=['XLB','XLE','XLF','XLI','XLK','XLP','XLU','XLV','XLY']
sd,sp=load('SPY'); smap={d:i for i,d in enumerate(sd)}
out=[]
for s in S:
    d,p=load(s); i0=smap[d[0]]; SP=sp[i0:i0+len(p)]
    rel=(p[126:]/p[:-126])/(SP[126:]/SP[:-126])-1
    out.append((s,round(rel[-1]*100,1),round(100*(rel<=rel[-1]).mean(),0)))
print('six-month return vs S&P and percentile of own history:',sorted(out,key=lambda x:x[2]))
