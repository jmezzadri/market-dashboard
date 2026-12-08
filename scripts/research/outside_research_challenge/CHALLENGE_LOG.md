# Outside research — challenge log

**What this is.** Joe, 2026-10-02: *"I don't want to publish this as COMPETING
RESEARCH. I want it to improve our research and trade ideas. I want you to
challenge yourself with their analysis. Not simply look at their calls vs ours
and run a comparison."*

So this is not a digest of somebody else's views. It is a record of what
reading them made us TEST about our own work, what the test found, and what we
changed. Newest entry first. Internal: nothing here is served on the site,
named in the brief, or cited in a note. A post's ideas are restated in our own
words and never copied.

**Every entry answers five things:** what their work does that ours does not ·
the question that puts to us · the test, on our data · the result, with its
baseline · what changed in MacroTilt. An entry with no test is not an entry.

Procedure: `PLAYBOOK.md`. Posts already read: `processed_posts.json`.

---

## 2026-12-08 - the street is overweight banks for 2027; the bond market's own signal says banks trail

Two public posts since Dec 1 (Dec 6, topic list only; Dec 7, read through a
summarising fetch), three newsletter issues, two bank research pieces and a
dozen web sources read for the consensus (`letters_read.json`). Nothing new
from Praetorian or Greenhaven Road. The two public posts of Nov 13-14 are
still unread.

**What their work does that ours does not.** The Dec 7 post sits mostly in
cash and waits for the Fed, on the view that the policy rate, not earnings,
decides the next leg; the bank and broker outlooks read the same quarter the
other way - bank fundamentals intact, net interest income rising, financials
an overweight for 2027 - and explain the 11% fall in bank stocks as rates
being "traded as sell financials". Neither side measures the state of the
bond market itself. We had sector tests after a jump in the 10-year yield
(Oct 9) but had never split that jump into its two parts: real yield and
inflation expectations.

**The question that puts to us.** When the 10-year real yield jumps while the
10-year breakeven falls - tighter money that the market reads as slower
growth, which is this quarter (+0.47 and -0.23) - do banks beat the index, as
the overweight calls need, or trail it?

**The test.** `real_yield_breakeven_banks_test.py`, output
`results_2026-12-08.txt`. Signal: real yield up 0.40 or more over 63 sessions
with the breakeven down 0.15 or more; cases 126 sessions apart (7 complete,
2008-2022; an eighth began Jul 16, 2026 and fired again Nov 20); KBE minus SPY
over 126 and 63 sessions against every start; KRE and XLF as neighbours;
eight threshold pairs; the pair replayed with stops of 6% to 12%; entries
5 to 21 sessions late.

**The result.** Banks trail. KBE lagged SPY over the next six months in 6 of
7 cases, average -10.8 points, median -8.2, against -1.4 from any start (KRE
-9.1, XLF -7.2, each 6 of 7; three months: 8 of 10, -4.8). Negative and below
baseline at every threshold tried and in both halves; late entry costs
little. The pair with a 10% stop: +11.2% average, +8.0% median, stop hit once.
The one miss is the 2013 taper. The average needs 2008 (-27): without it,
about -8. In the open case banks are already 10.9 points behind after 100
sessions.

**What changed in MacroTilt.** (1) No note: the typical case is 8 points
against a 10-point bar for six months, and the Dec 8 entry is 100 sessions
into the Jul 16 episode; only the 2022 cycle tests a second entry inside one
episode. Drawn as the day's research chart. (2) Any long-banks candidate
while this state holds must answer this test in its `other_side`. (3) The same signal lifted gold miners
(+10.1% over three months against +3.3%, 10 cases) but the size moves with
the threshold - not usable yet. (4) Also killed today, for the record: crude
tanker owners into February results (consensus already equals what company
bookings imply), Cameco (its own price table caps 2027 realized prices near
$70 whatever spot does), refiners after a 40% fall in the diesel margin (the
result is the two 2020 cases).

### Not yet tested - carried to the next read

- Implied volatility minus 21-day realized below -10 with the front of the
  curve flat (first two months within half a point): S&P 500 over the next
  5, 10 and 21 sessions against any start. (from the Dec 6 topic list;
  replaces the Nov 29 version)
- Single junk bonds gapping inside a calm index: share of a high-yield fund's
  largest holdings down more than 3% in a week while the index spread's
  60-session range is in its lowest tenth - what follows for HYG and the
  S&P 500 over 20 and 60 sessions? (from the Dec 6-7 web read)
- Silver with speculators at a three-year low and Shanghai 10% over Western
  spot: needs the full CFTC record for silver added to `fetch_cot.py`.
- Banks after the real-yield signal, entered at a SECOND firing inside one
  episode: does a 63-session spacing hold outside 2022 once more cases exist?
- Everything still listed under 2026-12-01 below is carried unchanged.

