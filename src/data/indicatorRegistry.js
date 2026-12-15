// Indicator registry — extracted from App.jsx 2026-05-05 for cutover.
// Schema (positional array): [name, family_label, family_id, tier, unit, decimals,
//   current, prior_1m, prior_3m, prior_6m, prior_1y, deprecated, description, narrative]

export const IND={
cmdty_gold:["Gold","Commodity price","commodities",2,"$/oz",0,null,null,null,null,null,false,
"Front-month COMEX gold futures price. Gold trades on real yields (inverse), the dollar, and central-bank reserve demand — the market's principal store-of-value hedge. The pill ranks today's price in its own 3-year range; both tails flag a stretched move.",
"Front-month COMEX gold futures (GC), daily settlement. Source: Yahoo Finance GC=F. Pill state: trailing 3-year percentile, two-sided — Elevated at the 75th/25th, Extreme at the 85th/15th."],
cmdty_silver:["Silver","Commodity price","commodities",2,"$/oz",1,null,null,null,null,null,false,
"Front-month COMEX silver futures price. Part precious metal, part industrial input (solar, electronics): it tracks gold directionally with roughly twice the volatility plus industrial-demand sensitivity.",
"Front-month COMEX silver futures (SI), daily settlement. Source: Yahoo Finance SI=F. Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red)."],
cmdty_copper:["Copper","Commodity price","commodities",2,"$/lb",2,null,null,null,null,null,false,
"Front-month COMEX copper futures price. Demand tracks construction, grid, and manufacturing investment — the classic real-economy gauge, now with a structural electrification bid.",
"Front-month COMEX copper futures (HG), daily settlement. Source: Yahoo Finance HG=F. Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red)."],
cmdty_uranium:["Uranium","Commodity price","commodities",2,"$/lb",1,null,null,null,null,null,false,
"Uranium spot price per pound (U3O8). Driven by nuclear-utility contracting cycles and producer supply discipline; spot reached about $136/lb at the June 2007 peak, bottomed near $19/lb in 2016, and has recovered above $80/lb since 2023.",
"Spot U3O8. Monthly industry-average spot back to January 1988 — Cameco's average of the UxC and TradeTech month-end prices — behind our own daily readings from 16 June 2026 (Numerco via Yellow Cake plc). One price definition end to end: the two agree to $0.75 at the join. Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red), computed on month-end samples so the monthly history and the daily tail carry equal weight per month."],
cmdty_oil:["WTI Crude","Commodity price","commodities",2,"$/bbl",1,null,null,null,null,null,false,
"Front-month WTI futures price — the US oil benchmark. Crude feeds directly into headline inflation, breakevens, and energy earnings; OPEC+ policy, US shale supply, and global demand set the price.",
"Front-month NYMEX WTI crude futures (CL), daily settlement. Source: Yahoo Finance CL=F. Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red)."],
cmdty_brent:["Brent Crude","Commodity price","commodities",2,"$/bbl",1,null,null,null,null,null,false,
"Front-month ICE Brent futures price — the global benchmark pricing roughly two-thirds of world crude. The Brent–WTI spread reflects US export economics and Atlantic-basin supply.",
"Front-month ICE Brent crude futures (BZ), daily settlement. Source: Yahoo Finance BZ=F, with the latest 10 sessions taken from the named front-month contract so the newest close and the one before it are the same contract (LESSONS 4.56). Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red)."],
cmdty_natgas:["Natural Gas","Commodity price","commodities",2,"$/MMBtu",2,null,null,null,null,null,false,
"Front-month Henry Hub futures price — the US gas benchmark. Weather-driven heating and cooling demand plus LNG export capacity dominate; among the most volatile major commodities.",
"Front-month NYMEX Henry Hub natural gas futures (NG), daily settlement. Source: Yahoo Finance NG=F. Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red)."],
cmdty_ttf:["Dutch TTF Gas","Commodity price","commodities",2,"€/MWh",2,null,null,null,null,null,false,
"Front-month Dutch TTF futures price — the European gas benchmark, quoted in euros per megawatt-hour. Europe lost its pipeline gas in 2022 and now buys LNG on the open market, so TTF sets European power prices and industrial margins, and it is the price US LNG exporters sell against: a wide TTF-over-Henry Hub gap pulls US gas abroad. Both tails of the 3-year range flag a stretched level.",
"Front-month ICE Endex Dutch TTF natural gas futures, daily settlement, euros per MWh. Source: Yahoo Finance TTF=F. Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red)."],
cmdty_gasoline:["Gasoline (RBOB)","Commodity price","commodities",2,"$/gal",3,null,null,null,null,null,false,
"Front-month RBOB gasoline futures price, dollars per gallon, wholesale at New York Harbor — the number the pump price follows with a two- to three-week lag. It is crude plus the refining margin, so it moves on refinery outages, the seasonal summer-blend switch and hurricanes, not only on oil. Gasoline is the energy line consumers feel first, so it leads headline CPI and consumer sentiment.",
"Front-month NYMEX RBOB gasoline futures (RB), daily settlement, $/gal. Source: Yahoo Finance RB=F. Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red)."],
cmdty_heatoil:["Diesel (ULSD)","Commodity price","commodities",2,"$/gal",3,null,null,null,null,null,false,
"Front-month New York Harbor ultra-low-sulfur diesel futures price, dollars per gallon — the same contract that prices heating oil and jet fuel. Diesel is the freight-and-industry fuel: trucking, rail, farming and construction run on it, so a spike feeds straight into goods prices and squeezes transport and airline margins. Both tails of the 3-year range flag a stretched level.",
"Front-month NYMEX NY Harbor ULSD futures (HO), daily settlement, $/gal. Source: Yahoo Finance HO=F. Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red)."],
cmdty_platinum:["Platinum","Commodity price","commodities",2,"$/oz",0,null,null,null,null,null,false,
"Front-month NYMEX platinum futures price. Mostly an industrial metal — about 40% of demand is auto catalysts, the rest jewellery and chemicals — with a South African supply base that is power-constrained. It trades at a deep discount to gold; that gap closing is the trade when precious-metal demand broadens beyond gold. Both tails of the 3-year range flag a stretched level.",
"Front-month NYMEX platinum futures (PL), daily settlement. Source: Yahoo Finance PL=F. Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red)."],
cmdty_corn:["Corn","Commodity price","commodities",2,"c/bu",0,null,null,null,null,null,false,
"Front-month CBOT corn futures (cents/bushel). Planting and harvest cycles, weather, and export demand drive price; the most acreage-heavy US row crop.",
"Front-month CBOT corn futures (ZC), daily settlement, cents per bushel. Source: Yahoo Finance ZC=F. Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red)."],
cmdty_soybeans:["Soybeans","Commodity price","commodities",2,"c/bu",0,null,null,null,null,null,false,
"Front-month CBOT soybean futures (cents/bushel). The most export-dependent US crop — Chinese demand and South American harvests are the swing factors.",
"Front-month CBOT soybean futures (ZS), daily settlement, cents per bushel. Source: Yahoo Finance ZS=F. Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red)."],
cmdty_wheat:["Wheat","Commodity price","commodities",2,"c/bu",0,null,null,null,null,null,false,
"Front-month CBOT soft red winter wheat futures (cents/bushel). Global supply shocks transmit directly to food inflation — the 2022 Ukraine invasion took it limit-up for days.",
"Front-month CBOT SRW wheat futures (ZW), daily settlement, cents per bushel. Source: Yahoo Finance ZW=F. Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red)."],
fx_eur:["EUR/USD","Major currencies","fx",2,"$/€",3,null,null,null,null,null,false,
"The euro–dollar exchange rate, quoted as dollars per euro — the world's most traded currency pair. Driven by the gap between ECB and Fed interest rates and by relative growth. A rising EUR/USD means a strengthening euro and weakening dollar; both tails of the 3-year range flag a stretched move.",
"Euro vs US dollar spot rate, dollars per euro. Source: Yahoo Finance EURUSD=X, daily. Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red)."],
fx_jpy:["USD/JPY","Major currencies","fx",2,"¥/$",1,null,null,null,null,null,false,
"The dollar–yen exchange rate, quoted as yen per dollar — higher means a weaker yen. Driven by the gap between Fed and Bank of Japan rates. The yen is the world's cheapest borrowing currency, so investors fund carry trades in it — borrowing yen to buy higher-yielding assets; sharp yen strength has accompanied the unwind of those trades (August 2024).",
"US dollar vs Japanese yen spot rate, yen per dollar. Source: Yahoo Finance JPY=X, daily. Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red)."],
fx_gbp:["GBP/USD","Major currencies","fx",2,"$/£",3,null,null,null,null,null,false,
"The pound–dollar exchange rate ('cable'), quoted as dollars per pound — around 1.3 means one pound buys 1.3 dollars. Driven by the gap between Bank of England and Fed rates and by UK fiscal credibility — stress in UK government bonds transmits directly to the currency (September 2022).",
"British pound vs US dollar spot rate, dollars per pound. Source: Yahoo Finance GBPUSD=X, daily (flipped 2026-06-11 from the inverted GBP=X pounds-per-dollar series, which the display had mislabeled). Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red)."],
vix:["VIX","Equity Volatility","equity",1,"index",1,17.9,23.9,17.2,19.5,15.0,false,
"The market's expected volatility of the S&P 500 over the next 30 days, derived from S&P 500 option prices, quoted in annualized terms. Below 15 = low expected movement; 20–30 = elevated uncertainty; above 30 has historically coincided with crisis episodes (2008, 2020, April 2025).",
"CBOE Volatility Index — computed model-free from a weighted strip of out-of-the-money SPX puts and calls (variance-swap replication). Source: CBOE via FRED VIXCLS, daily. <15 calm, 15–20 normal, 20–30 elevated, >30 crisis. Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red)."],
vxn:["VXN","Equity Volatility","equity",1,"index",1,32.4,22.8,28.7,17.9,21.1,false,
"The market's expected volatility of the Nasdaq-100 over the next 30 days, derived from Nasdaq-100 option prices, quoted in annualized terms. Structurally runs a few points above the VIX because the Nasdaq-100 is more concentrated in higher-volatility technology names. Below 18 = low expected movement; 25–35 = elevated uncertainty; above 35 has historically coincided with crisis episodes (2008, 2020, April 2025).",
"CBOE Nasdaq-100 Volatility Index — computed model-free from a weighted strip of out-of-the-money Nasdaq-100 (NDX) puts and calls (the same variance-swap replication methodology as the VIX, applied to the Nasdaq-100). Source: Yahoo Finance ^VXN, daily. <18 calm, 18–25 normal, 25–35 elevated, >35 crisis. Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red)."],
vix3m:["VIX3M","Equity Volatility","equity",2,"index",1,null,null,null,null,null,false,
"The market's expected volatility of the S&P 500 over the next three months, built the same way as the VIX but from ~93-day options. On its own it is a slower, steadier VIX; its value is as the far end of the volatility curve, which is what makes the VIX/VIX3M slope readable.",
"CBOE 3-Month Volatility Index — model-free variance-swap replication applied to a weighted strip of out-of-the-money SPX options with roughly 93 days to expiry. Source: Yahoo Finance ^VIX3M, daily, history from December 2007. Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red)."],
vix_ts:["VIX Term Structure","Equity Volatility","equity",1,"ratio",3,null,null,null,null,null,false,
"The 30-day VIX divided by the 3-month VIX3M — the slope of the volatility curve. Below 1 is contango: the market prices the next month as calmer than the next quarter, the normal state on roughly 85% of days. Above 1 is backwardation, near-dated fear, and it clusters in selloffs. The extremes matter in the opposite direction to intuition: the steepest contango readings have preceded S&P returns near half the normal rate, and backwardation has been the better entry.",
"Yahoo Finance ^VIX ÷ ^VIX3M, daily, from December 2007. Backtested 2026-08-17 over 33 independent episodes (42-trading-day separation, causal 5-year rolling percentile): at the 5th percentile or steeper the S&P returned +4.07% over six months against a +6.32% unconditional baseline and +9.52% over twelve against +12.94%, with the hit rate falling from 80% to 71%; drawdown frequency was statistically unchanged. Result holds in every sub-period and at every threshold from the 2nd to the 20th percentile. Pill state: trailing 3-year percentile, low-warns."],
gvz:["GVZ","Gold Volatility","commodities",2,"index",1,null,null,null,null,null,false,
"The market's expected volatility of gold over the next 30 days, derived from GLD option prices. Read next to the VIX rather than alone: gold vol running rich against equity vol says the hedging bid has moved out of the equity market and into metal.",
"CBOE Gold ETF Volatility Index — variance-swap replication applied to out-of-the-money GLD options. Source: Yahoo Finance ^GVZ, daily, history from June 2008. Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red)."],
ovx:["OVX","Oil Volatility","commodities",2,"index",1,null,null,null,null,null,false,
"The market's expected volatility of crude oil over the next 30 days, derived from USO option prices. Structurally runs well above the VIX — crude is a more volatile asset — so the informative reading is the OVX/VIX ratio rather than the level.",
"CBOE Crude Oil ETF Volatility Index — variance-swap replication applied to out-of-the-money USO options. Source: Yahoo Finance ^OVX, daily, history from May 2007. Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red)."],
hy_ig:["HY OAS","High-Yield Credit Spread","credit",1,"bps",0,205.0,268,245,280,220,false,
"What junk-rated companies pay to borrow over Treasuries — the market's price of credit risk. Under ~300bps lenders are relaxed; over 500 the funding window is closing for weak borrowers. Historically the single best stress gauge in credit.",
"ICE BofA US High Yield Index option-adjusted spread over the Treasury curve. Source: FRED BAMLH0A0HYM2 (×100 → bps) with a curated pre-2023 anchor splice (FRED's ICE BofA history was trimmed under license changes). Renamed from 'HY–IG Spread' 2026-05-28: the value is HY over Treasuries, not HY minus IG — the relative measure is tracked separately as HY vs IG Ratio. <300bps benign, 300–500 watch, >500 significant stress. Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red)."],
ig_oas:["IG OAS","Investment-Grade Credit Spread","credit",2,"bps",0,75.0,null,null,null,null,false,
"What blue-chip companies pay over Treasuries. High-quality credit barely moves — so when IG spreads widen meaningfully, stress has jumped from the junk tier into the core of the market.",
"ICE BofA US Corporate Index option-adjusted spread. Source: FRED BAMLC0A0CM (daily). <100bps benign, 100–150 watch, >200 investment-grade stress. One of the seven Layer-2 cycle-composite inputs read by the Macro Overview engine. Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red)."],
eq_cr_corr:["Equity-Credit Correlation","Risk-Off Synchronization","equity",1,"corr",2,0.92,0.61,0.55,0.50,0.40,false,
"The 63-trading-day rolling correlation between daily returns of the S&P 500 (SPY) and high-yield corporate bonds (HYG). It measures whether equities and credit are being driven by the same risk factor. Above 0.6, the two markets are selling off together — the joint-drawdown condition of systemic risk-off episodes; below 0.4, stress is confined to one market.",
"63-trading-day rolling Pearson correlation between SPY and HYG daily returns, computed in-house by MacroTilt from Yahoo daily prices. Pill state: trailing 3-year percentile, high-warns (Elevated 75th, Extreme 85th)."],
ust_10y:["10y yield","10-Year Treasury Yield","rates",1,"%",2,null,null,null,null,null,false,
"The yield on the 10-year US Treasury — the benchmark rate almost every asset in the world is priced from. Mortgages, corporate borrowing, and stock valuations all key off it. Rising yields tighten financial conditions and compress valuations; falling yields mean easing — or growth fear.",
"Nominal 10-year US Treasury par yield from the Treasury.gov daily par yield curve (same-day publication). Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red)."],
ust_30y:["30y yield","30-Year Treasury Yield","rates",1,"%",2,null,null,null,null,null,false,
"The yield on the 30-year US Treasury — the long bond. It is the cleanest read on what the market demands to fund the government for a generation, so it moves on term premium, deficits and issuance rather than on the Fed's next meeting. A 30y rising while the 2y sits still is a fiscal message, not a policy one.",
"Nominal 30-year US Treasury par yield from the Treasury.gov daily par yield curve (same-day publication). Our history starts 2006-02-09: the window begins in 2006 and Treasury had the bond discontinued until that February, so the series opens at the reissue. Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red)."],
ust_20y:["20y yield","20-Year Treasury Yield","rates",1,"%",2,null,null,null,null,null,false,
"The yield on the 20-year US Treasury. Reintroduced in May 2020 and the least liquid point on the curve, which is exactly why it is watched: it is where a strained long end shows strain first, and it is a monthly auction tenor.",
"Nominal 20-year US Treasury par yield from the Treasury.gov daily par yield curve (same-day publication). Our history starts 2006-01-03 with the window; the tenor's own 1987-1993 discontinuation predates it. Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red)."],
ust_2y:["2y yield","2-Year Treasury Yield","rates",1,"%",2,null,null,null,null,null,false,
"The market's live bet on where the Fed goes over the next two years. It moves ahead of the Fed: rising means tighter policy being priced in, falling means cuts coming.",
"Nominal 2-year US Treasury par yield from the Treasury.gov daily par yield curve (same-day publication) — the maturity most sensitive to Fed policy expectations. Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red)."],
sofr:["SOFR","Secured Overnight Financing Rate","rates",2,"%",2,null,null,null,null,null,false,
"The Secured Overnight Financing Rate — what it costs to borrow cash overnight against US Treasury collateral, and the reference rate for US dollar floating-rate loans, swaps and futures since LIBOR ended in June 2023. It trades inside or close to the Federal Reserve's policy range, so a step change marks a Fed move, and a jump above the range marks a shortage of cash in the repo market: on 17 September 2019 it printed 5.25% against a 2.00–2.25% range and the Fed began repo operations the same day.",
"The rate at which half of the day's overnight Treasury repo volume traded lower and half higher (a volume-weighted median) across tri-party, GCF and FICC-cleared bilateral repo. Calculated and published by the Federal Reserve Bank of New York at about 8:00 AM ET for the prior business day; no print on bond-market holidays. Source: New York Fed Markets Data API. History starts 2 April 2018, the rate's first day. Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red)."],
sofr_3m:["3M SOFR futures","3-Month SOFR Futures Rate","rates",1,"%",2,null,null,null,null,null,false,
"Where the market prices SOFR over the next three-month period, taken from CME 3-month SOFR futures: 100 minus the settlement price of the contract whose quarter has not started yet. It moves ahead of the Federal Reserve — the gap between this rate and overnight SOFR is the policy change priced for the coming quarter: above overnight SOFR means hikes are priced, below means cuts. It is the same contract the SOFR positioning row tracks.",
"100 minus the daily CME settlement price of the 3-month SOFR futures contract (SR3) whose reference quarter starts on the next third Wednesday of March, June, September or December. On that Wednesday the series moves to the following contract, so the reading steps to a later quarter; that session's change is marked as a roll, not a market move. Source: Massive, CME settlement prices. History starts December 2024, the depth of the feed, and grows from there. Pill state: percentile of the full stored history, two-sided (75th/25th amber, 85th/15th red)."],
yield_curve:["2-10 Spread","Yield Curve","rates",1,"bps",0,54.0,52,35,15,-20,false,
"The 10-year yield minus the 2-year. The market's most famous recession signal: below zero (inverted) has preceded nearly every US recession by 6–18 months. A steepening curve usually means the market is pricing recovery — or a Fed about to cut.",
"Computed as the 10-year minus 2-year nominal par yields, in basis points, from the Treasury.gov daily curve (migrated from FRED T10Y2Y on 2026-05-27; Treasury.gov is FRED's upstream publisher and posts same-day). Bear steepening (long-end selling off) can blur the recession signal. Pill state: percentile of the trailing 3-year range, low-warns — Elevated at the 25th percentile, Extreme at the 15th, so inversion territory drives amber/red."],
move:["MOVE Index","Rates Volatility","rates",2,"index",0,66.0,98,95,90,85,false,
"The bond market's VIX — how violently Treasury yields are expected to move over the next month. Treasuries are the world's collateral: when MOVE spikes, lenders pull back and risk gets cut across every asset class.",
"ICE BofA MOVE Index — weighted 1-month at-the-money OTC swaption implied volatility across 2y/5y/10y/30y Treasury tenors (20/20/40/20 weights). Source: Yahoo ^MOVE, with the pre-2006 window spliced per the locked engine spec. <80 normal, 80–120 elevated, >120 bond-market stress (SVB peak 198). Pill state: trailing 3-year percentile, high-warns (Elevated 75th, Extreme 85th)."],
anfci:["ANFCI","Chicago Fed Fin. Conditions","fincond",2,"z-score",2,-0.47,0.08,0.06,0.04,-0.05,false,
"The Chicago Fed's adjusted financial-conditions gauge — a weekly composite of 105 measures of credit, money-market, and leverage conditions. Financial conditions normally move with the economy, so the adjusted version strips out what the economy's current state would predict — isolating whether markets are tighter or looser than the economy itself justifies. Positive = markets are an independent headwind; negative = an independent tailwind. Has led real activity by one to two quarters.",
"Adjusted National Financial Conditions Index. The adjustment removes the component of financial conditions explained by current economic activity and inflation, leaving the markets-driven residual; quoted in standard-deviation units, zero = average. Source: FRED ANFCI, weekly (Wednesdays). Pill state: trailing 3-year percentile, high-warns (Elevated 75th, Extreme 85th)."],
stlfsi:["STLFSI","St. Louis Fed Stress Index","fincond",2,"index",2,-0.65,0.22,0.18,0.12,-0.10,false,
"The St. Louis Fed Financial Stress Index — a weekly composite of 18 yield, spread, and volatility series. Zero = average stress; above 1 = elevated; above 2.5 has only occurred in crises (2008, 2020). Faster-moving and noisier than ANFCI.",
"STLFSI4 — built from 18 weekly series (7 interest rates, 6 yield spreads, 5 volatility and other measures), combined statistically so the index captures their common stress component. Source: FRED STLFSI4, weekly. Pill state: trailing 3-year percentile, high-warns (Elevated 75th, Extreme 85th)."],
real_rates:["10-Year Real Yield","Real Interest Rates","rates",2,"%",2,1.9,1.90,1.75,1.85,1.50,false,
"What a 10-year Treasury pays after inflation — the true price of long-term money. Above ~1.5% bonds compete hard with stocks (growth especially); near zero, bonds offer no real return and money gets pushed into risk assets.",
"10-year constant-maturity TIPS yield from the Treasury.gov daily real-yield curve (migrated from FRED DFII10 on 2026-05-27 to capture same-day publication). Historical average ~0.5%; above 1.5% is restrictive and compresses equity valuations; sub-zero indicates financial repression. Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red)."],
sloos_ci:["C&I Lending Standards","Business Lending Standards","bank",2,"%",1,5.3,9.8,8.0,6.0,2.0,false,
"The Fed's quarterly survey of bank loan officers: the share tightening standards on business loans minus the share easing. Banks tighten before the economy rolls over — this leads credit trouble by one to two quarters.",
"Senior Loan Officer Opinion Survey — net % of banks tightening Commercial & Industrial loan standards (% tightening minus % easing), from a quarterly survey of ~75 domestic banks. Source: FRED DRTSCILM (large/mid firms). GFC peak 84%; >10% is the historical tightening signal; <0 = net easing. Pill state: trailing 3-year percentile, high-warns (Elevated 75th, Extreme 85th)."],
cape:["CAPE Shiller","Cyclically Adj. P/E Ratio","equity",2,"ratio",1,34.2,35.1,33.8,31.5,29.8,false,
"Shiller Cyclically Adjusted P/E — S&P 500 price divided by 10-year trailing inflation-adjusted earnings, smoothing cyclical earnings volatility. Source: Robert Shiller dataset via multpl.com; on days without a published reading, the last one is scaled by the S&P 500 close. MacroTilt Tier 2 equity valuation factor; long-run mean ~17, >25 rich, >30 very rich (1929, 2000, 2021, current). Weak short-term timing tool, strong 10-year forward-return predictor.",
""],
erp:["Equity risk premium","Equity Risk Premium","equity",2,"%",2,null,null,null,null,null,false,
"The S&P 500 cyclically adjusted earnings yield (1/CAPE) minus the 10-year Treasury yield — the extra return stocks are priced to deliver over bonds. Source: derived in-house as 1/CAPE − DGS10 (Shiller CAPE + FRED 10-year yield, monthly). MacroTilt Tier 2 equity valuation factor; near zero or negative means stocks offer little or no compensation for their risk versus Treasuries (rich valuation), while a wide premium signals cheap equities relative to bonds.",
""],
ism:["Manufacturing activity","Manufacturing Activity Index","labor",2,"index",1,52.7,52.4,52.6,49.8,47.9,false,
"ISM Manufacturing Purchasing Managers Index — diffusion index of 5 subcomponents (New Orders, Production, Employment, Supplier Deliveries, Inventories), each 20%-weighted; >50 = expansion, <50 = contraction. Source: Institute for Supply Management (monthly, first business day). MacroTilt Tier 2 growth factor; <45 has preceded every recession since 1970 except 1967, 50–55 neutral growth, >55 strong cyclical upturn.",
""],
copper_gold:["Copper-to-gold ratio","Real Economy vs. Safe Haven","labor",2,"ratio",3,0.126,0.098,0.108,0.112,0.152,true,
"Ratio of front-month COMEX copper futures to COMEX gold futures. Copper is a growth-sensitive industrial metal; gold is a safe-haven store of value — the ratio captures real-economy risk appetite. Source: CME Group (HG1, GC1; daily). MacroTilt Tier 2 growth factor; historical mean ~0.20, falling ratio signals growth pessimism, rising indicates cyclical recovery.",
""],
bkx_spx:["Banks vs market","Bank vs. Market Strength","bank",2,"ratio",3,0.09,0.086,0.103,0.097,0.090,false,
"KBW Bank Index relative to S&P 500 — measures whether banks are leading or lagging the broad market. Source: Nasdaq (KBE ETF) and S&P Dow Jones Indices (SPX/SPY), daily. MacroTilt Tier 2 bank factor; banks have traded at a persistent structural discount since the GFC. Sharp breakdown precedes banking-sector stress — SVB collapse (March 2023) was preceded by a BKX/SPX breakdown.",
""],
bank_unreal:["Bank unrealized losses","AFS+HTM Losses / Tier 1","bank",2,"% T1",1,19.9,19.5,20.8,22.1,18.5,true,
"Aggregate unrealized securities losses at FDIC-insured banks (AFS + HTM portfolios) expressed as % of Tier 1 regulatory capital. Source: FDIC Quarterly Banking Profile (Call Reports, RCON4223 + RCON1350, ~60-day lag). MacroTilt Tier 2 bank factor; SVB was at 104% before failure. Aggregate >20% indicates persistent rate-risk pressure with no margin for duration mismatches.",
""],
credit_3y:["Three-year credit growth","3-Year Bank Credit Expansion","bank",2,"% 3yr",1,4.5,11.8,12.5,13.2,12.8,true,
"3-year cumulative growth in total bank credit (loans + securities) — measures buildup of system-wide credit fragility over a cycle. Computed as TOTBKCR_t / TOTBKCR_t−156w − 1. Source: FRED TOTBKCR (H.8 release, weekly). MacroTilt Tier 2 bank factor; >12% signals credit-boom fragility that historically precedes crises, <5% indicates tight credit and reduced economic dynamism.",
""],
term_premium:["Term Premium","10-Year Term Premium","rates",3,"bps",0,65.0,55,45,35,20,false,
"The extra yield investors demand for locking money up ten years instead of rolling short-term bills. It rises on deficit and inflation worry — structural pressure on long bonds that tightens conditions no matter what the Fed does.",
"Kim–Wright 10-year Treasury term premium — the Fed Board's affine term-structure-model estimate (Kim & Wright 2005), published weekly. Deeply negative through the QE era. Pill state: trailing 3-year percentile, high-warns (Elevated 75th, Extreme 85th)."],
cmdi:["Corporate bond distress","Corp Bond Market Distress","credit",3,"index",2,0.03,0.38,0.30,0.25,0.12,false,
"A weekly gauge of how well the US corporate bond market is functioning, combined into one number from 0 to 1. Higher means more strain.",
"The New York Fed's Corporate Bond Market Distress Index (Market CMDI), which combines primary- and secondary-market measures across investment-grade and high-yield bonds into a single 0–1 reading. Weekly (Friday) data since 2005, published by the New York Fed around the last Wednesday of each month. Source: Federal Reserve Bank of New York, Market CMDI workbook. Higher = more strain. Pill state: percentile of the FULL history since 2005, not the site's usual trailing 3 years — the last three years were unusually calm for corporate bonds, so a 3-year rank called the series' long-run median strained. High-warns (Elevated 75th, Extreme 85th)."],
loan_syn:["HY Yield","High Yield Effective Yield","credit",3,"%",2,6.74,7.45,7.0,6.5,6.2,false,
"The all-in yield junk-rated borrowers actually pay to refinance. Above ~7%, issuers with near-term maturities get squeezed; above 10%, the refinancing window is effectively shut.",
"ICE BofA US High Yield Index effective yield — the weighted all-in yield of the BB/B/CCC universe; a proxy for leveraged-finance funding costs (not a true leveraged-loan series). Source: FRED BAMLH0A0HYM2EY (daily). 4–5% loose, >7% squeezes near-term maturities, >10% refinancing crisis. Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red)."],
usd:["Dollar Index (DXY)","Major currencies","fx",3,"index",1,98.3,101.0,102.5,101.8,101.0,false,
"The ICE Dollar Index — the dollar measured against six major currencies (euro 57.6%, yen 13.6%, pound 11.9%, plus the Canadian dollar, krona, and franc). A strong dollar tightens global financial conditions: dollar debt abroad gets costlier to service, and emerging markets and commodities come under pressure. Sustained readings above ~105 have historically been meaningfully tight.",
"ICE US Dollar Index (DXY), daily. Source: Yahoo DX-Y.NYB (migrated from FRED's broad dollar index 2026-04-24 — that series lagged 7 days on a different scale). >105 meaningfully tight, sustained >110 disorderly strength. Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red)."],
cpff:["CP Spread","Commercial paper vs Fed funds","credit",3,"bps",0,18.0,14,12,10,8,false,
"What top-tier companies pay for 3-month IOUs versus the Fed's rate — the corporate world's short-term cash thermometer. Under 20bps nobody's worried; spikes mean treasurers are scrambling (COVID peaked at 65, the GFC at 280).",
"3-month AA financial commercial paper yield minus the effective Fed Funds rate, computed as DCPF3M − DFF. Source: FRED (Federal Reserve Board, daily). <20bps normal, 20–50 elevated, >50 funding stress (COVID peak 65bps, GFC peak 280bps). Pill state: trailing 3-year percentile, high-warns (Elevated 75th, Extreme 85th)."],
skew:["SKEW Index","Options-Implied Tail Risk","equity",3,"index",0,141.0,141,138,135,130,false,
"Measures the relative price of far out-of-the-money S&P 500 puts versus at-the-money options — the implied probability the options market assigns to a decline of two or more standard deviations. 100 = no tail premium; above ~140 = elevated demand for crash protection. Elevated SKEW alongside low VIX = tail-hedging demand without broad volatility repricing.",
"CBOE SKEW Index — extracts the implied probability of a 2+ standard-deviation S&P 500 decline from the relative pricing of far out-of-the-money SPX puts versus at-the-money options. Source: CBOE, daily (via Yahoo ^SKEW). 100 = lognormal baseline; sustained >150 = aggressive tail-hedge bid. Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red)."],
sloos_cre:["CRE Lending Standards","CRE Lending Standards","bank",3,"%",1,8.9,18.3,15.0,12.0,8.0,false,
"The same Fed survey, for commercial real estate. Office and retail are the pressure points — above 20% net tightening is a credit drought for property borrowers.",
"Senior Loan Officer Opinion Survey — net % of banks tightening commercial real estate loan standards (weighted average across construction, multifamily, and nonfarm-nonresidential). Source: FRED DRTSCLCC, quarterly. >20% flags a meaningful credit drought; <0 = net easing. Pill state: trailing 3-year percentile, high-warns (Elevated 75th, Extreme 85th)."],
bank_credit:["Bank Credit Growth","YoY Bank Credit Growth","bank",3,"% YoY",1,6.7,3.4,3.8,4.2,5.0,false,
"How fast total bank lending is growing year over year — the economy's credit fuel line. ~6.5% is normal; under 3% means tightening is biting; outright contraction has only happened in 2009 and 2020.",
"Year-over-year growth of total bank credit (loans + securities) at US commercial banks: TOTBKCR_t / TOTBKCR_t−52w − 1. Source: FRED TOTBKCR (H.8 weekly release). Historical average ~6.5%. Pill state: trailing 3-year percentile, low-warns (Elevated 25th, Extreme 15th) — slowing credit is the warning."],
unrate:["Unemployment rate","Unemployment Rate (U-3)","labor",1,"%",1,null,null,null,null,null,false,
"The share of the labor force unemployed and actively looking (U-3), from the monthly survey of households. A rise of half a point from its cycle low has coincided with every postwar recession (the Sahm rule); the pill warns as it climbs its 3-year range.",
"U-3 unemployment rate, seasonally adjusted. Source: FRED UNRATE (Bureau of Labor Statistics, monthly). Pill state: trailing 3-year percentile, high-warns (Elevated 75th, Extreme 85th)."],
payrolls:["Nonfarm payrolls","Nonfarm Payrolls — monthly change","labor",1,"K",0,null,null,null,null,null,false,
"The monthly change in US jobs, from the survey of employers — the most market-moving data release on the calendar. Sustained prints under 100K signal stalling labor demand; negative prints have historically occurred only around recessions. Pill warns at the low end.",
"Month-over-month change in total nonfarm payroll employment, seasonally adjusted. Source: FRED PAYEMS (Bureau of Labor Statistics, monthly), first difference. Pill state: trailing 3-year percentile, low-warns (Elevated 25th, Extreme 15th)."],
jobless:["Jobless claims","Weekly Jobless Claims","labor",3,"K",0,207.0,224,215,210,208,false,
"Weekly initial unemployment-insurance filings — the most timely labor indicator, released every Thursday. 200–250K is healthy churn; a sustained climb above 300K has historically marked recession onset; 2008 and 2020 peaked above 600K.",
"Initial claims, seasonally adjusted. Source: FRED ICSA (US Department of Labor, weekly, Thursdays). Pill state: trailing 3-year percentile, high-warns (Elevated 75th, Extreme 85th)."],
jolts_quits:["JOLTS Quits","Voluntary Quit Rate","labor",3,"%",1,1.9,2.3,2.35,2.45,2.55,false,
"The share of workers voluntarily quitting their jobs each month. Workers quit when confident of finding better pay, so falling quits mean weakening labor demand and cooling wage pressure. Post-2000 average ~2.1%; below 2% is soft; below 1.5% has been recessionary. Pill warns at the low end.",
"Quits as a percentage of total nonfarm employment. Source: FRED JTSQUR (BLS Job Openings and Labor Turnover Survey, monthly, ~1-month lag). Pill state: trailing 3-year percentile, low-warns (Elevated 25th, Extreme 15th)."],
// ─── 8 NEW SERIES (2026-04-24) — Senior-Quant-validated; data populated at
//     runtime from public/indicator_history.json. Hardcoded m1/m3/m6/m12 left
//     null; UI computes them from real history. cur seeded as null → live.
m2_yoy:["M2 Money Supply","M2 Money Stock YoY Growth","fincond",1,"% YoY",2,null,null,null,null,null,false,
"Year-over-year growth in M2 — the nation's cash, checking, savings, and money-market balances. Growth above ~7% has historically accompanied loose conditions and rising asset valuations (2020–21); contraction is rare and tight — 2022–23 was the first since the 1930s. Pill flags the high tail: exceptionally fast money growth.",
"M2 money stock, year-over-year % change. Source: FRED M2SL (monthly). Pill state: trailing 3-year percentile, high-warns (Elevated 75th, Extreme 85th)."],
fed_bs:["Fed Balance Sheet","Fed Total Assets YoY Change","fincond",2,"% YoY",1,null,null,null,null,null,false,
"Year-over-year change in the Fed's total assets — the headline gauge of QE versus QT: the Fed buying bonds and adding liquidity, versus letting them run off and draining it. Positive = expansion; negative = drain. Pill warns at the low end (aggressive runoff).",
"Fed total assets, year-over-year % change. Source: FRED WALCL (weekly). Pill state: trailing 3-year percentile, low-warns (Elevated 25th, Extreme 15th)."],
rrp:["Reverse Repo","Overnight Reverse Repo Take-Up","fincond",2,"$bn",0,null,null,null,null,null,false,
"Cash parked overnight at the Fed's reverse-repo facility by money-market funds. High balances mean excess liquidity sitting idle at the Fed; the 2023–24 drain from $2.5T to near zero removed that buffer, so further liquidity pressure now hits bank reserves directly.",
"Overnight reverse-repo take-up, in $bn. Source: FRED RRPONTSYD (daily). Pill state: trailing 3-year percentile, high-warns (Elevated 75th, Extreme 85th)."],
bank_reserves:["Bank Reserves","Reserve Balances at the Fed","bank",2,"$bn",0,null,null,null,null,null,false,
"Cash banks park at the Fed — the system's liquidity floor. The Fed has signaled ~$3T is the comfortable minimum; sustained moves below strain funding markets (the 2019 repo blowup started here).",
"Total reserve balances held by depository institutions at the Fed. Source: FRED WRESBAL (weekly, shown in $bn). Pill state: trailing 3-year percentile, low-warns (Elevated 25th, Extreme 15th) — draining reserves is the warning."],
tga:["Treasury General Account","Treasury Cash at the Fed","fincond",2,"$bn",0,null,null,null,null,null,false,
"The Treasury's checking account at the Fed. When the Treasury rebuilds this account (after debt-ceiling resolutions or heavy bond issuance), cash is pulled out of the banking system — a mechanical liquidity drain. When it spends the account down, liquidity flows back in. Pill warns high: a large rebuild underway.",
"Treasury General Account balance, in $bn. Source: FRED WTREGEN (weekly). Pill state: trailing 3-year percentile, high-warns (Elevated 75th, Extreme 85th)."],
breakeven_10y:["10-Year Breakeven","10-Year Inflation Breakeven","rates",2,"%",2,null,null,null,null,null,false,
"The bond market's bet on average inflation over the next decade. Anchored near 2–2.5% means the Fed has credibility; above 3% the market doubts it; below 1.5% it's pricing a hard landing.",
"Nominal 10Y Treasury yield minus 10Y TIPS real yield, computed in-house from the two same-day Treasury.gov curves (migrated from FRED T10YIE on 2026-05-27 — T10YIE is itself just that subtraction, published a day later). Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red)."],
cfnai:["CFNAI","Chicago Fed National Activity Index","labor",1,"index",2,null,null,null,null,null,false,
"The Chicago Fed National Activity Index — a monthly composite of 85 measures of production, employment, consumption, and sales. Zero = the economy growing at trend; below zero = below trend. This is the noisy monthly print — the 3-month average (the next pill) is the Fed's preferred read.",
"85-component monthly composite covering production, employment, personal consumption/housing, and sales/orders/inventories. Source: FRED CFNAI (monthly). Pill state: trailing 3-year percentile, low-warns (Elevated 25th, Extreme 15th)."],
cfnai_3ma:["CFNAI (3M Avg)","CFNAI 3-Month Moving Average","labor",1,"index",2,null,null,null,null,null,false,
"The 3-month moving average of CFNAI — the Chicago Fed's preferred smoothing of its national activity index. Sustained readings below −0.7 have historically marked active recessions; above zero = above-trend growth.",
"3-month rolling mean of CFNAI, computed in-house from FRED CFNAI (monthly). Pill state: trailing 3-year percentile, low-warns (Elevated 25th, Extreme 15th)."],
hy_ig_etf:["HY vs IG Ratio","LQD ÷ HYG Price Ratio","credit",2,"ratio",4,null,null,null,null,null,false,
"Quality bond prices relative to junk. A rising ratio means junk is underperforming quality — credit stress building from the bottom up. A live market cross-check on the official spread series.",
"LQD (investment-grade corporate bond ETF) price divided by HYG (high-yield ETF), from Yahoo daily closes — a market-price proxy that backfills 2007–2023 where FRED's ICE BofA OAS history is licensed out. Reference only — never substitutes for the FRED OAS series in composite math. Pill state: trailing 3-year percentile, two-sided (75th/25th amber, 85th/15th red)."],
spx_above_50ema:["S&P 500 Breadth (50d)","S&P 500 Breadth \u00b7 50-day EMA","equity",1,"%",1,null,null,null,null,null,false,
"The percentage of S&P 500 members trading above their own 50-day exponential moving average, computed daily across the full membership. Measures how broadly the short-term trend is shared rather than driven by a few large names. Below 20% has historically coincided with short-term selling exhaustion; above 80% with overextension; 40–60% is typical mid-trend.",
"Membership = live SSGA SPY holdings (~500 names); each member's 50-day EMA computed from Polygon end-of-day closes; value = % of members closing above their EMA. Computed in-house daily. Pill state: trailing 3-year percentile, low-warns (Elevated 25th, Extreme 15th) — narrow breadth is the warning."],
spx_above_200ema:["S&P 500 Breadth (200d)","S&P 500 Breadth \u00b7 200-day EMA","equity",1,"%",1,null,null,null,null,null,false,
"The percentage of S&P 500 members above their 200-day exponential moving average — the long-term trend-participation rate. Below 40%, most member stocks are in downtrends regardless of the cap-weighted index level; above 60% indicates broad participation in the uptrend.",
"Membership = live SSGA SPY holdings (~500 names); each member's 200-day EMA computed from Polygon end-of-day closes; value = % of members closing above their EMA. Computed in-house daily. Pill state: trailing 3-year percentile, low-warns (Elevated 25th, Extreme 15th) — narrow breadth is the warning."],
ndx_above_50ema:["Nasdaq Breadth (50d)","Nasdaq-100 Breadth \u00b7 50-day EMA","equity",1,"%",1,null,null,null,null,null,false,
"The percentage of Nasdaq-100 members trading above their own 50-day exponential moving average, computed daily across the full membership. Same construction as the S&P 500 version, applied to the 100-name index. Below 20% has historically coincided with short-term selling exhaustion; above 80% with overextension.",
"Membership = Invesco QQQ holdings (~100 names; Wikipedia constituents fallback); each member's 50-day EMA computed from Polygon end-of-day closes. History begins 2026 — limited by stored price depth; the ranking window grows daily toward the full 3 years. Pill state: trailing percentile of the available window, low-warns (Elevated 25th, Extreme 15th)."],
ndx_above_200ema:["Nasdaq Breadth (200d)","Nasdaq-100 Breadth \u00b7 200-day EMA","equity",1,"%",1,null,null,null,null,null,false,
"The percentage of Nasdaq-100 members above their 200-day exponential moving average — the long-term trend-participation rate for the 100-name index. Below 40%, most members are in downtrends regardless of the index level; above 60% indicates broad participation.",
"Membership = Invesco QQQ holdings (~100 names; Wikipedia constituents fallback); each member's 200-day EMA computed from Polygon end-of-day closes. History begins 2026 — limited by stored price depth; the ranking window grows daily toward the full 3 years. Pill state: trailing percentile of the available window, low-warns (Elevated 25th, Extreme 15th)."],
};

