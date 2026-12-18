"""Inputs for the drawdown-sign study, built on the GitHub runner.
universe_assets.json  Alpaca us_equity assets, active AND inactive (delisted kept), non-OTC,
                      funds removed with the production is_fund() word list.
company_tickers.json  SEC live ticker -> CIK.   companyfacts.zip  SEC bulk XBRL.
bench.parquet         SPY and BIL daily bars (adjustment=all).
indicator_history.json  the site's MOVE history (the brake's own source)."""
import json, os, sys, time
import pandas as pd, requests
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../..")))
from paper_portfolio.qt.data import is_fund

H = {"APCA-API-KEY-ID": os.environ["ALPACA_PAPER_KEY_ID"], "APCA-API-SECRET-KEY": os.environ["ALPACA_PAPER_SECRET"]}
UA = {"User-Agent": "MacroTilt research contact@macrotilt.com"}
END = os.environ.get("BT_END", "2026-12-15")

assets = []
for status in ("active", "inactive"):
    r = requests.get("https://paper-api.alpaca.markets/v2/assets", headers=H,
                     params={"status": status, "asset_class": "us_equity"}, timeout=180)
    r.raise_for_status(); assets += r.json()
keep = [a for a in assets if a.get("exchange") not in ("OTC",) and not is_fund(a.get("name", ""))]
json.dump([{"symbol": a["symbol"], "name": a.get("name", "")} for a in keep], open("universe_assets.json", "w"))
print(f"assets {len(assets)} -> kept {len(keep)}", flush=True)

open("company_tickers.json", "wb").write(requests.get("https://www.sec.gov/files/company_tickers.json", headers=UA, timeout=120).content)
with requests.get("https://www.sec.gov/Archives/edgar/daily-index/xbrl/companyfacts.zip", headers=UA, timeout=3600, stream=True) as r:
    r.raise_for_status()
    with open("companyfacts.zip", "wb") as f:
        for ch in r.iter_content(1 << 20): f.write(ch)
print("companyfacts.zip", os.path.getsize("companyfacts.zip") // (1 << 20), "MB", flush=True)

frames = []
for sym in ("SPY", "BIL"):
    page = None
    while True:
        p = {"symbols": sym, "timeframe": "1Day", "start": "2016-01-01", "end": END, "limit": 10000, "adjustment": "all", "feed": "sip"}
        if page: p["page_token"] = page
        j = requests.get("https://data.alpaca.markets/v2/stocks/bars", headers=H, params=p, timeout=120).json()
        for s, bars in (j.get("bars") or {}).items():
            b = pd.DataFrame(bars)[["t", "c"]]; b["symbol"] = s; frames.append(b)
        page = j.get("next_page_token")
        if not page: break
b = pd.concat(frames); b["d"] = pd.to_datetime(b.t).dt.tz_localize(None).dt.normalize()
b[["symbol", "d", "c"]].to_parquet("bench.parquet", index=False)
open("indicator_history.json", "wb").write(requests.get("https://macrotilt.com/indicator_history.json", headers=UA, timeout=120).content)
print("prep done", flush=True)