---

## 2026-12-01 — back at the 200-day from below after a 10% correction: a place to sell, to buy, or neither? And a copper rebound that turned out to be a dollar call

Two public posts since Nov 24 (Nov 28 and Nov 30, read through a summarising
fetch), three newsletter issues and a prime-brokerage email read for the
consensus (`letters_read.json`). A volatility brief of Nov 29 is gated and was
not read. The two public posts of Nov 13-14 are still unread. Nothing from
Praetorian or Greenhaven Road.

**What their work does that ours does not.** The Nov 30 post refuses to buy a
low on positioning alone: fast-money exposure can be at a five-year low and it
still waits for trend and regime measures to turn, and it is mostly in cash
while the street's 2027 targets sit 12-20% above the index. The Nov 28 post
trades chart patterns to a measured-move target and trims as price nears it.
We test levels of panic and the size of a fall; we had never tested the spot
the S&P 500 is at this morning - 0.1% under its 200-day average after a 6%
bounce from a 10% correction - nor asked whether any of our "after a big
fall" results depends on a second variable the way their regime filter says.

**The question that puts to us.** (A) When the S&P 500 gets back to within 1%
of its 200-day from below after a 10% correction and a 4%+ bounce, do the
next two weeks to six months favour the seller (their book), the buyer (the
street), or neither - and does a rising two-year yield change it? (B) The
day's closest candidate was a copper rebound after its worst month since
2011. Does that rebound survive the regime question, or is it a bet on the
dollar wearing a commodity label?

**The test.** `copper_flush_and_200day_test.py`, output
`results_2026-12-01.txt`. (A) SPY 1996-2026; signal as above, episodes 126
sessions apart (14); 10, 21, 63 and 126 sessions against every start; stops
of 5%, 7.5% and 10%; how often the prior 30-session low broke; the subset
with the two-year up 25bp or more in the prior quarter. (B) Front-month
copper 2000-2026, first close with a 21-session fall of 15% or more, episodes
126 sessions apart (11; Nov 24 is the 12th); copper, Freeport-McMoRan and the
metals-miner fund 126 sessions later; thresholds from 12% to 18%; stops of
10%, 15% and 20%; and the correlation of each case's return with the dollar
index's change over the same 126 sessions.

**The result.** (A) Neither. 63 sessions later the S&P averaged +2.2% against
+2.0% for any start (higher in 8 of 14 against 68%); 126 sessions +5.6%
against +4.0%; 10 and 21 sessions the same as any start. The low broke again
in 5 of 14. With the two-year rising there are three cases (May 2008, March
and November 2022) and all three were lower a quarter later, average -9.5% -
three cases, so a note for the file and not a signal. (B) The rebound is real
and it is a dollar call. Copper was higher six months later in 8 of 11,
average +13.8% against +6.0% (both halves; stronger at every deeper
threshold from 13% to 18%; +15.4% with a 15% stop hit once). Freeport
+38.7% against +10.4% (9 of 11; +40.8% with a 15% stop hit twice), the
miners +18.9% against +6.2%. But the returns ran at -0.74 with the dollar
over the hold (Freeport -0.73, miners -0.87): +22.3% across the 7 cases
where the dollar fell, -1.0% across the 4 where it rose. Only 4 cases began
with the dollar within 2% of a one-year high, as today: copper -36%, -3%,
+42%, +5%.

**What changed in MacroTilt.** Nothing in the book. (1) No copper or
Freeport note: fewer than five cases share today's dollar and the history
depended on the dollar, so it fails the conditions test and its fallback
(LESSONS 6.23, 6.26) - recorded in the Dec 1 skip, and drawn as the day's
research chart with the dollar split on it. (2) The brief may not treat a
return to the 200-day from below as a signal in either direction. (3) Every
"after a big fall" candidate now gets the second-variable check before the
stop replay, not after: split the cases by the factor the note would name
and look at the correlation first.

### Not yet tested — carried to the next read

- Copper (and Freeport) after a 15% monthly fall, entered only once the
  dollar index closes below its own 50-day average: does waiting for the
  dollar keep the gain and lift the count of cases that share the entry
  condition to five or more? (from this test)
- After a 60-session range break in a commodity or currency fund, how often
  does price travel the height of the range before returning to the break
  level, against a random entry? (from the Nov 28 post)
- A second dip of the VIX below 21-day realized volatility inside 30
  sessions with the front of the curve inverted: is the next 10-session
  S&P drawdown larger than usual? (from the gated Nov 29 teaser)
- Platinum after a 20%+ quarterly fall: higher six months later in 8 of 9
  (+11.4% against +4.0%) but a 20% stop leaves +5.4% - an entry rule is the
  open question. (from the Dec 1 sweep)
- Everything still listed under 2026-11-24 below is carried unchanged.