/* ── Which tail is the warning? ────────────────────────────────────────────
   Joe, 2026-09-03, on equity risk premium sitting at the 0th percentile and
   the tile calling it calm: "yes please fix."

   Until now `direction` came from whatever the history JSON happened to carry
   in stats.direction, and defaulted to 'hw' (high warns) when it carried
   nothing — which was nearly always. So EVERY indicator whose warning lives at
   the LOW end was silently unflagged: equity risk premium at its 3-year floor,
   breadth collapsing, payrolls missing, jobless quits drying up, bank reserves
   draining, 2s10s inverting. A default is not a decision, and this one had
   been making 64 decisions unreviewed.

   Direction now lives HERE — version-controlled, reviewable, one line each —
   and overrides the feed. scripts/check_directions.mjs fails the build if any
   registry id is missing an entry, so a new indicator cannot inherit a silent
   default again.

     'hw' — only a HIGH reading is a warning
     'lw' — only a LOW reading is a warning
     'bw' — both tails are notable (a stretched level in either direction)

   The test for 'bw' is whether a PM acts on both tails. A commodity price, an
   FX rate and a credit spread are all worth a look at either extreme. An
   unemployment rate is not.                                                */
export const DIRECTION = {
  // ── prices: both tails are a stretched level ──
  cmdty_gold:'bw', cmdty_silver:'bw', cmdty_copper:'bw', cmdty_uranium:'bw',
  cmdty_oil:'bw', cmdty_brent:'bw', cmdty_natgas:'bw',
  cmdty_ttf:'bw', cmdty_gasoline:'bw', cmdty_heatoil:'bw', cmdty_platinum:'bw',
  cmdty_corn:'bw', cmdty_soybeans:'bw', cmdty_wheat:'bw',
  fx_eur:'bw', fx_jpy:'bw', fx_gbp:'bw', usd:'bw',

  // ── volatility: high = stress, low = complacency. Both are positions. ──
  vix:'bw', vxn:'bw', vix3m:'bw', gvz:'bw', ovx:'bw', skew:'bw',
  move:'hw',            // the engine's own de-risk trigger; only the high end trades
  vix_ts:'hw',          // VIX/VIX3M — inversion is the warning, contango is normal
  eq_cr_corr:'hw',      // high correlation = the hedge stopped working

  // ── equities ──
  cape:'hw',            // expensive is the warning; cheap is an opportunity
  erp:'lw',            // LOW equity risk premium = stocks dear vs bonds  ← Joe, 2026-09-03
  spx_above_50ema:'lw', spx_above_200ema:'lw',   // narrow breadth is the warning
  ndx_above_50ema:'lw', ndx_above_200ema:'lw',

  // ── rates ──
  ust_2y:'bw', ust_10y:'bw', ust_20y:'bw', ust_30y:'bw', sofr:'bw', sofr_3m:'bw',
  real_rates:'bw', breakeven_10y:'bw',
  yield_curve:'lw',     // inversion is the warning
  term_premium:'hw',

  // ── credit ──
  hy_ig:'bw', ig_oas:'bw', loan_syn:'bw', hy_ig_etf:'bw',
  cmdi:'hw', cpff:'hw',
  sloos_ci:'hw', sloos_cre:'hw',        // net % TIGHTENING
  bank_credit:'bw', credit_3y:'bw',
  bank_reserves:'lw', bank_unreal:'hw', bkx_spx:'lw',

  // ── financial conditions & economy ──
  anfci:'hw', stlfsi:'hw',              // higher = tighter
  ism:'lw', copper_gold:'lw', cfnai:'lw', cfnai_3ma:'lw',
  unrate:'hw', jobless:'hw',
  payrolls:'lw', jolts_quits:'lw',
  m2_yoy:'bw', fed_bs:'bw',
  rrp:'lw',                             // a drained buffer is the warning
  tga:'hw',                             // a full TGA is cash out of the system
};

