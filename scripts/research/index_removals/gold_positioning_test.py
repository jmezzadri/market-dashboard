import json, numpy as np, bisect
def load(t):
    d=json.load(open(f'px/{t}.json')); return [x[0] for x in d],np.array([x[1] for x in d])
gd,gp=load('GLD'); xd,xp=load('GDX')
c=json.load(open('cot_gold.json'))
W=[(x['report_date_as_yyyy_mm_dd'][:10],(float(x['m_money_positions_long_all'])-float(x['m_money_positions_short_all']))/float(x['open_interest_all']), float(x['m_money_positions_long_all'])-float(x['m_money_positions_short_all'])) for x in c]
print('weeks',len(W),W[0],W[-3:])
vals=[w[1] for w in W]
pct=[None]*len(W)
for i in range(len(W)):
    if i>=156: pct[i]=100*np.mean(np.array(vals[:i+1])<=vals[i])
print('latest expanding pct',pct[-1],'3y pct',100*np.mean(np.array(vals[-156:])<=vals[-1]), 'full', 100*np.mean(np.array(vals)<=vals[-1]))
def fwd(dates,p,i,h): 
    return p[i+h]/p[i]-1 if i+h<len(p) else None
def episodes(th,gap=13,low=True):
    ep=[];last=-99
    for i in range(156,len(W)):
        hit = pct[i]<=th if low else pct[i]>=th
        if hit and i-last>gap: ep.append(i); last=i
        elif hit: last=i   # 13 clear weeks
    return ep
def test(th,h,dates=gd,p=gp,low=True,show=False,stops=(None,)):
    ep=episodes(th,low=low); out=[]
    for i in ep:
        # entry: close of the first session after report release (Fri) -> use Monday after report date +6 days
        import datetime as dt
        d=(dt.date.fromisoformat(W[i][0])+dt.timedelta(days=6)).isoformat()
        j=bisect.bisect_left(dates,d)
        if j+h>=len(p): 
            if show: print('  open/unfinished',W[i][0],round(pct[i],1)); 
            continue
        r=p[j+h]/p[j]-1; ma=p[max(0,j-200):j].mean(); path=p[j:j+h+1]/p[j]-1
        out.append((W[i][0],dates[j],r,p[j]>ma,path.min(),pct[i]))
    base=np.array([p[k+h]/p[k]-1 for k in range(bisect.bisect_left(dates,W[156][0]),len(p)-h)])
    r=np.array([o[2] for o in out])*100
    if show:
        for o in out: print('  ',o[0],o[1],f"{o[2]*100:6.1f} above200d={o[3]} worst {o[4]*100:6.1f} pct {o[5]:.1f}")
    hh=len(r)//2
    s=f"th {th} h {h}: n={len(r)} mean {r.mean():5.2f} med {np.median(r):5.2f} win {100*(r>0).mean():3.0f}% | base mean {base.mean()*100:5.2f} med {np.median(base)*100:5.2f} win {100*(base>0).mean():3.0f}% | halves {r[:hh].mean():5.2f}/{r[hh:].mean():5.2f} | above200 {np.mean([o[2] for o in out if o[3]])*100 if any(o[3] for o in out) else float('nan'):5.2f} (n{sum(o[3] for o in out)}) below {np.mean([o[2] for o in out if not o[3]])*100 if any(not o[3] for o in out) else float('nan'):5.2f} (n{sum(not o[3] for o in out)})"
    print(s)
    for st in stops:
        if st is None: continue
        rr=[]
        k=0
        for o in out:
            j=bisect.bisect_left(dates,o[1]); path=p[j:j+h+1]/p[j]-1
            hit=np.where(path<=-st/100)[0]
            rr.append(path[hit[0]] if len(hit) else path[-1])
        rr=np.array(rr)*100
        print(f"     stop {st}%: stopped {int(sum(1 for o in out if o[4]<=-st/100))} mean {rr.mean():5.2f} med {np.median(rr):5.2f} win {100*(rr>0).mean():3.0f}%")
    return out
print('--- GLD, managed money net/OI at or below threshold (expanding pct), episodes 13 clear weeks apart')
for th in (5,10,15,20,25,30):
    for h in (21,63,126): test(th,h)
print('detail th15 h63'); test(15,63,show=True,stops=(5,7.5,10))
print('detail th15 h126'); test(15,126,show=True,stops=(7.5,10,12.5))
print('--- GDX'); 
for th in (10,15,20,30):
    for h in (63,126): test(th,h,xd,xp,stops=(15,20))