---

## 2026-11-24 — after an 8% week, is the first bounce a sale, a purchase, or neither?

One new letter since Nov 17 (a macro letter of Nov 23, read in full from the
inbox) and one newsletter issue; a bank's 2027 equity outlook email of Nov 20
was read for the consensus only (`letters_read.json`). The two public posts
of Nov 13-14 are still unread and stay unprocessed. Nothing from Praetorian
or Greenhaven Road.

**What their work does that ours does not.** The macro letter trades WITH
price through a crash: it stayed short the Nasdaq-100 under its 200-day
through the S&P 500's 8.6% week (Nov 16-20) and reads retail leverage as
proof no washout has happened. The street's reflex is the opposite — every
2027 target published last week sits 15-20% above the index. We had tested
the level of panic (Nov 23 sweep: VIX at or above 35) but never the PATH
after it: does the first bounce hold, and does either side survive a stop?

**The question that puts to us.** After an S&P week of -8% or worse, is the
next quarter a short (their book), a long (the street), or a trade neither
can hold with the stop our own contract requires? And does the answer change
for the sectors that fell most?

**The test.** `crash_week_retest_test.py`, output `results_2026-11-24.txt`.
SPY 1996-2026, QQQ 1999-2026, XLK / XLU / XLP 1998-2026 from the price store.
Signal: five-session return of -8% or worse, episodes 63 sessions apart (14
scored; Nov 20 is the 15th). Entry at the NEXT close, 62 sessions held,
against every start in the same sample. Then the same trades with a 5%, 7.5%
and 10% stop, and with an exit on the first S&P close below the signal-day
close.

**The result.** No short: the S&P was higher 62 sessions after a next-day
entry in 13 of 14 (median +8.0% against +3.2% for any start; both halves),
the Nasdaq-100 in 11 of 12 (median +12.6% against +4.2%). But no stopped long
either: the index closed back below the signal-day close first in 10 of 14,
so a 5% stop cuts the S&P average to +3.7% and the Nasdaq-100's to +2.3%
(stopped in 8 of 12). Where the next day rose 3.5% or more, as on Nov 23,
the low held in 4 of 6 (1997, 1998, 2000, 2018), was retested once (2011) and
failed once (2008): median +7.1% from that close against a 4.5% loss at the
low — under two to one. Sectors: the Nasdaq-100 against utilities returned a
median +10.2% (10 of 12, both halves, any start +2.1%; holds for weeks of -6%
to -10%), technology against staples +9.3% (10 of 12) — and a 5% stop was hit
in 7 and 6 of 12, leaving +0.7% and +4.7% on average. Defensives lagged the
index in 9 of 12 cases (utilities median -9.1 points, staples -4.1).

**What changed in MacroTilt.** Nothing in the book. Three habits: (1) "buy
the crash week" and "sell the first bounce" are both recorded as untradeable
under the two-to-one rule — the edge is real only for a holder who sits
through a retest of the low; (2) the brief may say defensives have lagged
the index in the quarter after an 8% week in 9 of 12 cases — a dated,
measured fact — but not that the low is in; (3) the skip table shows the
stopped average next to the unstopped median for every candidate, so a
near-miss is visible as a stop problem and not as a missing edge.

### Not yet tested — carried to the next read

- An entry rule for the crash-week long that waits for the retest: buy the
  first close back above the signal-day close AFTER a close below it — does
  it keep the gain with a stop under half of it? (from this test)
- Nvidia-type single names after a +12% day: higher a month later in 13 of 14
  since 2010 (median +10.8% against +3.0%) — split earnings days from
  market-rebound days; no past case had an open accounting inquiry.
- Refiners after a 20% one-month fall with the diesel margin above its 80th
  percentile of three years: median +22.8% a quarter later, 5 cases; shrinks
  to +10.2% (9 cases) at a 15% fall — too thin today, re-test when the open
  energy call is closed (0.69 correlation with it).
- Forward P/E down 10%+ inside a calendar year (needs a forward-earnings
  series) (carried).
- Six and twelve months after a midterm, split by Fed direction (carried).
- Silver after a 15%+ three-week fall below its 200-day: re-run today, 10
  cases, median +8.5% a quarter later but mean +2.6% against +3.9% and a
  worst case of -34% — an entry rule is still the open question (carried).
- Retail margin debt (FINRA) against currency in circulation (needs the
  series on file) (carried).
- One-month implied correlation above 25 (needs COR1M history) (carried).
- MOVE up 25+ points in 21 sessions while VIX <= 18 (carried).
- Tight range followed by a break to a new 3-month high (carried).
- Corporate-bond-to-Treasury relative strength, spread-based (carried).
- Gold miners after the 10-year falls 30bp+ off a one-year high: re-run
  today, 11 cases, median +12.3% over six months but up in only 6 of 11 with
  a median 13% dip first — entry rule still open (carried from Nov 10).