/* ── What does each tail MEAN? ─────────────────────────────────────────────
   Joe, 2026-09-03: "But HY OAS is 3rd — super low, and we're calling that
   stretched? I'm not sure if I'm thinking about this correctly?" ... then:
   "expensive vs. cheap might be the right nomenclature?"

   He was right about the ambiguity and half-right about the fix. "Stretched"
   correctly means AT A TAIL — HY OAS at 265bp is as little as you have been
   paid to own credit risk in three years, which is a position, not a non-
   event. What was missing is WHICH tail, and a red badge implying stress on
   an indicator that is the opposite of stressed.

   Expensive/cheap is the right pair for anything with a PRICE — vol, credit
   spreads, commodities, equity valuation. It is meaningless for unemployment,
   payrolls, breadth, bank reserves or lending standards, which have no price.
   So each indicator declares its OWN two words: [what the LOW tail means,
   what the HIGH tail means]. The row prints the word when the indicator is
   flagged, so colour is free to mean severity alone — red extreme, amber
   elevated — with no fourth hue to learn.                                  */
export const TAILS = {
  // ── priced: expensive / cheap ──
  vix:['cheap','expensive'], vxn:['cheap','expensive'], vix3m:['cheap','expensive'],
  gvz:['cheap','expensive'], ovx:['cheap','expensive'], skew:['cheap','expensive'],
  cape:['cheap','expensive'],
  erp:['expensive','cheap'],              // a LOW equity risk premium = dear stocks
  hy_ig:['expensive','cheap'],            // a TIGHT spread = dear credit
  ig_oas:['expensive','cheap'],
  loan_syn:['expensive','cheap'],         // low yield = dear
  cmdty_gold:['cheap','expensive'], cmdty_silver:['cheap','expensive'],
  cmdty_copper:['cheap','expensive'], cmdty_uranium:['cheap','expensive'],
  cmdty_oil:['cheap','expensive'], cmdty_brent:['cheap','expensive'],
  cmdty_natgas:['cheap','expensive'], cmdty_corn:['cheap','expensive'],
  cmdty_ttf:['cheap','expensive'], cmdty_gasoline:['cheap','expensive'],
  cmdty_heatoil:['cheap','expensive'], cmdty_platinum:['cheap','expensive'],
  cmdty_soybeans:['cheap','expensive'], cmdty_wheat:['cheap','expensive'],

  // ── rates: a yield is not "expensive", it is high or low ──
  ust_2y:['low','high'], ust_10y:['low','high'], ust_20y:['low','high'], ust_30y:['low','high'],
  sofr:['low','high'], sofr_3m:['low','high'],
  real_rates:['low','high'], term_premium:['low','high'],
  breakeven_10y:['low','high'],         // 2.15% priced inflation is low, not "deflation" (2026-11-30)
  yield_curve:['inverted','steep'],
  move:['calm','volatile'],
  vix_ts:['contango','inverted'],
  eq_cr_corr:['diversified','correlated'],
  hy_ig_etf:['risk-on','risk-off'],       // LQD÷HYG LOW = junk outperforming quality = risk-on (labels were inverted until 2026-11-02)

  // ── FX: strong / weak, named so the direction cannot be misread ──
  fx_eur:['weak EUR','strong EUR'], fx_gbp:['weak GBP','strong GBP'],
  fx_jpy:['strong JPY','weak JPY'],       // USD/JPY higher = weaker yen
  usd:['weak USD','strong USD'],

  // ── activity: strong / weak ──
  ism:['contracting','expanding'],
  copper_gold:['defensive','cyclical'],
  cfnai:['below trend','above trend'], cfnai_3ma:['below trend','above trend'],
  unrate:['low','high'], jobless:['low','elevated'],
  payrolls:['weak','strong'], jolts_quits:['weak','strong'],
  spx_above_50ema:['narrow','broad'], spx_above_200ema:['narrow','broad'],
  ndx_above_50ema:['narrow','broad'], ndx_above_200ema:['narrow','broad'],

  // ── liquidity & credit availability: ample / tight ──
  m2_yoy:['contracting','surging'], fed_bs:['shrinking','expanding'],
  rrp:['drained','ample'], tga:['drained','full'],
  bank_reserves:['scarce','ample'],
  sloos_ci:['loose','tight'], sloos_cre:['loose','tight'],
  bank_credit:['contracting','booming'], credit_3y:['contracting','booming'],
  bank_unreal:['small','large'], bkx_spx:['lagging','leading'],
  anfci:['loose','tight'], stlfsi:['loose','tight'],
  cmdi:['calm','strained'], cpff:['calm','strained'],
};

