import json, numpy as np, datetime as dt, bisect
P={}
def load(t):
    d=json.load(open(f'px/{t}.json')); return [x[0] for x in d],np.array([x[1] for x in d])
for t in ['SPY','XLB','XLE','XLF','XLI','XLK','XLP','XLU','XLV','XLY','GLD','GDX','NEM']: P[t]=load(t)
def idx_on_or_before(dates,d): return bisect.bisect_right(dates,d)-1
def idx_on_or_after(dates,d): return bisect.bisect_left(dates,d)
# ---------- TEST A: worst sector of the year, bought mid-December
S=['XLB','XLE','XLF','XLI','XLK','XLP','XLU','XLV','XLY']
sd,sp=P['SPY']
print("=== A: worst SPDR sector YTD through Nov 30; relative to SPY")
def run(entry_md, exit_md, exit_year_off=1, pick='worst', verbose=False):
    res=[]
    for y in range(1999,2026):
        r={}
        for s in S:
            d,p=P[s]; a=idx_on_or_before(d,f'{y-1}-12-31'); b=idx_on_or_before(d,f'{y}-11-30')
            r[s]=p[b]/p[a]-1
        a=idx_on_or_before(sd,f'{y-1}-12-31'); b=idx_on_or_before(sd,f'{y}-11-30'); spy_ytd=sp[b]/sp[a]-1
        order=sorted(S,key=lambda s:r[s]); w=order[0] if pick=='worst' else order[-1]
        d,p=P[w]; i=idx_on_or_after(d,f'{y}-{entry_md}'); j=idx_on_or_before(d,f'{y+exit_year_off}-{exit_md}')
        si=idx_on_or_after(sd,f'{y}-{entry_md}'); sj=idx_on_or_before(sd,f'{y+exit_year_off}-{exit_md}')
        ar=p[j]/p[i]-1; sr=sp[sj]/sp[si]-1
        # all-sector avg rel
        allrel=np.mean([P[s][1][idx_on_or_before(P[s][0],f'{y+exit_year_off}-{exit_md}')]/P[s][1][idx_on_or_after(P[s][0],f'{y}-{entry_md}')]-1 for s in S])-sr
        res.append((y,w,r[w],spy_ytd,ar,sr,ar-sr,allrel))
        if verbose: print(y,w,f"ytd {r[w]*100:6.1f} spyYTD {spy_ytd*100:6.1f} abs {ar*100:6.1f} spy {sr*100:6.1f} rel {(ar-sr)*100:6.1f}")
    return res
def summ(res,label):
    rel=np.array([x[6] for x in res])*100; ab=np.array([x[4] for x in res])*100; base=np.array([x[7] for x in res])*100
    h=len(rel)//2
    print(f"{label:38s} n={len(rel)} rel mean {rel.mean():5.2f} med {np.median(rel):5.2f} win {100*(rel>0).mean():3.0f}% | abs mean {ab.mean():5.2f} med {np.median(ab):5.2f} win {100*(ab>0).mean():3.0f}% | allsec rel {base.mean():5.2f} | halves {rel[:h].mean():5.2f} / {rel[h:].mean():5.2f}")
for e,x in [('12-01','01-31'),('12-15','01-31'),('12-22','01-31'),('12-15','01-15'),('12-15','02-28'),('12-31','01-31'),('12-15','03-31'),('12-01','12-31')]:
    yo=0 if x=='12-31' else 1
    summ(run(e,x,yo),f"worst entry {e} exit {x}")
    summ(run(e,x,yo,'best'),f"best  entry {e} exit {x}")
res=run('12-15','01-31',verbose=True)
neg=[x for x in res if x[2]<0]; summ(neg,'worst & negative YTD 12-15>01-31')
neg=[x for x in res if x[2]<0 and x[3]>0]; summ(neg,'worst neg, SPY up YTD')
# current year
r={}
for s in S+['SPY']:
    d,p=P[s]; a=idx_on_or_before(d,'2025-12-31'); b=idx_on_or_before(d,'2026-11-30'); r[s]=(p[b]/p[a]-1)*100, (p[-1]/p[a]-1)*100
print('2026 YTD (thru Nov30, thru Dec3):',{k:(round(v[0],1),round(v[1],1)) for k,v in sorted(r.items(),key=lambda kv:kv[1][0])})