---

## 2026-11-17 — implied volatility under realized with a flat curve: an "unstable calm", or just a description of a selloff?

Two new reads since Nov 10 (a macro letter of Nov 16 and a volatility brief of
Nov 15, both in `letters_read.json`). Two public posts of Nov 13-14 are not
read yet and stay unprocessed. Nothing from Praetorian or Greenhaven Road.

**What their work does that ours does not.** The volatility brief reads the
GAP between what options charge and what the index is delivering: implied
volatility and implied correlation below realized, with spot VIX level with
the futures, is treated as a calm that cannot hold. We carry the VIX curve
(`vix_ts`) and have only ever tested its steep end (the Aug 17 note); we have
never tested implied against realized. The macro letter, separately, is long
crude and short the Nasdaq-100 after oil's three-week fall.

**The question that puts to us.** Is "implied below realized, flat curve" a
signal to own index protection (the closed Oct 22 put was that trade), or is
it only what the middle of any selloff looks like? And does a fast fall in
oil help the equity beneficiaries the street is rotating into?

**The test.** `vol_instability_test.py`, output `results_2026-11-17.txt`. VIX
minus the S&P 500's 21-session realized volatility at or below zero AND
VIX / three-month VIX at or above 0.98; 2006-07 to 2026-11; S&P return and
worst close over the next 5, 10, 21 and 63 sessions against every start;
independent episodes; halves; split by the 200-day. The oil question was run
in the Trade Idea sweep the same morning (Brent down 18%+ in 21 sessions,
2007-2026, sector funds from the price store).

**The result.** 23 independent episodes at 21 sessions. Return: +1.3% median
against +1.4% for any start, up 61% against 65% — no edge in direction. Risk:
a 5%+ drawdown inside the month in 39% of cases against 18%, and at a quarter
64% against 35%; both halves agree on the drawdown and disagree on the return
(first half -3.0% mean at a quarter, second half +5.4%). Eighteen of the 23
came with the index already under its 200-day: the signal mostly describes a
selloff in progress. It is NOT on for the S&P today (VIX 22.9, realized 22.0,
curve 0.995, index above its 200-day); it is on for the Nasdaq-100. Oil: after
Brent fell 18%+ in three weeks the S&P was lower a quarter later in 10 of 14
cases (median -0.7% against +3.7%), and retail, homebuilders, transports and
airlines all did worse than their own baselines — most oil collapses in the
sample were demand collapses.

**What changed in MacroTilt.** Nothing in the book. Two habits: (1) implied
under realized is written as "the odds of a 5% drop inside a month roughly
double", never as a direction call, and it does not justify a put on its own
— the return test is flat; (2) "oil is falling, buy the consumers of oil" is
not a candidate without a supply-versus-demand split, and that split leaves
too few cases (four) to test. Both go to the skip table as tested-and-empty.

### Not yet tested — carried to the next read

- Forward P/E down 10%+ inside a calendar year, next 12 months (needs a
  forward-earnings series; we carry CAPE only).
- Six and twelve months after a midterm, split by whether the Fed was raising
  rates (seven midterms since 1998 — expect "too thin").
- Silver after a 15%+ three-week fall below its 200-day: +12.5% median a
  quarter later in 13 cases (2000-2026) against +2.3%, but 6 of 13 closed 11%
  or more under the entry on the way — is there an entry rule (first higher
  close after the trigger, a reclaimed 10-day average) that keeps the gain
  with a stop a note can state? (from the Nov 17 Trade Idea sweep)
- Retail margin debt (FINRA) against currency in circulation (needs the FINRA
  series on file) (carried).
- One-month implied correlation above 25 as a correlation event (needs COR1M
  history) (carried).
- MOVE up 25+ points in 21 sessions while VIX <= 18 (carried).
- Tight range followed by a break to a new 3-month high (carried).
- Corporate-bond-to-Treasury relative strength, spread-based (carried).
- Gold miners after the 10-year falls 30bp+ in a month off a one-year high:
  an entry rule that skips the first drawdown (carried from Nov 10).

---

## 2026-11-10 — a first close under the 200-day "confirms" a bear case: does it?

One new letter since the last read (Nov 9, read in full from the inbox) and
one newsletter issue (`letters_read.json`). Nothing from Praetorian since the
Q3 letter; nothing from Greenhaven Road in the inbox at all.

**What their work does that ours does not.** The macro letter trades WITH
price and uses the 200-day average as the confirmation line: it added to a
Nasdaq-100 short last week and says a close under the 200-day confirms the
thesis. Its book is long crude, HRW wheat and a commodity basket, short
Treasuries (a new short in the 2-year on a range break) and short the
Nasdaq-100; it reads retail leverage (margin debt scaled by currency in
circulation, at a record) as proof no washout has happened, while the prime
brokers call institutional positioning washed.