// A tail word that names a FACT with a hard line is only printed when the
// reading is on the right side of that line (health sweep 2026-11-30: the VIX
// term structure read 0.9996 — VIX 23.81 under VIX3M 23.82, still contango —
// and the row said INVERTED because the ratio sat at its 92nd percentile).
// A percentile says how unusual a reading is; it cannot make 0.9996 above 1
// or a +25bp curve below zero. On the wrong side of the line the row reads
// "flat" — unusual for its range, but not the thing the word claims.
// Each entry: [the test the word needs, the word used when the test fails].
const TAIL_FACT_LINES = {
  yield_curve: { low: [(v) => v < 0, 'flat'] },                       // 'inverted' = 2s10s below zero
  vix_ts: { low: [(v) => v < 1, 'flat'], high: [(v) => v > 1, 'flat'] },  // contango < 1 < inverted
  ism: { low: [(v) => v < 50, 'soft'], high: [(v) => v > 50, 'firm'] },   // 50 divides contraction from expansion
  cfnai: { low: [(v) => v < 0, 'soft'], high: [(v) => v > 0, 'firm'] },   // 0 = trend growth
  cfnai_3ma: { low: [(v) => v < 0, 'soft'], high: [(v) => v > 0, 'firm'] },
  m2_yoy: { low: [(v) => v < 0, 'slowing'] },                         // 'contracting' = falling year on year
  bank_credit: { low: [(v) => v < 0, 'slowing'] },
  credit_3y: { low: [(v) => v < 0, 'slowing'] },
  fed_bs: { low: [(v) => v < 0, 'slowing'] },
};
export function tailWord(id, pct, value) {
  const words = TAILS[id];
  if (!words || pct == null) return null;
  const side = pct <= 50 ? 'low' : 'high';
  const word = side === 'low' ? words[0] : words[1];
  const line = TAIL_FACT_LINES[id]?.[side];
  if (line && Number.isFinite(value) && !line[0](value)) return line[1];
  return word;
}
