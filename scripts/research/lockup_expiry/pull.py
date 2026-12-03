import json, urllib.request, sys, concurrent.futures as cf, os
K="sb_publishable__q_l32rEdPZlC4Bxs6dFnA__NqouiGk"
def pull(t, start=None, lim=330, allrows=False):
    out=[];off=0
    while True:
        u=f"https://yqaqqzseepebrocgibcw.supabase.co/rest/v1/prices_eod?select=trade_date,close,volume&ticker=eq.{t}&order=trade_date.asc&limit=1000&offset={off}"
        r=urllib.request.Request(u,headers={"apikey":K,"Authorization":"Bearer "+K})
        rows=json.load(urllib.request.urlopen(r,timeout=60))
        out+=rows; off+=1000
        if len(rows)<1000 or not allrows: break
    return [[x['trade_date'],float(x['close']),float(x['volume'] or 0)] for x in out][: (None if allrows else lim)]
S=open('list.txt').read().strip().split(',')
def job(s):
    t,l=s.split(':')
    try: return t,l,pull(t)
    except Exception as e: return t,l,str(e)
res={}
with cf.ThreadPoolExecutor(12) as ex:
    for t,l,d in ex.map(job,S): res[t]={'list':l,'px':d}
json.dump(res,open('ipos.json','w'))
for t in ['SPY','QQQ','SPCX','ANT']:
    json.dump(pull(t,allrows=True),open(f'{t}.json','w'))
bad=[t for t,v in res.items() if isinstance(v['px'],str)]
print(len(res),'bad',bad[:5]); print(len(json.load(open('SPY.json'))), json.load(open('SPY.json'))[0], json.load(open('SPCX.json'))[-1])