**The question that puts to us.** The open Oct 22 call is short the S&P
through a put expiring Nov 13. The Nasdaq-100 fund closed under its 200-day
on Nov 5 for the first time since March. Is that cross, on its own, bearish —
or is it the dip the index has historically bought?

**The test.** `nq200_cross_test.py`, output `results_2026-11-10.txt`. First
close below the 200-day average after at least 63 sessions above it; QQQ
1999–2026 and SPY 1996–2026 from the price store; next 21, 63 and 126
sessions against every start in the same sample; independent episodes; split
by whether the 200-day itself was rising at the cross.

**The result.** QQQ: 16 scored episodes (the 17th is Nov 5). Sixty-three
sessions on, +6.3% mean, +5.8% median, up 12 of 16, against +2.6% / +4.1% for
any start; both halves positive (+3.8 / +8.8). At 126 sessions +9.7% vs
+5.4%. SPY: 22 episodes, +5.6% vs +2.3% at 63 sessions, up 18 of 22. In
every episode but one the 200-day was still rising at the cross — the
"confirmation" has historically been a pullback inside an uptrend, not the
start of a decline. Worst case at 63 sessions −9.1% (QQQ).

**What changed in MacroTilt.** Nothing in the book: the open call is a
three-week put and its reason is credit, not the moving average. The cross is
recorded as a weak contrary signal (the index was higher a quarter later in
three cases of four), not a confirmation, and the brief will not describe a
200-day break as confirming anything. As a candidate it fails the bar on its
own: +5.8% median over a quarter barely clears 5%, and no stop under 3% is
survivable on the index. The margin-debt read still waits on the FINRA series.

### Not yet tested — carried to the next read

- Retail margin debt (FINRA) against currency in circulation, rising while
  the index falls (needs the FINRA series on file).
- One-month implied correlation above 25 as a true correlation event (needs
  COR1M history).
- MOVE up 25+ points in 21 sessions while VIX ≤ 18 (carried).
- Count of ±2% daily moves in the momentum factor over 63 sessions ≥ 8 with
  the S&P within 3% of its high (carried).
- Tight range followed by a break to a new 3-month high, with a
  measured-move target (carried).
- Equal-weight S&P lagging as a warning (needs a longer equal-weight series).
- Corporate-bond-to-Treasury relative strength, spread-based (carried).
- Gold miners after the 10-year falls 30bp+ in a month off a one-year high:
  8 cases, median +20% over six months, but 10–16% drawdowns first in 5 of 8
  — is there an entry rule (a higher low, a 50-day reclaim) that keeps the
  gain and skips the drawdown? (from the Nov 10 Trade Idea sweep)

---

## 2026-11-03 — a falling investment-grade-to-Treasury ratio under a strong index: a risk-off flag, or noise?

Three posts since the last read (Oct 31–Nov 1; two read in full from the
inbox, one public page). Also read, by sender, two Macro Ops letters and six
Daily Upside issues (`letters_read.json`). Nothing from Praetorian since the
Q3 letter; nothing from Greenhaven Road in the inbox at all.

**What their work does that ours does not.** The vol desk reads the
investment-grade fund against the Treasury fund (LQD/IEF) as a stand-alone
risk-off tell — IG losing to governments while equities still sit near their
high — alongside a correlation-event trigger (one-month implied correlation)
and a vol-risk-premium reset. The macro letter's current book is long crude,
short Treasuries (long end and now twos), short Nasdaq, long wheat, long a
commodities basket, with a proprietary liquidity gauge at a three-year low
as the stated reason for more downside.

**The question that puts to us.** The open Oct 22 credit call rests on
high-yield spreads. Does the IG-versus-Treasury ratio carry any warning of
its own for the index, and is it live today?

**The test.** `ig_vs_treasury_riskoff_test.py`, output
`results_2026-11-03.txt`. Trigger: LQD/IEF down 2% or more over 21 sessions
while SPY is within 5% of its 252-session high; first trigger in any window
of the hold; next 15, 63 and 126 sessions in SPY against every day since
2002; independent episodes.

**The result.** Six episodes in 24 years (2005, 2007 ×2, 2009, 2013, 2023).
Fifteen sessions out: −1.5% median against +0.6%, won 2 of 6. Sixty-three
sessions out: +3.0% median against +2.5%, won 5 of 6. Thin, and the sign
flips between holds. Not live: the ratio is down 0.9% over 21 sessions
today (SPY 3.5% under its high).

**What changed in MacroTilt.** Nothing in the book. The ratio joins the
Oct 27 range-divergence row as weak-and-thin; the credit call stays on the
spread measure the daily check already re-measures. The liquidity gauge
cannot be tested (its inputs are not public); the margin-debt
anti-washout read goes to the queue.

