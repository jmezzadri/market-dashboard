import sys, json, os, bisect, numpy as np
sys.path.insert(0,'/tmp/w/code')
from list import *
def load(t):
    f=f'px/{t}.json'
    if not os.path.exists(f): return None
    d=json.load(open(f)); 
    return ([x[0] for x in d],np.array([x[1] for x in d])) if d else None
Q=load('QQQ')
BAD={('MSTR',2024):False}
def ev(t,ann,eff,hs=(21,42,63)):
    t=ALIAS.get(t,t)
    if not t: return None
    P=load(t)
    if P is None: return None
    d,p=P
    if d[0]>ann or d[-1]<eff: return None
    a=bisect.bisect_right(d,ann)-1          # announcement-day close (announced after the close)
    e=bisect.bisect_left(d,eff)-1           # last close before effective = index trade price
    qa=bisect.bisect_right(Q[0],ann)-1; qe=bisect.bisect_left(Q[0],eff)-1
    if d[a]!=Q[0][qa] or d[e]!=Q[0][qe]: return None
    pre=bisect.bisect_right(d,ann)-1-21
    out={'t':t,'run':p[e]/p[a]-1-(Q[1][qe]/Q[1][qa]-1),'run_abs':p[e]/p[a]-1,
         'pre':(p[a]/p[pre]-1-(Q[1][qa]/Q[1][qa-21]-1)) if pre>=0 else np.nan}
    for h in hs:
        if e+h<len(p) and qe+h<len(Q[1]) and d[e+h]==Q[0][qe+h]:
            out[f'a{h}']=p[e+h]/p[e]-1-(Q[1][qe+h]/Q[1][qe]-1); out[f'abs{h}']=p[e+h]/p[e]-1
            out[f'min{h}']=(p[e:e+h+1]/p[e]-1).min()
        else: out[f'a{h}']=np.nan; out[f'abs{h}']=np.nan; out[f'min{h}']=np.nan
    return out