### Not yet tested — carried to the next read

- Retail margin debt (FINRA) against currency in circulation, rising while
  the index falls: does the rally-without-washout pattern forecast a lower
  low? (needs the FINRA series on file)
- One-month implied correlation above 25 as the marker of a true
  correlation event vs an ordinary pullback (needs COR1M history).
- MOVE up 25+ points in 21 sessions while VIX ≤ 18 (carried from Oct 27).
- Count of ±2% daily moves in the momentum factor over 63 sessions ≥ 8 with
  the S&P within 3% of its high (carried).
- Tight range followed by a break to a new 3-month high, with a
  measured-move target (carried from Oct 13).
- Equal-weight S&P lagging as a warning (needs a longer equal-weight series).
- Corporate-bond-to-Treasury relative strength, spread-based (carried).

---

## 2026-10-27 — weak credit under a strong index: is the range divergence a signal on its own?

Ten posts since the last read (Oct 3–26; eight read in full, two members-only
episodes read from their public topic lists; all listed in
`processed_posts.json`). Also read, by sender, four Macro Ops letters and
twelve Daily Upside issues from the inbox (`letters_read.json`). Nothing new
from Praetorian since the Q3 letter; nothing from Greenhaven Road in 60 days.

**What their work does that ours does not.** It reads low-grade credit and
the index TOGETHER as a position in their recent ranges — the weakest bonds
near the bottom of a three-month range while the index sits near the top —
and treats that divergence, not the spread level, as the warning. It also
reads a rising rates-vol index against a calm equity-vol index as the first
crack, and counts momentum-factor crash days as a regime marker.

**The question that puts to us.** The Oct 22 SPY-puts call rests on one
measured signal: high-yield spreads widening 50bp+ with the index near a
record (five cases since 2014). Does the RANGE divergence add anything to
that, and is it live today?

**The test.** `credit_range_test.py`, output `results_2026-10-27.txt`. Range
position = (close − 63-session low) / (63-session high − low). Credit on HYG
price (daily 2007–) and, for robustness, HYG/IEF. Trigger: credit ≤ 0.15
AND SPY ≥ 0.90; first trigger in any 21 sessions; thresholds also moved to
0.25/0.85 and 0.10/0.95. Next 15, 63 and 126 sessions in SPY against every
day in the sample; share of windows with a 5% drawdown.

**The result.** Below baseline but small and thin on HYG price; nothing on
HYG/IEF.

| state | SPY next 63 sessions | baseline | episodes | 5% drawdown within 63 |
|---|---|---|---|---|
| HYG ≤ 0.15, SPY ≥ 0.90 | −0.6%, 56% up | +2.4%, 71% up | 9 | 67% vs 58% |
| HYG ≤ 0.25, SPY ≥ 0.85 | +0.3%, 62% up | +2.4%, 71% up | 21 | 57% vs 58% |
| HYG/IEF ≤ 0.15, SPY ≥ 0.90 | +2.9%, 91% up | +2.4%, 71% up | 11 | 64% vs 58% |

At 15 sessions (the Nov 13 put's window) the tight HYG-price state ran −0.4%
against +0.6%, nine cases. Today the state is NOT live: HYG sits at 0.13 of
its range but SPY at 0.72 (2.3% under its high). The spread-widening signal
already underwriting the open call is the stronger and the live one.

**What changed in MacroTilt.** Nothing in the book. The range divergence is
logged as weak-and-thin, not a second leg for the credit call; the call stays
on its own measure. The rates-vol-versus-equity-vol crack and the
momentum-crash count go to the queue below.

### Not yet tested — carried to the next read

- MOVE up 25+ points in 21 sessions while VIX ≤ 18: forward S&P return and
  5% drawdown odds (we carry both daily from 2006).
- Count of ±2% daily moves in the momentum factor over 63 sessions ≥ 8 with
  the S&P within 3% of its high (French momentum daily is on file).
- Tight range followed by a break to a new 3-month high, with a measured-move
  target (carried from Oct 13).
- Equal-weight S&P lagging as a warning (needs a longer equal-weight series).
- Corporate-bond-to-Treasury relative strength, spread-based (carried from Oct 2).

---

## 2026-10-13 — do financials breaking down under a record S&P call the top?

Eight new posts, Oct 3–12; four read (listed in `processed_posts.json`). One
was cut off before its trade section; public part only. The other four
(Oct 3, 5, 10, 11) are left out of that file so the next read picks them up.

**What their work does that ours does not.** It reads the market's internals
as a late-cycle clock: financials falling hard while the index holds its high,
the equal-weight index lagging, credit spreads as the first thing to break.
It also treats a calm, upward-sloping volatility curve as licence to add risk.
Ours tests one signal against one baseline and has never asked whether a
break in financials says anything about the index.

**The question that puts to us.** We withdrew a long-banks note on Oct 7 and
closed a banks call at -12%. If weak financials under a record S&P is a top
signal, the lesson of those two calls is not "banks are hard", it is "the
index is the short". Is it?

**The test.** `financials_break_test.py`, output `results_2026-10-13.txt`.
XLF (1998–2026) and KBE (2005–2026) down 5%, 8% or 10% over 63 sessions while
SPY sits within 3% or 5% of its one-year high. SPY over the next 63 and 126
sessions, independent episodes, against every day in the same sample.

**The result.** Nothing, at every threshold.

| state | S&P next 126 sessions | baseline | episodes |
|---|---|---|---|
| KBE down 8%+, SPY within 5% of high | +5.9%, 79% up | +5.1%, 74% up | 14 |
| KBE down 10%+, SPY within 5% of high | +3.4%, 82% up | +5.1%, 74% up | 11 |
| XLF down 5%+, SPY within 5% of high | +3.4%, 77% up | +3.8%, 70% up | 13 |
| XLF down 8%+, SPY within 5% of high | +1.3%, 71% up | +3.8%, 70% up | 7 |

No t-statistic reaches 1.3 in either direction. The 2007 episode is in the
sample and lost 10–11%; it is one of 14. Today KBE is down 7.8% over 63
sessions and XLF 2.0%, with SPY 0.1% under its high — the state is close to
live on banks and not live on the broad sector.

On their volatility-curve read: already tested here on 2026-08-17. A steep
curve preceded lower S&P returns than average, not higher (+4.36% vs +6.63%
at six months, 37 episodes). Our data argues against adding index risk on
that signal. No new test needed.

**What changed in MacroTilt.** Nothing, and that is the finding: a break in
financials under a record index is not evidence for an index short or a
hedge note. It joins the list of tested-and-empty index signals. The Oct 7
lesson stands as written (LESSONS 6.23) — the bank calls failed on regime,
not because banks were warning about the S&P.

### Not yet tested — carried to the next read

- Tight range followed by a break to a new 3-month high, with a measured-move
  target and a rule for the first retest. A cruder version ran today in the
  Trade Idea sweep: copper at a new 3-year closing high made +2.8% vs +3.2%
  over 63 sessions (19 episodes) — no edge. The range-compression part is
  still untested.
- Equal-weight S&P lagging the cap-weight index as a warning. We hold RSP
  only from 2020; needs a longer equal-weight series.
- Credit spreads widening as the first break: HY OAS up X bp in a month with
  the S&P near its high. We carry the spread series; not done today.
- Corporate-bond-to-Treasury relative strength, spread-based (carried from
  Oct 2).

---

## 2026-10-03 — kill-tests from the daily session's second sweep

Not an outside-research read: the 10-02 method applied to the three loudest
things on our own board, on Joe's instruction to dig deeper. Full numbers,
episode tables and data in `results_2026-10-03.md` / `cot_extra_2026-10-03.json`
/ `sterling_tbond_tests.py`. The short version:

- **Sterling spec-short fade: empty** (12 episodes since 2004, mean -0.02% vs
  -0.22% unconditional). With the euro, the FX fade class is now dead in both
  markets we quote.
- **The Treasury bond "most opposed ever" standoff is a window artifact** of
  the TFF feed's 2010-06 ranking start (bug #1263) — full-record percentiles
  are mid-range — and the honest test finds no edge (7 episodes, +0bp vs +1bp).
- **Weak payrolls do not predict yields** (26 episodes since 2006, flat vs
  baseline).
- **Banks/S&P at the 1st percentile of 20y is the one real edge found**
  (+3.0% vs -1.3% over 126 sessions, 20 episodes, only at <=2nd pctile) — too
  small for the 15% bar unlevered; a watch item, not a note.

## 2026-10-02 — first read (six posts, Sep 19–28)

### What their work does that ours does not

They trade WITH price. Every position in their book is a market already
moving their way — a breakout from a tight range, bought, and held while the
trend lasts. Ours leans the other way: most of our published calls bet on
something stretched coming back (positioning, a ratio, a rate). Our three
losing calls are long the 10-year (stopped, -2.9%), banks against the Nasdaq
(closed, -12.2%) and long the euro (open, -2.5%). Two of the three were
entered against the 200-day trend: the 10-year yield was above its average and
rising, the euro below its average and falling.

Scoring their calls against ours would have missed that. The useful question
is about method.

### Question 1 — Is trend-following itself an edge on our series?

Test: `trend_following_check.py`. Sign of the 12-month return (skipping the
last month), next 63 sessions, 16 series, 2000–2026.

Result: **no, not as a blanket rule.** Pooled +0.13% a quarter, 52% winners,
n=4,423. It pays in equity indices and gold, where it is mostly the same as
being long; it loses in oil, natural gas, the euro, sterling and the dollar.

Change: none. We do not adopt "follow the trend" as a rule. Their returns come
from selection and exits inside trends, which a sign test does not capture.

### Question 2 — Do our positioning fades depend on the trend?

Test: `trend_vs_positioning.py` (output: `results_2026-10-02.txt`). Full CFTC
record. Percentiles on an expanding window — each week ranked only against the
history available that week. Independent episodes, 13 clear weeks apart. Next
63 sessions, split by price above or below its 200-day average. The code
reproduces the playbook's published wheat figure (-5.98%) exactly when run the
old way, so differences below are method, not arithmetic.

| market | fade signal | honest test | split by trend |
|---|---|---|---|
| **Wheat** | funds ≥ 85th → short | **11 episodes, +7.8% mean, +11.4% median, 73% won** (holding short otherwise: -1.3%) | every episode came with price above its 200-day average. The fade works against the trend. |
| **Corn** | funds ≥ 85th → short | 6 episodes, -1.9% mean, 50% won | **against an uptrend: 5 episodes, -10.1% mean, worst -31%** |
| **Soybeans** | funds ≥ 85th → short | 12 episodes, +1.8% mean, 67% won, worst -32% | no clean split; one-in-three ends badly |
| **Euro** | speculators ≤ 15th → long | **9 episodes, -1.2% mean, 33% won** | loses on both sides of the trend |

Three results, each of which changes something.

**(a) The euro edge was never there.** The Aug 14 note quoted +3.18% in three
months, 77% positive — measured on 26 weekly reports inside one 156-week
window. On the record since 2004 the same signal is followed by a median
-1.62% (43% positive) against +0.09% for any week; since 2010, +0.03%. With
honest percentiles and independent episodes: nine, and two-thirds lost. A
stretched euro short has more often been speculators being right. The
playbook's own warning — "if a result only appears in a short window, the
window is the finding" — was written the same week and not applied to this
note. The "most one-sided trade in the market" sat at the 30th percentile of
its own full history on the day we published.

**(b) Wheat is the real edge, and it survives every way we cut it.** The
Sep 6 short stands on evidence. It also answers their grain view directly:
buying a wheat breakout once funds are already long has been the losing side.

**(c) Corn and soybeans are not wheat.** In the first pass of this log we set
"speculators at the 98th percentile" against their long-grains view as if it
were a counter-argument. For corn it is not: fading corn length while price is
above its 200-day average lost 10% on average. Corn sits at the 93rd
percentile of its full history today, above its 200-day average. Our data does
not contradict their corn and soybean longs. The Trade Idea editor was right
to kill both fades on Oct 1, and the brief should stop implying a fade when it
quotes those percentiles.

### Question 3 — Which percentile are we quoting?

The site and the brief quote 3-year percentiles. Every tested edge was measured
on the full record. They disagree, materially, today:

| market | 3-year percentile | full-history percentile |
|---|---|---|
| Wheat, funds | 92nd | 57th |
| Euro, speculators | 13th | 31st |
| Corn, funds | 98th | 93rd |
| Soybeans, funds | 99th | 93rd |

A 3-year percentile describes the recent range. It is not the signal that was
tested, and reading it as one is how the euro note happened.

### What changed in MacroTilt

1. **Trade Idea contract** (`scripts/build_trade_idea.py`, notes from
   2026-10-03): a positioning edge must state independent episodes (at least
   10), at least 10 years of record, percentiles ranked on an expanding window,
   and the result split by trend. The Aug 14 euro note would have been refused
   on three of the four.
2. **Trade Idea playbook**: the cross-asset map is corrected — euro moved to
   "tested and found empty", corn and soybeans downgraded, wheat confirmed —
   and outside research gets a standing role as a challenge, not a source of
   calls.
3. **Brief playbook**: a 3-year positioning percentile is a description. The
   brief implies a fade only in a market where the fade has passed the honest
   test (today: wheat).
4. **Open euro call**: its evidence does not hold. Monday's thesis review
   re-measures it against this file; on these numbers the verdict is broken.
5. **Brief contract**: another research shop is never named or cited in the
   brief (`enforce_no_outside_research`).
6. **LESSONS 6.21 and 10.12.**

### Not yet tested — carried to the next read

- Their entry discipline: a tight range followed by a break to a new 3-month
  high. Testable on our 16 price series; not done today.
- Corporate-bond-to-Treasury relative strength as a confirmation of equity
  breakouts. We carry the series; the playbook already warns that an ETF price
  ratio drifts mechanically. Needs a spread-based version.
- Insider buying in a cyclical with a rising commodity backdrop (their
  dry-bulk shipping idea). Our filings show buying and selling roughly offset
  in that name since April, and we hold only 20 months of its prices.
