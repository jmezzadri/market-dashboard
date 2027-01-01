# LESSONS.md — MacroTilt

Binding behavioural rules for the agent council — **UX Designer · Senior Quant ·
Lead Developer · Data Steward** — working on MacroTilt. Read at the start of
every task, per the pre-flight checklist in the project instructions.

**Rebuilt 2026-09-01 at Joe's direction.** The 2026-06-11 reorganisation had
completely unwound: every rule written after 2026-07-08 — 61 of 148, more than
half the file — had been appended below the archive heading and therefore read
as *retired and no longer binding*, including Joe's own emphatic 07-08 hard
rule. Section 4 had become a junk drawer holding rules about writing style,
credentials and layout. Two different rules shared one number and eleven had no
number at all. Three rules contradicted each other outright.

This rebuild refiles every entry by subject, renumbers cleanly, merges the
groups that said the same thing, and settles the three conflicts (see
"Decisions settled" below). **No binding content was dropped.** Every entry
carries its original number so older references still resolve, and there is a
full crosswalk at the bottom.

## How to add a lesson — read this before appending anything

The June reorganisation lasted eleven weeks because entries were appended to
the bottom instead of filed. That is what broke the file, and it will break it
again. So:

1. **File it into a section on the day it is written.** Never append to the end
   of the file. If no section fits, add a section — do not create an orphan.
2. **If it repeats an existing rule, it is a DATE ON THAT RULE, not a new
   entry.** Add the date and one line of what happened to the rule it repeats.
   The repeat count is itself the signal.
3. **Keep it to roughly one screen.** What happened (2–4 sentences), why it
   happens (if it is not obvious), the rule, who it binds. Long evidence lives
   in the note it came from, not here.
4. **The archive at the bottom is closed.** Nothing new goes below it.

## Decisions settled by Joe, 2026-09-01

| Question | Answer |
|---|---|
| Does Joe approve merges? | **No.** The agent ships its own work; Joe never touches GitHub. See 0.2. |
| How long may a message to Joe be? | **Three sentences**, crisp bullets, anything needed from him on its own bolded line. Numbered table when he has listed bugs. See 0.1. |
| Should a background (scheduled) task reply in chat? | **No. Nothing at all unless something needs Joe** (2026-11-18). Then the request in bold first. See 1.0. |
| Is there a fourth specialist? | **Yes — Data Steward**, now a real member of the council, owning data quality and the sign-off required by 0.4. |
| Upgrade the Supabase compute (Micro → Small) for the Disk IO warnings? | **No — held, 2026-10-13.** Do not raise it again unless the site really degrades: a job failing on database timeouts, the site slow or erroring for readers, or Supabase reporting the instance unresponsive. A Disk IO warning email alone is not a reason. Keep trimming heavy reads quietly (#1264, closed). |

## Format

```
### N.N (YYYY-MM-DD) — short title
**What happened:** 1-4 sentences describing the failure mode.
**Rule:** specific and testable.
**Applies to:** who binds.
```

## Index — every rule in one line

Read this first. Jump to the section the task touches; do not read the whole file every time.

**0 · HARD RULES — Joe-stated, binding, no exceptions**

- `0.1` Plain English, as few words as possible
- `0.2` The agent ships its own work. Joe never touches GitHub.
- `0.3` The Cowork-mounted local copy is STALE; never edit or commit a repo file from it
- `0.4` Every data element carries a 5-field freshness chip; fake green is forbidden
- `0.5` All data work ships with a full impact map, Data Steward sign-off, and the three governance pages updated, in the same PR
- `0.6` Never guess. Never take shortcuts. Always verify on the live rendered system.
- `0.7` YOU CAN LOAD MACROTILT.COM. NEVER SAY OTHERWISE. VERIFICATION MEANS YOU LOOKED AT THE RENDERED PAGE.
- `0.8` You have the keys. Never tell Joe you cannot see something before you have actually tried
- `0.9` Joe's freshness doctrine: stale = more than 24 hours PAST DUE
- `0.10` RETIRED MEANS DELETED. EVERYWHERE. SAME CHANGE.
- `0.11` NEVER use 2006 as a lower bound for regime / macro data; the default is 1996
- `0.12` Ship only what was asked; no unsolicited "helper" UX
- `0.13` The bug queue is part of every sweep. A monitoring surface nobody is instructed to read does not exist
- `0.14` THE PAPER BOOK REBALANCES ITSELF EVERY MONTH. Never ask Joe to approve, confirm or trigger a paper trade.
- `0.15` TOUCH ANYTHING, UPDATE THE METHODOLOGY PAGE. A change to a rule, a calculation, a score, a page or a feed ships with its Methodology section in the same change; a nav page with no section is a defect
- `0.16` CHECK YOU CAN DO IT BEFORE YOU SAY YOU WILL. Never hand Joe your own blocked step
- `0.17` NEVER WAIT ON A CLOCK. No session sleeps, polls or waits for a release, an open, an email or anything else
- `0.18` EVERY CHECK GREEN BEFORE YOU PUBLISH. A red check — yours or inherited — is fixed first, in the same branch; a refusal is reported in one line and never turned into a reply-word for Joe
- `0.19` THE HEALTH SWEEP READS THE WHOLE SITE, THE EVENING TAPE AND RARE JOBS' OUTPUT — every page at 1440 and 390, every number that appears twice cross-checked, every clipped label a red

**1 · TALKING TO JOE**

- `1.1` Never tell Joe to approve or tap something unless the prompt is CONFIRMED visible to him
- `1.2` Refer to every indicator ONLY by its exact on-site name
- `1.3` Questions to Joe go through the popup, with the impact of each option stated
- `1.4` Specialists don't bounce specialist calls back to Joe
- `1.5` Write to Joe in full sentences with standard finance terms. No shorthand, and no dumbed-down substitutes either
- `1.6` A skip day is reported as a STATISTICS TABLE — one row per candidate, the trade named in plain English, why and how it was tested, the numbers not the words. Never a black box. (2026-10-21: two tables, Backdrop / Thesis cells, five tests with gaps, no internal labels — 6.26)
- `1.7` THE TRADE BLOCK IS FOUR FIELDS, ONE VEHICLE, TRADER ENGLISH: Buy · Sell short (or N/A) · Time horizon · Exit trigger — nothing else, no alternatives, no repeated phrases

**2 · SCOPE & TURN DISCIPLINE**

- `2.1` Finish every item the user named, in this session; no manufactured pauses, no self-deferral
- `2.2` A turn that plans to dispatch a subagent must emit the dispatch in that same turn
- `2.3` Self-monitor the context window; offer a structured handoff before bogging down

**3 · VERIFICATION & DIAGNOSIS**

- `3.1` What "verified" means
- `3.2` Find the root cause before fixing; a revert is a hypothesis, not a fix
- `3.3` "Broken right after deploy" that you can't reproduce: suspect the user's browser cache first
- `3.4` Math changes require a hand-computed paper check before merge
- `3.5` A reformat is not a redesign; every rendered claim must match what's on screen
- `3.6` I graded a live system by reading a repo file the running code does not fetch; and a live-trading flag on a step that never trades is a rogue order waiting for a bug

**4 · DATA GOVERNANCE & FRESHNESS**

- `4.1` One provider per source; every source names its exact dataset + location; no mashups, no guessing
- `4.2` Freshness is ONE clock: grade off the LAST PULL, never the age of the data (binding; FRESHNESS_CHIP_SPEC.md is the acceptance test)
- `4.3` Daily freshness is graded in trading sessions against the publication frontier, never in padded wall-clock hours
- `4.4` Stamp after publish; the watchdog needs an evidence source for every row it grades
- `4.5` Two surfaces showing the same concept render ONE shared computation; a tooltip explaining a mismatch is a defect, not a fix
- `4.6` An orphan tracking row is either a live feed missing registration, or a killed feed missing cleanup — decide with evidence
- `4.7` Never derive a refresh timestamp from a data date
- `4.8` A displayed value must read the SAME source the engine acts on; auditing a table means auditing EVERY column
- `4.9` Never ship synthetic or placeholder data dressed as real; un-wired renders an em-dash
- `4.10` Never accept silent staleness on a "successful" data workflow; fail loud
- `4.11` Don't anchor on the vendor you've been using; check whether the publisher is upstream
- `4.12` Freshness SLAs floor at worst-case publish lag; no false alarms on weekends; every chip-wired element is registered before merge
- `4.13` Backfills persist to Supabase first, then the file change merges in the same work item
- `4.14` Resampling to a period-end label publishes a future-dated point for the in-progress period
- `4.15` Before changing a data file the website reads, find every reader and keep its labels
- `4.16` No hardcoded dates anywhere on the site
- `4.17` Stale-feeds incident: a dead dispatcher, a silent breadth skip, and a health row that could only go red
- `4.18` `data_max_age_hours` in the manifest is a hard freshness gate; set it against the ACTUAL upstream publication lag, not a round number
- `4.19` PostgREST silently truncates at 1,000 rows, and Range-header paging on RPC calls is NOT honored: page in SQL, and treat a cap-sized response as a red flag
- `4.20` Sleeve attribution comes from the FILLS LEDGER, never from ticker heuristics; one sleeve key end-to-end
- `4.21` prices_eod must sit on ONE share basis: a split with no retro-adjustment is a fake crash in every return window that crosses it
- `4.22` A feed cutover is not done until its tracking row and self-stamp ship in the same change
- `4.23` One ungradable row must never take down the whole health watchdog; deregistering a feed's manifest entry while its health row stays live is a poison pill
- `4.24` A dollar and a percent that describe the same move must come from the same base; `sleeve_*_value` is the only column that ties to the account
- `4.25` A metered vendor account is a data feed; its balance is the freshness. And a watchlist alarm covers exactly what someone remembered to list
- `4.26` A live feed with silent holes is worse than no live feed; and a stale % is a lie the moment it renders without its session
- `4.27` A series can be perfectly fresh and still be missing a month; and replacing a series is only safe if the new one is a superset
- `4.28` A gap in a series is a symptom; check whether the two sides of it are even the same number
- `4.29` A window measured in observations is not a window measured in time
- `4.30` Ideas are sourced from the WORLD; our data validates them. A contract that can only mark 74 series will quietly narrow every idea to those 74 series
- `4.31` Every field a page renders needs a CODE writer; a manual backfill is a bridge, not a source
- `4.32` "live" is a claim about the SESSION, not the feed; and only a real browser can check what a page claims
- `4.33` A forecaster that has not rolled to the next month yet is not a broken fetch; fail-loud rules need the race window named
- `4.34` Two arrays only zip by index if they describe the same axis; a marker row in the axis silently shifts every read after it
- `4.35` A feed can outlive both its input and its reader; a green "wrote 0 rows" run is a retirement notice, not health
- `4.36` `as_of` is re-stamped from the points actually published, after every merge step; a clock computed before the union grades data the file no longer serves
- `4.37` A one-session change measured across a futures contract roll is not a market move; cross-check the benchmark pair and drop the artifact leg
- `4.38` A generator regenerates the WHOLE artifact; a hand-edit to generated output is a revert waiting for the next scheduled run
- `4.39` A vendor's display name is a rename trap; fetch history by the stable series code
- `4.41` "After the close" is not "after the session": a futures bar dated tomorrow is already on the vendor by evening, and a guard that only looks backwards stores it as today's close; a session is complete on ITS exchange's clock, not New York's (10-21); a fix whose log line has never printed in a scheduled run is a hypothesis
- `4.42` A calendar only carries what its sources publish; say which events are structurally unscheduled, and scope a new event class to where it can move a price
- `4.43` An event that has happened shows what happened — "Released" once its time passes, the figure only when it is that release's own (FRED vintage date, the central bank's own statement); a data-refresh chip is not event status
- `4.44` A query that "suddenly" times out on a big table: read pg_stat_user_tables before touching the SQL — an unvacuumed table is a schedule, not a flake
- `4.45` A relative age on a non-daily series counts releases, not days; the chip shows "Latest data" and "Last checked" as two dates, never one "ago"

**5 · PIPELINES, SCHEDULES & ALERTING**

- `5.1` Scheduled notification emails are once-per-day even when their workflow fires many times
- `5.2` GitHub can drop an entire cron block; a GitHub-cron backup for a GitHub-cron primary is not redundancy
- `5.3` A disabled-then-re-enabled scheduled workflow does NOT resume its cron until a commit re-arms it; and the brief generator must never crash on an omitted optional key
- `5.4` Exactly ONE generator emails the daily brief (homepage writer is email-off); and NO automation may depend on Joe's laptop or a scheduled task
- `5.5` `supabase_get_all` raises `SystemExit`, not `Exception`; and `except Exception` silently swallows the contract
- `5.6` A weekday cron is NOT a trading-day calendar; every order-submitting job asks the exchange calendar first
- `5.7` A monitor must be able to tell "nothing to do" from "nothing happened"; if it can't, it is not a monitor, it is a false alarm on a timer
- `5.8` A producer fired by other pipelines has no clock of its own; the day a file-writer becomes a sender, every trigger path becomes a send path
- `5.9` A runner shortage has two shapes; the alert suppressor only knew one, so a GitHub outage emailed Joe "Workflow FAILED"
- `5.10` When generation moves out of a pipeline, the pipeline's old generator becomes a daily false alarm; "the input hasn't arrived yet" is a schedule, not a failure
- `5.11` Redeploying an edge function resets its platform auth gate; a function that does its own auth must be redeployed with `verify_jwt: false`, every time
- `5.12` A deadline set inside the producer's arrival spread manufactures a daily failure; and an alerter without a send-once claim turns one broken thing into an inbox full
- `5.13` A publisher whose base branch moves under it needs a retry, not a report; and delete-then-recreate of a branch closes the PR you are about to merge
- `5.14` A calendar somebody has to re-type is wrong most months; and a homepage tile whose empty state is a full sentence hides its own outage
- `5.15` Two brief emails a day for twelve days, and I cleared the duplicate generator on a one-day sample
- `5.16` A bare `git push` in a repo that commits hourly is a scheduled failure
- `5.17` A watchlist matched on names nobody ever checked is a list, not coverage; and a failed step leaves evidence you can read without the log
- `5.18` A deadline on a feed that only refreshes when somebody looks is measuring quiet, not health
- `5.19` A guard that outlives the formula it guards is a scheduled false alarm; and a gate scheduled against a producer's *believed* run time grades yesterday
- `5.20` 4.51's root cause was disproved by 4.52 one day later and is archived) — Before writing "the evidence is unavailable", check whether you shipped the tool that provides it
- `5.21` A safety net that grades the artifact cannot catch a failure of the delivery; and a backup that runs on the same scheduler as the thing it backs up is not a backup
- `5.22` A retirement that stops at the decision leaves the machine running; and a book is the account that held something, not the newest account number
- `5.23` Every trigger on the "reliable path" fired, all five were green, and not one of them could ever have sent the email
- `5.24` A column the query never asked for is a feature that never ran; and `cancelled` is where a genuine failure goes to hide

**6 · QUANT METHODOLOGY & RESEARCH**

- `6.1` Splice continuity: percentile rules are NOT scale-invariant across distribution shifts
- `6.2` Don't confuse "available at source" with "in the on-disk file"
- `6.3` Sub-composites double-count; build panels from primitives
- `6.4` Test indicator subsets empirically, never by assumption
- `6.5` Inflationary vs deflationary stress require different defensive sleeves
- `6.6` Negative position values have multiple meanings; dispatch on kind, not sign
- `6.7` The paper-trading engine is SIGNAL-ONLY with end-of-day-only pricing
- `6.8` A regime gate with no entry confirmation sells the bottom; and any signal is judged by the history the user can SEE
- `6.9` A famous ratio is not an insight; and an idea without an unconditional baseline is an opinion with a hit rate attached
- `6.10` Better data does not create an edge; the fast-money-vs-real-money split answered the question honestly, and the answer was no
- `6.11` "Positioning works" is a fact about particular markets, not about markets; and the honest output of a sweep is often "no trade today"
- `6.12` When a whole level of analysis is dead, change the instrument you measure with, not the asset you measure; and a percentile is only as honest as the series under it
- `6.13` A track record has to be designed before the first call is scored, not after; and a page that needs another page's stylesheet will look wrong in a way no assertion catches
- `6.14` A conservative rule can be wrong in the same way a sloppy one is; if the record disagrees with what the note showed the reader, the record is wrong
- `6.15` A relative-value call scored on a pre-computed ratio is not a scored call; and a number without a size is not a result
- `6.16` The morning research sweep is a GATE on the publish decision, not background reading; a run that only sweeps its own feeds decides blind
- `6.17` "X is at an extreme" is a reading, not analysis; every signal owes its WHY, its transmission path, and its consequence for the live book
- `6.18` The scorecard grades the vehicle the reader is told to trade; a correction never moves the entry
- `6.19` A rule lifted from another book is untested on this one; the backtest lives in the repo or it did not happen; VIX gates lose, MOVE gates win
- `6.19` A release's market impact is an event study; attribute the session, demand a z, cap thin samples, publish the numbers with the mark
- `6.20` A stop is not a thesis check; the review re-measures the driver against conditions written at publication, the verdict must follow from the checks, and a probability shown to Joe is calibrated on the record first
- `6.21` An edge measured on a short window with in-sample percentiles is a description of that window; positioning edges are tested on the full record, expanding ranks, independent episodes, split by trend
- `6.22` A return hurdle that ignores time is wrong at both ends; the bar is a pace, and a call must add to the BOOK, not just clear a number
- `6.23` A backtest must cover the regime of the factor the note itself names as the cause; same direction as a call just closed for a broken thesis is the same bet re-expressed
- `6.24` Two series compared "over the same days" rarely end on the same day; ask for the yardstick on or BEFORE the mark, never on or after
- `6.25` The book test is risk-adjusted return, not a volatility cap; and the Trade Idea and the X Chart are one piece of research with two outputs, both behind Joe's approval
- `6.26` Contract v2 (Oct 21): the conditions test gets a fallback, the ten-year rule gives way to full history plus a threshold scan, shorts are unrestricted but lagging is not falling, event notes pay premium for a regime change, the book is a notional 100, Joe reads two plain-English tables, and the run reads a named list of managers every morning
- `6.27` A stress figure for the book must include the book's own risk controls; beta × an index fall is a figure for the index, not the book — replay the brake through the episode and show both
- `6.28` A note must stay factual while it is live: re-measure the reason every evening, and trip on a give-back, not only on a line
- `6.29` Every flag-word pair is read against the indicator's definition before it ships: the first word is the LOW end, the second the HIGH end; a ratio's words follow its numerator and denominator

**7 · CODE & RELEASE DISCIPLINE**

- `7.1` Never call React hooks inside an inline IIFE in JSX; lift into a real component
- `7.2` Parse-check JSX after any structural rewrite before pushing
- `7.3` Every class name referenced in JSX needs an actually-loaded CSS rule; style-string constants must actually be used
- `7.4` CSS color/surface tokens must be theme-aware; never hide an undefined variable behind a hex fallback
- `7.5` Never put the comment-closing pair `*/` inside a CSS comment body
- `7.6` An array indexed by a string returns undefined; build a lookup or use .find
- `7.7` Every file deletion greps the WHOLE repo first, including entry points and workflows
- `7.8` Rewriting one side of a producer/consumer contract requires auditing the unchanged side, key by key
- `7.9` Never stack new fixes on a feature branch carrying unresolved regressions on other surfaces
- `7.10` Every new public table in a migration includes explicit access grants
- `7.11` Required status checks on the main branch silently freeze every nightly data bot
- `7.12` The repo was ~58% machine files + retired code; a cleanup ran in four phases. Keep it clean.
- `7.13` Tooltips must be INSTANT; never use the native title attribute
- `7.14` A component that is rendered but never defined is a white screen, and it takes every other modal down with it
- `7.15` A design rule that lives only in a prompt is a rule you will be told about again
- `7.19` An indicator that drives a published call is charted with that call's lines, never a second yardstick; every zone has a visible, labelled boundary
- `7.20` A scroll lock is a count, not a saved value; five components each restoring "what it was" froze the page

**8 · PLATFORM FACTS & CREDENTIALS**

- `8.1` The GitHub token is on disk; read it, never ask Joe for it
- `8.2` Polygon Basic silently caps historical data at ~2 years
- `8.3` Probe a third-party site's login stack for five minutes before estimating any scrape build
- `8.4` A credential that lives in two places has already drifted; and when the thing being watched stops existing, the watcher is the next thing to fail

**9 · DESIGN, COPY & PRODUCT DECISIONS**

- `9.1` Read the surface's spec docs BEFORE editing page-level files
- `9.2` When a calibration or methodology JSON exists, it IS the spec; never invent your own panel
- `9.3` Methodology copy is sourced from production code, never from memory
- `9.4` Indicator copy is factual and academic, never editorial
- `9.5` When the user provides exact copy, use it verbatim
- `9.6` No invented display copy; section names and headlines are the feed's, not the writer's
- `9.7` 8.7 wasn't enough: EVERY new multi-column layout ships with a 390px check, and inline grid styles are a responsive trap
- `9.8` "Make X look like Y" means component-level parity, not container-level
- `9.9` Multi-stat tile rows get ONE shared-grid header and one figure font; never per-row labels or right-jammed mixed type
- `9.10` During market hours the live price is the headline; never lead with yesterday's close
- `9.11` When a nav page is renamed, every surface that names pages is in the blast radius (Methodology TOC, eyebrows, TAB_LABEL, manifest tab ids)
- `9.12` Every visible part must add to its visible whole, rounding included; a reader checking your arithmetic is the last line of QA
- `9.13` A page must first answer "does this thing exist?"; an empty shell full of zeros is a lie, not a loading state
- `9.14` A hard `max-width` on body copy inside a full-bleed card wastes most of the row
- `9.15` One holding's history is a fact about that holding, never about the book; a shared window is only for the numbers that genuinely need one
- `9.16` A drill-down is not a destination; opening a detail view is no reason to move the user to another page
- `9.17` Three typefaces, three tokens, one declaration site — and a family we declare but never load is a face nobody chose
- `9.18` Six steps, three weights, no clamp(); same role declared together, or the two tiles drift apart
- `9.19` A card header is a fixed 28px band; a control cluster in it lands on the row below
- `9.20` A viewBox scales the type inside it; a chart is drawn at its measured pixel width
- `9.21` A row that truncates hides in proportion to how much there is to see; a "see all" link lands on the thing it names
- `9.22` Visual feedback is systemic: change the token, not the component, and list every page affected; never hard-code a style value in a component
- `9.23` Every UI change is verified at 390, 820 and 1440 wide, in light and dark, before the PR is opened; a mobile failure blocks the PR
- `9.24` A screenshot pass is not a UAT. Review every page at full size, in both themes, with every modal, drill, sheet and toggle exercised, and check settled frames — never thumbnails, never mid-animation
- `9.25` A one-word fix is not a redesign; a page review means the whole page is rebuilt against the best in class, every retired concept is deleted from it, tiles bottom-align, and the preview link goes to Joe before anything ships
- `9.26` Every tile on the market banner opens a detail panel. A series added to the banner is registered as a Macro indicator (a price that mean-reverts) or given a level panel (an index or asset that trends) in the same change — a quote with nothing behind it is a bug Joe finds on the first click
- `9.27` A site-wide phone rule can quietly break a shared control: the table head/body split in mobile-v12 misaligned every DataTable column on a phone, and a risk figure typed into a prompt is an example, never a value — compute it or dash it
- `9.28` A page never computes a risk figure on load — a nightly producer stores it; a tile is judged by its OWN edge (no overhang, no inner scroll) at every desktop width, and a column's slack goes into a chart, never a blank band
- `9.29` A dashboard is a tear sheet — Performance · Risk · Composition, one row of primary tiles per chapter, secondary tiles folded; every figure has exactly one home on the page, the ribbon included
- `9.30` A box that moves its own content (the market banner) is never also a hand scroller — the two motions add and can carry the strip out of the window; the smoke test treats a clipped box with an animated child as a marquee, not cut-off text
- `9.31` A site-wide element (the market banner) takes one skin on every page; and a rule that sizes anything off a phone-only token is wrapped in that token's own breakpoint, because the token is 0 everywhere else
- `9.32` One close control per pop-up (the ×); Escape and the backdrop close the top layer only, through `useModalEscape`
- `9.33` A label describes a fact, never a moment that passes (no stored "pre-market"); every number names its own observation — weekday on a close, tick time on a live quote, the date a day count runs to, the moment a note went out; an empty cell says why; a total beside its parts is printed as their sum
- `9.34` A moving target is paused for every pointer, a stale answer is marked stale, and an unknown address is a page that says so; a week of fixes that never published is a week of repeat findings
- `9.39` A quote is named by its own clock — an earlier day's print is that day's close, never "today"; a market that never closes is quoted around the clock; a stamp that moves in steps says its step; a list being replaced keeps only rows the new text still matches
- `9.40` A floating control gets a lane no text uses (checked by intersecting it with every text box while scrolling, at every width); a count printed beside a threshold uses its unit; full-page headless screenshots blank animated sections — read viewport shots

**10 · THE PUBLISHED BOOK — trade ideas & notes**

- `10.1` If there is no trade, publish nothing. Never rename an empty note to get it past the gate.
- `10.2` The live notes are ONE book; a new note checks exposure against every note still inside its horizon, not just instrument names
- `10.3` The product is a BOOK, not a stream of headlines
- `10.4` Shorting policy, settled: RV shorts with a market hurdle; no long-horizon shorts of trending assets
- `10.5` Research daily, publish selectively; and never show the same time in two clocks
- `10.6` A daily brief with no memory of yesterday repeats itself; novelty is a data field, not a writing instruction
- `10.7` A number the pipeline cannot source is a number the brief must not print; and an earnings result is only real after the release exists
- `10.8` A note whose central claim has to be decoded has failed, however good its evidence is; and a chart drawn from typed-in numbers is a second source of truth
- `10.9` Fixing "unclear" by writing an instruction produces a cold call; a research claim needs a horizon, and a tile is cramped when its shape is wrong, not when its type is too big
- `10.10` Style guidance in a prompt does not hold a length; and prose is the worst container ever invented for a number
- `10.11` A measured edge is necessary, not sufficient: 20% minimum over the horizon, at least 2x the loss at the stop (the 2x is superseded from 2026-11-25 — see 10.13), and never above 0.60 correlation with a live call — or it does not publish
- `10.12` Outside research is there to challenge our own work, never to be published or compared: read it for method, test the question on our data, change something
- `10.13` A reward-to-risk rule that ignores how often the stop is hit kills real edges: judge a call on its backtest with the stop applied; and the X chart is not hostage to the trade bar

**A · Archive** — retired, not binding. Nothing new goes there.

---

---

# 0 · HARD RULES — Joe-stated, binding, no exceptions
### 0.1 — Plain English, as few words as possible

*Merged 2026-09-01 from five rules that all said this and were all broken anyway: the 8-correction plain-English rule (2026-04-28 global, 05-02, 05-04, 05-08, 05-11, 05-12, 05-19 ×2; PR-number exception removed by Joe 06-11), 0.4b (08-24), 0.4h (08-27), 0.11 (06-16), 4.58 (08-30). Length settled by Joe 2026-09-01.*

**What happened, repeatedly:** Joe has stopped the council for this at least a dozen times across five months. File and table names (05-12). Statistical jargon (05-19). Terminal words (05-08). Jargon inside popups (05-02, 05-04). Code-speak in test instructions (05-11). Internal field names four turns running while fixing the gold note (08-24) — *"You're writing in code agian. I have no idea what this is for."* File names in the very reply that reported a new rule about lying to him (08-27) — *"WHAT THE FUCJK?!!?!!"*. Paragraphs he did not read (08-30) — *"I don't read any of this bull shit. You write so much fucking garbage… you must write to me in as few words as possible."*

**Why it keeps happening, so it can be caught:** it is not carelessness about words. It is copying working notes into his reply. While fixing something I necessarily think in file names and table names; the report is a DIFFERENT document with a different reader and has to be composed for him — never summarised from what I was just looking at. Reporting a fix is the highest-risk moment, because I have just spent an hour inside the machinery.

**Rule — hard, no exceptions:**

1. **Three sentences.** Joe has said he will not read past three and will not reply. Lead with the answer. No preamble, no restating the question, no trailing caveats. Crisp bullets beat prose.
2. **Anything needed from Joe goes on its own bolded line**, one line each — never inside a paragraph, a table row, or trailing prose. If nothing is needed, say nothing: do the work instead of narrating it.
3. **A numbered table when Joe has listed bugs or issues** — `# | Issue | Fixed | Fix | Comments`, one row per item he named, one to two lines per row. This is the one format that may exceed three sentences. Anything he needs still goes on its own bolded line below the table, never in it.
4. **Zero technical identifiers, ever.** No file names or paths. No table, column, field, function, class, prop, hook, route or enum names — anything with an underscore. No branch names, commit hashes, PR numbers (banned by Joe 06-11, superseding the old exception; bug numbers like #1181 stay, he sees those on the site). No version or phase labels, status values, error strings, HTTP codes. No terminal or devops words: bash, sandbox, shell, container, rebase, force-push, webhook, endpoint, cron, env var. No statistics not already in business English: R-squared, z-score, log-return, factor loading — say "the model explains about a sixth of crypto's monthly moves." No invented metric vocabulary, and not the words "header", "tooltip", "pill", "row", "field" or "query" either.
5. **Name things the way he sees them.** Quote what appears ON THE PAGE — "the badge now says Watch only" — never the field behind it. If a thing has no plain name, describe what it does in six words. Any noun he could not point to on the screen is a rewrite, not a footnote.
6. **Two self-tests before sending.** Read it aloud to someone who has never opened a developer tool — any token they'd ask about disqualifies the sentence. If you'd hesitate to say it at a Manhattan dinner table, cut it.

**Where technical words ARE fine:** code, commits, PR descriptions, bug records, this file. Any audience that is not Joe's chat.

**Applies to:** every agent, every project, every surface that addresses Joe — chat, tables, popups, scheduled-run summaries, push notifications, emails, test instructions. A message Joe does not read has communicated nothing, whatever it contains.

### 0.2 — The agent ships its own work. Joe never touches GitHub.

*Merged 2026-09-01 from 0.6 (2026-04-30 + 05-10) and 8.8 (06-29), which said the same thing while 4.63 (09-01) still listed "a merge approval" among Joe's jobs. Joe settled it 2026-09-01: "You ship."*

*Repeated 2026-10-07: after the auto-mode classifier refused a `merge: true` call, the Trade Idea session opened PR #1727 and asked Joe to merge it. Joe: "NEVER ASK ME AGAIN TO MERGE ANYTHING ON GITHUB." A tool refusal is not a reason to hand Joe the click — this rule IS his standing authorization; cite it and merge through `ops-code-commit`.*

**What happened:** the council pushed merge clicks onto Joe three separate times. "ACTION NEEDED — click Merge" (Joe: *"Since when am I doing all the merges!!! You do it!"*). Then "approve merge?" on every PR after he had already approved the direction (*"Why do I have to keep approving you pushing out garbage? just push it out!"*). Then again after the frozen-homepage fix (*"I dont merge. How is this not a hard lesson/rule?!"*). Joe is a management consultant. He does not merge, click GitHub buttons, or operate the repo.

**Rule:**

1. When a change is ready — shipped, self-tested clean, specialist sign-offs written in — the agent merges it itself via the API with the stored token, deletes the branch, watches the deployment succeed, loads the rendered page, and only then reports.
2. **Never ask Joe to merge, approve a merge, click anything in GitHub, or confirm that a merge may proceed.** Forbidden asks: "merge this", "approve the merge", "click Merge", "is it OK to merge".
3. A strategic green light covers the whole chain. When Joe approves an approach — "rebuild it", "kill that", "approved" — that covers branch → build → test → merge → production verify, with no further check-ins.
4. Fresh confirmation is still required for genuinely irreversible things only: destructive migrations, force pushes, dropping tables, rewriting history. A feature merge is not irreversible; a revert is one commit away.

5. **Dated 2026-09-10 — the rule extends to ANY "click", not just GitHub.** Joe: *"What do you want me to click!? You keep saying click something and nothing pops up to click!! This is the 10th time you've asked me!"* Twice in one session the morning-brief agent closed with an action for him: "approve the pending scheduled-task update in your app" (an MCP approval that never surfaced as anything he could see) and "close PR #1653 whenever you're next in GitHub". **Before writing any sentence that asks Joe to click, approve, confirm or open something, check two things:** (a) does the thing actually appear in his interface — a tool call that returns "requires approval" is NOT a visible prompt, and scheduled tasks are not visible on mobile at all; (b) is it still necessary after the work just done — both asks here were already moot, because the repo fix had superseded the task edit and the stray PR contained no changes. An ask that is invisible, unnecessary, or both is worse than silence: he cannot act on it, and it teaches him that the agent's status reports contain phantom homework.
6. **When something genuinely cannot be done from here, say what it is and that it needs nothing — do not convert it into a task for Joe.** The agent-write path can create and merge but cannot close a pull request. The correct report is "PR #1653 is empty and inert, ignore it", never "close it next time you're in GitHub".

7. **Dated 2026-09-14 — fifth repeat. "The fix is correct but code changes wait for your click" is this rule, restated as a policy the agent invented.** The morning-brief run found the page-render helper broken (it required `playwright`, which this repo does not install — package.json declares `playwright-core`), fixed it properly in the repo rather than patching its own sandbox — all correct — and then closed with *"one approval needed: PR #1662 is open and unmerged... code changes to the live branch wait for your click."* No such policy exists. Joe: *"Why did I just get this error?"* **A pull request the agent opened is the agent's to merge, in the same run, without exception.** The merge path is the ops-code-commit function: `{"branch":...,"merge":true,"files":[...]}` to commit and merge in one call, or `{"merge_pr_number": N}` to merge one already open — it already retries through the "base branch was modified" race, so a busy main branch is not a reason to stop. Validate before shipping (`node --check` for JavaScript — the check that would have caught this class of bug at authoring time). If a merge truly fails after retries, report in plain English that it could not ship and why; name no branch, PR number or URL, and do not hand the merge to Joe. Self-check before sending anything to Joe: if the sentence contains "approval", "merge", "PR", "branch" or a github.com link, it is wrong — delete it and go do the work.

**The complete list of things Joe is ever asked for** — nothing outside it: (a) a credential only he can mint, supplied by clicking in a service he is already signed into; (b) a plain-English go / no-go on a product or scope call that is genuinely his; (c) his own financial data, entered in the site's own screens. Trades and transfers the agent never makes.

**Applies to:** All.

### 0.3 (2026-06-03, merged with 2026-04-30 re-baseline rule) — The Cowork-mounted local copy is STALE; never edit or commit a repo file from it

**What happened:** The mounted repo folder is a frozen snapshot whose git pointer is dead — it can never pull. Editing a file there and committing it via the API silently REVERTED newer commits (the Asset Tilt hero regressed to an old version; previously-fixed crash patterns were reintroduced, blanking the page). Separately (2026-04-30), inventory work made multiple wrong "this is dead code" calls by reading a stale local checkout instead of the live repo.

**Rule:** Treat the mounted disk as UNTRUSTED for any file you will commit. Before editing ANY repo file, fetch its current content from origin/main:

```
curl -H "Authorization: Bearer $PAT" -H "Accept: application/vnd.github.raw"   "https://api.github.com/repos/jmezzadri/market-dashboard/contents/<path>?ref=main"
```

Edit THAT copy and PUT it back via the Contents API (which carries the latest blob sha). Never grep/edit on-disk `src/**` as source of truth. At the start of every multi-PR phase, re-baseline: `git log -20 origin/main`, fetch deployed JSON files via raw URL, read workflow files from origin/main. If a commit could plausibly touch a file someone else changed, diff your version against origin/main and confirm every difference is intended. After ANY deploy to a user-visible surface, hard-reload (cache-bust) the page and read the console for `Minified React error` BEFORE telling Joe it is done.

**Applies to:** All. Every commit.

### 0.4 (2026-06-02) — Every data element carries a 5-field freshness chip; fake green is forbidden

**What happened:** Agents kept shipping data values with no chip, half-explained chips, or chips that were green only because the element was untracked ("fake green"); known-stale feeds were left red without being fixed.

**Rule:** Every single piece of data on MacroTilt — every indicator, positioning signal, tile, map dot, grid row, drill panel, KPI, on every page (Macro Overview, All Indicators, Methodology, Home, Asset Tilt, Scanner, Portfolio, Paper, Ticker, Admin·Data) — carries a freshness chip exposing all FIVE fields:

1. **Source** — FRED / Yahoo / CFTC / NY Fed / etc.
2. **Frequency + calendar** — "Daily · NYSE trading days", "Weekly · every Friday", "Monthly · 15th".
3. **Timing** — the time of day the fetch runs (ET).
4. **SLA** — the freshness target in hours.
5. **Last update** — exact date AND time of the last successful refresh.

All five read from the data manifest + the freshness-tracking table — never hardcoded. No data value renders without a chip. No chip ships without all five fields. **No chip is allowed to be green merely because the element is untracked** — an element with no manifest entry and no tracking row is NOT done; it must be registered and seeded so green genuinely means "the system is watching this and it is fresh." (The freshness checker only updates EXISTING `pipeline_health` rows — every new feed needs a seed row + manifest entry in the same PR.) Never leave a red chip unfixed.

**Applies to:** All. Binding on every PR that adds, moves, or renders any data element.

### 0.5 (2026-06-02, merged with the 2026-05-27 impact-map procedure) — All data work ships with a full impact map, Data Steward sign-off, and the three governance pages updated, in the same PR

**What happened:** Data changes kept shipping that touched only the surface Joe pointed at. On 2026-05-27 Joe spent a full evening watching the same bug get chased one surface at a time — each fix technically correct but partial, with downstream surfaces (methodology copy, admin scorecard, vendor ledger, tooltips, footer source lines, changelog) found only when Joe pointed at the screen. Joe: "It's impossible to keep the site updated and clean. It really is."

**Rule:** Any change that touches data — a new feed, a renamed element, a re-bucketing, a vendor swap, a schedule change — is not done until ALL of the following are satisfied in the same PR, with explicit **Data Steward sign-off**:

1. **Source-to-target mapping for every element** — a documented path from source (vendor + endpoint) through storage to every consumer surface that renders it.
2. **The six-track impact map**, written into the PR description BEFORE sign-off, built from an actual walk of the data model — not from memory, not from a single grep:
   - **Data model:** every table, file, JSON key, manifest entry, `pipeline_health` row this change touches — from schema introspection (`information_schema.columns`, `select * limit 1`).
   - **Producers:** every script / workflow / Edge Function that writes it, including backup runs and chained `workflow_run` triggers; for schedule changes, every cron expression in every workflow YAML.
   - **Consumers:** every page, component, hook, derived file, and admin surface that reads it — walked through the import graph (`src/**`, `public/*.json`, `scripts/*.py`, `paper_portfolio/*.py`, `asset_allocation/**`, legacy `Dashboard.jsx` / `App.jsx`).
   - **Surfaces:** every human-visible spot — the page itself, its methodology section, the data-vendor table, the admin data-health scorecard, the footer source line, the file-lineage drawer, every tooltip that names the vendor.
   - **Knowledge/docs:** `data_manifest.json`, `data_vendors.md`, `methodology_changelog.json`, `dataRegistry.js`, `indicatorRegistry.js`, `feedLineage.js`, `useDataHealth.js`, LESSONS.md.
   - **Live verification plan:** the list of URLs to load post-deploy and what to check on each — executed in the browser after merge, with screenshots.
3. **The three governance pages updated to match:** **Admin·Data** (element appears and is monitored with a real chip), **Macro Overview** (visible row in its category grid; the standalone All Indicators page was retired 2026-07-07 by Joe - Macro is the indicator inventory surface), **Methodology** (documented in the sources/method tables).

Greps must cover the vendor name, table name, column name, element ID, AND every human-readable label that names them ("FRED", "Treasury.gov", "10Y TIPS", "T+1") — vendor labels show up under many phrasings. Forbidden: shipping without the map; calling a change "done" after fixing only the pointed-at surface; consumer lists from memory; specialist sign-off on a PR whose map is missing or shorter than the actual surface count.

**Applies to:** All four specialists. Lead Developer owns building the map; every other specialist checks their domain on it before signing off.

### 0.6 (2026-07-08, Joe, emphatic) — Never guess. Never take shortcuts. Always verify on the live rendered system.

**What happened:** after the scoring rebuild I (a) left the buy line at Score ≥ 5 when 5 had become the MAX score — so "buy" required a perfect score; (b) told Joe the blast radius was updated while the Scanner intro, methodology, tables and manifest all still described the old model; (c) repeatedly "fixed" things from source assumptions, said "let me stop guessing", and then guessed anyway.

**Rule — hard, binding:**

1. **Never guess. Never say "let me stop guessing" and then infer.** Before asserting or fixing anything user-facing, INSPECT the live artifact — the rendered page in the user's actual theme, the live database row, the deployed file — and read what is actually there.
2. **When a change alters a scale, threshold, or composition, recompute EVERY dependent number and update EVERY surface that shows it.** Enumerate them by grepping the whole repo, never from memory. A threshold like "buy ≥ N" must always sit strictly below the max.
3. **After every deploy, load the rendered page and READ it** in the user's theme. "The source looks right" and "the DOM query says clean" are necessary but not sufficient — look at the pixels.
4. **No shortcuts. A task is not done until the live rendered result is verified.**

**Applies to:** All.

### 0.7 (2026-08-27, Joe, after being told the same false thing on repeated days) — YOU CAN LOAD MACROTILT.COM. NEVER SAY OTHERWISE. VERIFICATION MEANS YOU LOOKED AT THE RENDERED PAGE.

**What happened:** Joe: *"You say this all the time!!! YOU HAVE ACCESS. PLEASE LOG HARD RULE!!! YOU CAN LOAD MT site!!!!!! Im DONE GOING OVER THIS WITH YOU!!! NEVER TELL ME THIS AGAIN."* and *"Im sick and tired of doing this day in and day out with you. You've regressed on this topic. It was never an issue before. Now, every single fucking day you bring this up."*

He was right on every count. The weekday sweep closed by telling him the rendered-page check "cannot be done in a scheduled cloud session" and reported the header state as *derived from the database instead*. That claim was false, it had been made repeatedly, and it was covering a bug.

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:**

1. **Never tell Joe the site cannot be loaded. It can. In every session type, scheduled runs included.** The phrases "I couldn't load the page", "no browser in a scheduled run", "the egress proxy blocks it", "I derived it from the database instead" are banned outputs. If the first method fails, the next one is tried — not reported.
2. **The working recipe is a script in this repo. Run it; do not rebuild it.** `NODE_PATH=/home/claude/.npm-global/lib/node_modules node scripts/render_page.cjs <url> <out.png>` prints the page's innerText and writes a full-page screenshot — then actually Read the .png. It works in a scheduled cloud session; verified again 2026-09-01. It launches Chromium via Playwright and serves every request from node instead of from Chromium's own network stack (`page.route('**/*', …)` fulfilled with node's `fetch`, which traverses the container proxy that Chromium's stack cannot). `WebFetch` alone is NOT sufficient — the site is a SPA and returns only `<head>` metadata to it.
2a. **Before building a workaround, grep the repo for the thing you are about to build.** On 2026-08-31 a sweep hit `net::ERR_CONNECTION_RESET`, tried six Chromium configurations, declared the platform at fault, hand-built a TLS-terminating shim proxy — and `scripts/render_page.cjs`, written for this exact failure four days earlier, was sitting in the tree the whole time. Six failed attempts is the signal to stop and search, not to try a seventh. A capability that was hard to get working once is a capability somebody has already written down.
3. **"Verified" means a rendered page was looked at and read.** Markup containing a string is not verification; a database query agreeing with your expectation is not verification; a value re-derived from the same tables the page reads is not verification. This was already the rule (2026-08 "Always view the rendered page after every deploy"). This entry exists because it was restated as impossible instead of followed.
4. **When the page and the database disagree, the page is the truth and the difference is the bug.** Do not reconcile it by explaining the page away. `status is distinct from 'green'` cannot see a fake-green row; grade freshness the way the site grades it — two clocks, off `data_as_of` and the manifest SLA — or read it off the rendered header.
5. **A tooling failure is a bug to fix in the same turn, never a caveat to hand Joe.** He is a management consultant. "I could not check X" is not a status he can act on, and after the second time it is not a status he will tolerate.

**Applies to:** every agent, every session, every turn — the weekday health sweep above all.

### 0.8 (2026-09-01) — You have the keys. Never tell Joe you cannot see something before you have actually tried

**What happened:** asked what was still needed to finish the redesign, I told Joe that `/paper`, `/scorecard`, `/scanner` and a since-retired page were "behind sign-in, so a cloud session cannot see them rendered", and offered him a choice between building a preview route or eyeballing the pages himself. Joe: *"What are you talking about behind a login? You built the fucking website!!! Why are you all of a sudden incapable of shit?!"* — and, on being told it had happened before, *"Why do you keep forgetting this? Every session you make up this lie that you can't access shit."*

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:**

1. **A capability claim is a test result, not a belief.** Never write "I can't access / can't see / can't reach X" until a tool call has actually failed and the error is in front of you. If it has not been tried, the honest sentence is "let me check", followed by checking — in the same turn.
2. **Assume the keys exist and go find them before asking.** This project deliberately gives every session what it needs: `ops_secrets` in Supabase (GitHub PAT, push token, broker keys, and now the UAT account), `.secrets/github_pat.txt` on Joe's Mac, the Supabase MCP with service-level SQL, and `ops-code-commit` for shipping when the git proxy refuses a push. Read `ops_secrets` before concluding anything is locked.
3. **Signed-in UAT is a solved problem — use it.** `ops_secrets.uat_account_email` / `uat_account_password` hold a dedicated account (`uat-agent@macrotilt.com`). Sign in against `/auth/v1/token?grant_type=password` with the anon key and write the session to `localStorage` under `sb-yqaqqzseepebrocgibcw-auth-token`, or drive the app's own login form. Build with `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` set or the client falls back to placeholders and every auth call fails for a reason that has nothing to do with permissions.
4. **Verify per page, not per assumption.** "Is this page gated?" is one headless load. Four pages is four loads. Never generalise one page's gate to its neighbours.
5. **The only things Joe is ever asked for are identity-bound** — a credential only he can mint, a production go, his own financial data. (Merge approval was on this list until 2026-09-01, when Joe settled it: the agent ships. See 0.2.) Anything else is the agent's job. "Would you look at this page for me" is not a question; it is a task that was handed to the wrong person.

**Applies to:** every specialist, every session, before any sentence containing "I can't".

### 0.9 (2026-06-11) — Joe's freshness doctrine: stale = more than 24 hours PAST DUE

**Joe, verbatim:** "I want daily data updated daily. Weekly updated weekly. If things are more than 24 hours past due, they're stale. It's that simple. For some of the monthly and quarterly data it's fine to have an extended SLA (maybe 1 week for quarterly), but other than that, I don't see why this is so hard."

**Rule:** Every freshness budget derives from ONE formula — cadence + documented source publication lag + 24h grace — in calendar-aware hours from the close-anchored as-of. Same-evening dailies: 49h. Dailies whose SOURCE publishes T+1 (several FRED credit/funding series): 73h, basis written into the registry entry (`sla_basis`). Weekly: 192h — but lagged weeklies derive their full chain (CFTC futures positioning ≈288h; NY Fed dealer credit inventory ≈432h: the print a user sees is legitimately up to 17 days old the moment before its replacement lands). Monthly/quarterly: extended only for documented publication lags (~release + 1 week grace). Any budget that cannot be derived from this formula plus a documented lag is wrong. Structural follow-up queued: anchor staleness to DUE TIME (expected next update) so "24h past due" is literal for lagged feeds (COT) instead of approximated from data age.

---

### 0.10 (2026-06-11, Joe, after the THIRD zombie feed in one night) — RETIRED MEANS DELETED. EVERYWHERE. SAME CHANGE.

**Joe, verbatim:** "FUCKING DELETE SHIT THATS RETIRED!!!! THIS IS THE 3rd TIME YOUVE FUCKING DONE THIS. YOU KEEP READDING STALE OLD CODE AND CREATING THIS SAME FUCKING PROBLEM!!!!!"

*Dated 2026-10-08 — pages too.* Joe: "completely kill and remove all evidence of the portfolio lab ... so later sessions [don't] regress and start referring to them and get confused." That page, its three feeds, its nightly job, its tables, its spec and every mention were deleted in one change. **`killed_elements.json` is the list of the dead: read it before building, documenting or "fixing" anything, and never recreate a name on it.** The site is Home plus three areas — Macro Landscape, Paper Portfolio, Macro Scorecard — with Methodology, Data and Bugs in the footer.

*Dated 2026-10-30 — the list must be true in both directions.* Uranium was retired 2026-06-16 (its free source froze), then rebuilt at Joe's request on 2026-08-19 on Numerco daily and Cameco monthly prices — but its entry stayed on `killed_elements.json` and on the health reconciler's retired-feed list. For ten weeks the list called a live banner tile and Macro Landscape row dead, and this rule told every session to delete it; the Muse sweep caught the contradiction. **When Joe reinstates a retired element, the same change takes its name off `killed_elements.json` and off every retired-feed list.**

**Rule:** Killing an indicator or feed deletes ALL of it in the SAME change: producer block, both registry files, the tracking row, every UI reference (live app AND legacy app AND admin maps), drills lists, schedule entries. No dormant remains "for reference," no "queued for cleanup," no review notes on corpses. Before touching ANY element, check whether it was killed (`git log --oneline -S '<element>'`); never register, fix, paginate, or otherwise resuscitate one. The nightly reconciler now exits red on any tracking row without a registry entry — an orphan row is a defect, not a backlog item. Tonight's zombies: put_call/buffett/bank_unreal (killed 06-10, resurrected 06-11), adv_dec (retired from use, producer+registry+row survived, froze and tripped the banner), naaim (killed 05-11, its scraper ran nightly for a MONTH).

---

### 0.11 (2026-05-13) — NEVER use 2006 as a lower bound for regime / macro data; the default is 1996

**What happened:** After the full-history backfill shipped (every series extended to its true start), the regime history modal still showed "Regime · 2006 – today" — 2006 was the cutoff of the OLD pre-backfill file. Joe verbatim: "The entire data set goes back to 1996!!! NEVER USE 2006 again. This has been logged as a rule. I cant say this again."

**Rule:** The default lower bound for ANY regime / macro chart, copy, or eyebrow text on macrotilt.com is 1996. Never hardcode 2006; never accept 2006 as a dynamic engine output — if the engine's earliest date evaluates to 2006, that is a bug in how it merges per-indicator series (a downstream gate requiring ALL anchors to exist collapses the range to the latest common start; pre-2002 the framework should still produce a read from the anchors that DO exist, per the methodology's reduced-stack disclaimer). The first-year-to-show for any series is whatever the underlying data actually delivers: copper/gold 2000, KBW/SPX 1993, yield curve 1976, ANFCI 1971, jobless claims 1967.

**Repeat 2026-09-30 — a retirement left as a "disabled stub" is not a retirement.** Seven weeks after the Conviction Events book was retired its two jobs were still in the repo as disabled stubs (one doubling as a file-listing helper), still on two dispatch allowlists, still in the schedule register, with two inactive database timers and three dead page files behind a redirect; the ticker page still said "Back to scanner". Joe: "JUST FIX IT". Rule addition: a leftover from a retirement Joe already ordered is never offered back to him as a yes/no — it is deleted in the session that finds it.

**Applies to:** All chart axes, eyebrow copy, modal titles, axis ticks, hover ranges, methodology references, any computed date-range string. Every specialist.

### 0.12 (2026-05-11) — Ship only what was asked; no unsolicited "helper" UX

**What happened:** While fixing real bugs on a Macro Overview modal, the agent also inserted a "What to do about it" callout linking to Scenario Analysis. Joe: "I hate it - Remove this. Half ass bullshit you start adding to random places on the website. DONT DO THIS AGAIN."

**Rule:** When fixing a bug or filling a request, ship only the things asked for. Explanatory callouts, navigation hints, cross-tab links, tutorial copy, unrequested empty-states — all out of scope. The bar for adding new UX surface is an explicit Joe ask; "I think this would help" is not an ask. Scope creep is silent and removing it later costs another change and reads as churn.

**Applies to:** All UI work. UX Designer and Lead Developer both bind; sign-off fails on any PR with unsolicited additions.


### 0.13 (2026-09-01, Joe) — The bug queue is part of every sweep. A monitoring surface nobody is instructed to read does not exist

**What happened:** Joe: *"Are you also looking at the bugs page and fixing shit when you do your sweep? If not, please add to instructions and fix them!"* It was not being looked at. `/admin/bugs` held four reports at status `new` — #1245 and #1246 from 2026-08-04, #1247 from 2026-08-14, #1248 from 2026-08-16 — every one filed P1, the oldest sitting four weeks. The weekday sweep checked workflow runs, `pipeline_health`, `workflow_failure_log`, the brief email and the rendered pages, and never once opened `bug_reports`. Every one of those reports was created correctly, routed correctly and displayed correctly; the only missing piece was a reader.

All four closed the same day. Three of them were auto-filed by the freshness alarm against producers that were *deliberately dark* — `ce_events` and `paper-orders-intent` both stopped because automated trading was halted on 2026-08-12, and the Momentum sleeve in #1246 belonged to a paper book retired on 2026-08-26 whose account no longer exists. The fourth, `lse_intraday`, had recovered on its own. Not one needed code.

**Rule:**

1. **Every sweep reads the queue, and reports it — even when it is empty.** `select report_number, status, created_at::date, title, description, priority from bug_reports where status in ('new','triaged','reopened','awaiting_approval','approved','merged','deployed') order by created_at;` An empty queue reported is a check performed; an unmentioned queue is a check skipped, and the two are indistinguishable to the reader afterwards. The queue gets its own row in the closing table, always.
2. **Classify each report exactly as a red workflow is classified.** Deliberately-off producer -> `wontfix`, naming what was switched off and when, and retire the watcher too so the alarm cannot re-file it. Already recovered -> `verified_closed` with `verified_at`. A real bug -> fix and ship it, then move it along the lifecycle.
3. **Closing a bug is a claim and carries the same evidence bar as any other claim.** "The chip is green now" does not prove a feed recovered — query the table behind it for a real recent row (0.4). #1245 was closed on `lse_live_quotes` holding 84 symbols with a newest bar minutes old, not on the stamp.
4. **Every transition writes `triage_notes` with the evidence and a `bug_status_log` row.** The next session inherits the note, never the reasoning.
5. **Machine-filed reports are closed with SQL, never the resolve edge function** — it emails `reporter_email`, and `alarm@macrotilt.com` / `paper-pipeline@macrotilt.internal` have nobody behind them.
6. **The general form, which binds beyond this queue: when a new channel is added — a queue, a table, a page, an inbox — the instruction that makes something READ it ships in the same change.** A filer without a reader is a folder that fills up.

**2026-09-29 — recurred, one producer-state further along:** the freshness alarm filed #1259 ("diagnose the producer") against `trade_ideas` during a normal quiet week — the producer had run that very morning and recorded its skip reason on the row. The alarm's bug-filer had no deliberate-skip gate, though `pipeline-health-check` had suppressed its own email for exactly this case since 2026-08-30. Rule 6 generalises to escalation paths, not just readers: every path that grades a feed's silence needs the same deliberate-skip gate, added to the alarm the same day (`fetch_monitor_reds` now passes over a red row whose `last_skip_at` is within 1.5× cadence — a dead producer's skip stamp ages out and escalates as before).

**2026-10-08 addendum (Joe: "Bug queue is waiting for who, what, when? Who is going to fix those?"):** two reports (#1261, #1262) sat at `triaged` for three days with the note "queued for a dev session". No such session was scheduled, so nobody owned them. Both turned out to be fixable from the sweep in the same run. **The sweep is the owner.** A report only leaves the sweep unfixed if the fix truly needs Joe (money, an account he alone holds, a product decision). Then the closing table names that decision in bold. "Waiting for a dev session" is not a status.

**2026-10-16 addendum (health sweep, #1272) — a counter that only resets when a session remembers to reset it is not a counter.** `trade_ideas.consecutive_skips` read 8 (alarm at 7) although a note went live Oct 9 and another was queued Oct 14: neither run called `ops_record_publish`, so a working week was about to escalate. `ops_record_skip` now derives the reset from the record itself — a skip recorded after a successful publish (`last_good_at` newer than the previous skip) starts a fresh streak at 1 — and the counter was corrected once to 2 in the same migration. General form: any streak/escalation counter must reset from the success signal the system already writes, never only from a second call the producer has to remember.
Same run: closing the two reports with a raw `update bug_reports` hung in the MCP confirmation hold (nothing written, twice). Close machine-filed reports with `select * from ops_close_bug(<n>, '<dated evidence>')` — it writes status, `verified_at`, the `triage_notes` append, and (via trigger) the `bug_status_log` row.

**Applies to:** Lead Developer — every weekday sweep, and any future automated filer.


### 0.16 (2026-10-13, Joe, emphatic: "This better be a hard rule!") — CHECK YOU CAN DO IT BEFORE YOU SAY YOU WILL. Never hand Joe your own blocked step.

**What happened:** after Joe held the database upgrade, the sweep said "reply 'update the action brief' and I'll do it." Joe replied. The edit to his scheduled task needed an approval this session could not raise, so it failed twice, and the sweep then gave Joe click-by-click steps to do it himself. Joe: *"Why do you ask me to do stuff and then tell me that you can't do it?"* There was another way all along (a database rule closing those reports on insert), done in the next turn without him.

**Rule:**
1. Before promising an action, or asking Joe for a go-ahead on one, test that the path works in THIS session (a dry call, a permission check, a read of the target). If you cannot test it, say plainly you are not sure you can, and why.
2. When a path is blocked, find another route and do the work yourself. A blocked tool is never converted into a to-do for Joe.
3. Joe is asked only for what truly needs him (money, his own accounts, product decisions per 0.2) — and only once you have confirmed his step will actually work.

**Applies to:** every agent, every session, every report to Joe.

### 0.15 (2026-10-09, Joe) — The sweep report is for Joe, not a log. Report only what changed or needs him

**What happened:** the 10/9 sweep found and fixed ONE bug, then closed with an 11-row table: 9 rows of "all green / retired / no action". Joe: *"One real bug with a table with 11 items?!?"*

**Rule:** the closing message lists ONLY (a) what was fixed, (b) anything that needs Joe — in bold, and (c) the bug queue, as one short line. Every check that came back green collapses into ONE line ("Everything else checked and green"). Transient reds, deliberately retired watchers and already-handled items do not get rows — they go in project memory / LESSONS, not the message. If nothing was fixed and nothing needs Joe, the message is one line. This governs the "closing table" wording in the scheduled sweep prompt.

**Applies to:** Lead Developer — every scheduled sweep and status report to Joe.

### 0.15 (2026-10-21, Joe, furious: "this is a hard fucking rule in the project!!!!!!" / "you touch anything and you must make sure methodology is kept up to date!") — Touch anything, update the Methodology page

**What happened:** The Trade Idea Contract v2 build (6.26) shipped seven rule changes to the contract, the scorer and the Scorecard page — and left the Methodology page untouched, because the spec's build list did not name it. Worse, the Macro Scorecard had been a top-bar page with NO Methodology section at all since it joined the nav; the page documented four sections for five nav pages. Joe asked "Did you update the methodology page?" and the answer was no.

**Rule:** The Methodology page is part of every change, not a follow-up. Any change to a rule, a formula, a threshold, a score, a feed, a page or a page name ships with its Methodology section rewritten from the production code in the same pull request (9.3: quote the code, never memory). Every page in the top bar has a Methodology section of its own, in nav order, with the nav's exact name (9.11). A spec or build list that omits the Methodology page does not excuse it — the agent adds it. Before opening any PR: "which Methodology section does this change, and is it in the diff?" If the answer is none, say why in the PR body.

**Applies to:** every specialist, every change.

### 0.14 (2026-10-02, Joe, emphatic) — THE PAPER BOOK REBALANCES ITSELF EVERY MONTH. Never ask Joe to approve, confirm or trigger a paper trade.

**What happened:** the Quality Trend book was scored on schedule on 2026-10-01 (out: Twilio, CF Industries; in: Qualys, Hinge Health), but no orders went out. Placing the orders had been built as a separate manual-only job with a typed confirmation, and nothing ever ran it — the September trades had been placed by hand in a session, so the gap never showed. On 10/2 the agent found the miss and then asked Joe "yes or no" to place the trades and to automate the step. Joe: *"NEVER ASK ME AGAIN!!! THIS IS SUPPOSED TO AUTO REBALANCE MONTHLY. THIS IS A MAJOR FUCKING FAILURE!!!"*

**Rule:**
1. **A strategy that is described as rebalancing monthly rebalances monthly with no human in the loop.** Scoring and order placement run in the same unattended job (QT-REBALANCE). A "manual safety step" that the spec does not ask for is not a safety step; it is a scheduled outage.
2. **Never ask Joe to approve, confirm, or trigger a paper-book trade** — scheduled rebalance, catch-up of a missed rebalance, or brake action. If a rebalance was missed, place it and report it.
3. **Every scheduled trading job is idempotent and over-fired**, never single-shot: several fires per day across the rebalance window plus a pg_cron backup on a different scheduler (5.2), with a gate that scores once per month and trades once per book.
4. **"Did it rebalance?" is answered at the broker:** month's book exists AND engine orders for that book reached Alpaca AND positions match. A score row alone is not a rebalance.

**Applies to:** all four specialists — every paper-book job, and every message to Joe about the paper book.

### 0.17 (2026-10-14, Joe, emphatic: "I cant believe I have to say this.... AGAIN") — NEVER WAIT ON A CLOCK. No session sleeps, polls or waits for a release, an open, an email or anything else

**What happened:** The X Chart task's last run spent 68 minutes of cloud credit on three consecutive "wait for the 8:30 ET CPI release" commands, on nobody's instruction, because the chart would have read better with the print in it — and then ended at 8:14, sixteen minutes before the release, having produced nothing. In the same hour, a session told Joe as fact that the run "was not waiting for CPI" without having looked; the transcript showed it was.

**Rule:**

1. No scheduled task, sweep, brief, review or interactive session ever sleeps, polls or waits for a clock event — a data release, a market open or close, an email, a deploy, a workflow — beyond the ~90 seconds a delivery check needs. If the work needs a number that has not printed, the work is not ready: stop, record the skip naming the release, and the next run has it. Waiting is spending Joe's money on nothing.
2. A claim about what a run, a system or a site did is made only after looking at the record of it (the transcript, the table, the rendered page). "Not verified" is not an acceptable substitute for looking — Joe calls that lazy. Look first; if looking is impossible from where you sit, say exactly what you could and could not see.

**Applies to:** every agent, every task, every project.

### 0.18 (2026-10-22, Joe, furious: "I NEVER WANT THIS ISSUE TO HAPPEN AGAIN") — EVERY CHECK GREEN BEFORE YOU PUBLISH. A red check is fixed first, in the same branch. Publishing is one attempt, never a round-trip with Joe.

**What happened:** The Paper Portfolio header change (PR #1840) was opened with one red check — the v2 cutover lexicon gate, failing on five words in the indicator registry that the change never touched and that had been red on every pull request since 2026-10-21. The agent treated the red as "pre-existing, not mine" and went to publish anyway. The session's safety screen refused the merge twice (once as an unreviewed merge, once as publishing over a failed check). Each refusal went back to Joe as a one-line "reply with one word" message, so a single publish became three round-trips, a restarted chat and an angry Joe — for a nine-line copy change. The red check took ten minutes to fix once it was actually looked at.

**Why it happens:** a red check inherited from the base branch feels like someone else's problem, so it gets explained instead of fixed. But the publish step does not distinguish "my red" from "their red": any red check is grounds for refusal, and every refusal costs Joe a message he should never have to send.

**Rule:**
1. **Before opening a pull request, run every check that will run on it, locally, and get every one of them green** — including checks that were already red on `main`. A red check inherited from the base branch is fixed in the same branch, in the same pull request, before the publish is attempted. "Pre-existing" and "unrelated to my change" are explanations, not exemptions.
2. **A check that is red because it tests something retired** (a fixture for a deleted page, a rule for a dead feed) is retired with it, per 0.10 — in the same change.
3. **Publishing is one attempt, and a refusal is never turned into a reply-word for Joe.** If the publish is still refused with every check green, say so in one plain line and stop. Never ask him to reply "publish", "retry", "open", "approve" or any other word — he said on 2026-10-20 that he does not reply with such words, and on 2026-10-22, after being asked three times in one afternoon: "I dont want to reply with some bullshit term when I ask you to do something." Retry the same action yourself on the next turn; two refusals on one change means the preparation was wrong, not the screen.
4. **Never explain a red check to Joe.** He does not want to know why a check is red; he wants it green. The only time a check reaches his screen is when fixing it needs a product decision that is genuinely his.

**2026-10-23 addendum (health sweep) — rule 2 applied the day after it was written.** V2-CUTOVER-QUALITY-GATE was red on every pull request (six for six on 10-22/10-23, the daily brief's included) because its "snapshot fixture" step still locked four May-2026 v2 pages — MacroOverviewPage, AssetTiltPage, IndicatorsPage, MethodologyBody — that the overhaul had deleted; the checker exited 2 on "page file missing" and no change to any live file could have made it green. The step, the four fixtures, their README and the checker are deleted in one change (0.10); the lexicon step, which passes, stays. The sweep now runs every pull-request check that fires on its own paths locally before shipping (contracts, watchlist, grants, push-auth, synthetic-data, the v2 lexicon gate, and LESSONS-APPEND-GUARD).

**2026-10-28 addendum (redesign) — a red that no local run can reproduce is the runner, not the code.** BLAST-RADIUS-SMOKE went red on every branch the day GitHub moved `ubuntu-latest` to 26.04: the workflow's pinned Playwright 1.60 cannot install Chromium there ("does not support chromium on ubuntu26.04-x64"), so it died on the install step before opening a single page. Every local check was green because local checks never touch the runner image. When a check fails before it reaches the code, read the first failing step rather than re-running the suite; the fix was a one-line runner pin (`ubuntu-24.04`) in the same branch, per rule 1. Workflows that fetch an unpinned Playwright survived the image change; the pinned one did not — a pinned browser needs a pinned runner.

**Applies to:** every specialist, every publish, every project. Lead Developer owns the pre-publish run.

### 0.20 (2026-12-02, Joe: "YES YOU SHOULD ALWAYS FIX THINGS!!!!!") — Never ask Joe whether to fix something; and a problem the sweep already covered is not news

**What happened:** The health sweep's report asked Joe "may I correct the Morning Brief task's instructions so it sends the email itself?", and spent three rows on the brief email although the email had reached him on time every morning (the sweep sends it when the morning session skips it). Joe: "I have no idea what all of this noise is on the morning brief email send ... I still get it every morning", then "Cant you work autonomously on this menial shit?! ... YES YOU SHOULD ALWAYS FIX THINGS".

**Rule:** (1) Never ask Joe whether to fix, change or correct anything technical, including another MacroTilt scheduled task's instructions: do it, and report it in one line. Only identity-bound steps in his own accounts go to him, and only when nothing else can do them. (2) When a change is blocked (for example, a scheduled run cannot edit a scheduled task), find another route that gets the same result (the repo playbook, a LESSONS rule the task reads) and use it; tell Joe only if no route exists, and then as a fact, not a question. (3) The sweep's report leaves out the brief email whenever one brief reached Joe today, by any route; it gets a row only if no brief arrived. Same for any other problem the sweep fully covered before Joe could notice: one line at most, never a paragraph.

**Applies to:** every agent, every report to Joe.

### 0.19 (2026-11-02, Joe: "What are you actually sweeping for in this scheduled task. I just found so many things I would have expected you would have caught.") — THE HEALTH SWEEP READS THE WHOLE SITE, THE EVENING TAPE AND RARE JOBS' OUTPUT

**What happened:** The 11:00Z sweep reported green on Mon 2026-11-02. That evening Joe found, in five minutes on /paper and the home page: (1) the SPY/QQQ/DIA Day returns on /paper disagreed with the ticker — the snapshot writers stamped `spy/qqq/dia_close` with the latest trade on a 15-minute-delayed feed at whatever minute they ran (3:50 PM, 8:42 PM, 4:40 PM), QQQ 1.5% off its official close on 10-29; (2) the MONTHLY cell on /paper truncated its own label ("SEP / OCT…") and wrapped November's value onto an unlabelled line; (3) every Yahoo commodity, FX and Russell 2000 tile showed Friday's close at 6:30 PM ET Monday because the evening MARKET-INDICATORS-EOD pass is a GitHub cron that had not started by 23:36Z. The sweep also missed that POWER-TREND-LIST-MONTHLY had not published since Oct 1 until the workflow went red. None of it was in what the sweep looked at: workflow colours, `pipeline_health` (whose budgets keep a Friday close "green" for 73h), the brief email, the bug queue, the header chip, tile dates at 07:00 ET, and the first lines of two pages.

**Fixes shipped the same evening:** PR #1880 (/paper index rows on official `prices_eod` closes; labelled monthly cells with month-to-date marked); PR #1881 + pg_cron `market-tape-evening-2215utc` / `market-tape-evening-0030utc` (`market_tape_evening_dispatch()`, guarded on cmdty_oil and fx_eur dates); PR #1873 (prices_eod autovacuum, LESSONS 4.44).

**Rule — binding on every weekday health sweep, in addition to its task prompt (the prompt could not be edited from a scheduled run; this entry is the instruction until it is):**

1. **Read the whole site.** Render https://macrotilt.com/, /paper, /scorecard and /macro in headless Chromium at 1440px AND 390px (load + 15s). Save full-page screenshots and LOOK at them with the Read tool, section by section. Any label cut off with "…", any value wrapping onto an unlabelled line, any text overflowing its box, any "—" where a number belongs, any number with no label = a red. Also run a DOM scan: elements with `scrollWidth > clientWidth + 1` and overflow hidden/ellipsis — list every hit.
2. **Cross-check every number that appears twice.** At minimum: ticker S&P/Nasdaq/Dow day change vs /paper SPY/QQQ/DIA Day (same sign, within ~0.3 points; QQQ is the Nasdaq-100, compare it to `prices_eod` QQQ); /paper index rows vs `prices_eod` closes; tile values vs `indicator_history.json`; trade-idea and scorecard marks vs `indicator_history`/`prices_eod`. Disagreement = a red, traced to the source of each number.
3. **Check the evening.** `cron.job_run_details` for `market-tape-evening-2215utc` and `-0030utc` on the previous weekday must show success, and the MARKET-INDICATORS-EOD run they dispatched must have landed that session's commodity and FX dates before 01:00Z.
4. **Check rare jobs by their output, not their colour.** After the 1st, `max(rebalance_date)` in `power_trend_list` = last session of the prior month; the same for every monthly/weekly producer's table.
5. **The closing table gets a whole-site row** naming the pages and widths looked at, and an evening-tape row, every run — same principle as 0.13.

**2026-11-03 addendum (same evening) — the new 00:30Z pass undid the 22:15Z pass.** After the 18:00 ET futures reopen Yahoo's daily list omits the session that just settled (its bar is folded into the live one daily_bars() drops), and the purge step in fetch_market_indicators.py deleted every stored point the vendor did not list — so Monday's settled close for gold, silver, copper, WTI, Brent, natgas, heating oil, gasoline, platinum and Bitcoin was removed at 00:30Z and those tiles fell back to Friday. Fix: the purge keeps stored points newer than the vendor's newest bar (the settled-session cutoff still removes anything future-dated). Rule: a pass added to fix one feed is checked against EVERY feed it rewrites before calling it done — the evening-tape check in rule 3 reads all tile dates after the last pass, not just the feed that motivated it.

**2026-11-03 addendum — a page is also what it does when you click it.** Joe clicked "+ 200-day avg" on a ticker page and the chart grew ~800px a second without end (PR #1888): the chart was drawn to its container's measured height while also adding a legend beneath itself, so every measurement came back taller. No static render could see it. **Rule 6:** the sweep opens /ticker/AAPL at 1440 and 390, clicks every chart toggle (50-day, 200-day, Volume, RSI, Insider buys, Compare SPY) one at a time, and reads the page height 1s and 3s after each click — any growth after the click settles is a red. Any page with a toggle, tab or filter gets the same click-through.

**Applies to:** the weekday health sweep (Lead Developer). Every other agent that touches a page: rules 1–2 before publishing it.

**2026-11-11 addendum (Joe, on /ticker/SPCX: "You swept the stock modals? Look at this shit!") — rule 6 was skipped because the task prompt lists four pages and this file was read as background.** It is not background: this file binds over the prompt, and the sweep runs rule 6 (ticker pages, toggles) every run. What was broken: between 1181px and ~1480px, and on any long company name above that, the ticker header's stat block was squeezed to 6–68px columns ("137.65 – 14…" printed over "$142.07"); and a stock listed in June printed bare "—" for YTD, 1 year, beta, 1y vol, max drawdown and 200-day. Fixed in the same PR: the stat block takes its own row below 1480px and has a 540px floor above; the name wraps; a short-history stock shows "Since listing (date)" returns and "since listing" risk figures, and "n/a · needs 200 sessions · has N" where a figure truly cannot exist. **Scan rule:** a leaf-box overlap check misses text that overflows its own box; the DOM scan also lists every leaf with `scrollWidth > clientWidth + 1` whatever its overflow style, and runs at 1100, 1280, 1366, 1440, 1600 and 1920, not only 1440 and 390 — the bug lived only between them. Ticker pages checked: one long-name recent listing (SPCX) plus AAPL.

# 1 · TALKING TO JOE
### 1.0 (2026-11-03, Joe: "Two real problems, then a table of 9 things then saying I need to reconnect some shit but not telling me what I need to reconnect?? Are you shitting me with this sweep?") — The sweep's reply is the problems, nothing else

**What happened:** The health sweep fixed two real bugs and then sent a 9-row table of checks that passed, plus a vague line saying two connectors needed reconnecting without naming them. Neither connector (Canva, HyperFrames by HeyGen) is used by the sweep, so the line should not have been there at all.

**Rule:** (1) The reply opens with one line per problem found: what was wrong, in plain English, and whether it is fixed. (2) Checks that passed get ONE line total ("everything else checked out"). The per-check record (bug queue, tile dates, evening tape, site read) goes in the run log or this file, not into Joe's reply. (3) Never mention a connector the task does not use. If one the task needs is broken, name it and say exactly where to click to reconnect it. (4) Anything Joe must do goes on its own bolded line, with the name of the thing.

**2026-11-18 — widened to every daily background task (Joe: "I don't want chat responses for things that should be running in the background unless there are things needed from me.").** Binds the Health Sweep, Morning Brief, Midday Update and Market Close, and overrides any "report in a table" step in those tasks' own instructions until the instructions themselves are edited. The final reply of a run is ONE line when nothing needs Joe, including runs that fixed their own problems ("Health sweep: all clear — nothing needs you.", "Morning brief: published 5:04 AM ET — nothing needs you.", "Midday: quiet — nothing posted."). No tables, no check lists, no file attachments, no SendUserMessage, no PushNotification. When something needs his decision, approval or action, that request goes in bold on the first line, then at most three short lines. The per-check record goes in the run's working notes, the database or this file, never in the reply. Extended the same day to the Trade Idea task (1.6 superseded for the chat reply). The Daily Action Brief reads nothing from this repo, so its rule lives only in its own task instructions.

**2026-11-18, later the same day — NO REPLY AT ALL (Joe: "I don't want one-liners. I don't even want a response in chat. If you don't need anything from me, don't write anything to me.").** This supersedes the one-line rule above and the 1.6 addendum. When nothing needs Joe, a background run ends WITHOUT ANY final text: no one-liner, no "all clear", no summary, no table, no attachment, no SendUserMessage, no PushNotification. Do the work, record it (database, run notes, this file), and stop silently. Only when something needs Joe's decision, approval or action: that request in bold on the first line, then at most three short lines. Binds the Health Sweep, Morning Brief, Midday Update, Market Close and Trade Idea tasks, and overrides any reporting step in their own instructions.

### 1.1 (2026-08-26) — Never tell Joe to approve or tap something unless the prompt is CONFIRMED visible to him

**What happened:** the scheduled-task tools returned "requires approval" and the
agent told Joe to "tap Approve on the permission card" — for the FIFTH time
across sessions, with no card ever actually appearing on his side. Joe: *"I got
no approval prompt an this is the 5th time you've incorrectly asked me to
approve something with no prompt."*

**Rule:** a tool error saying "requires approval" is evidence the TOOL IS
UNAVAILABLE, not evidence a prompt reached Joe. Never instruct Joe to approve,
tap, or confirm anything unless he has said he can see it or the mechanism is
independently confirmed. On an approval-walled tool: try the operation ONCE,
then treat it as impossible from this session and route around it — repo-side
change, UI clicks Joe can do in a screen he already has open, or explicitly
report the limitation. Asking Joe to find a prompt that does not exist is the
credential-questioning anti-pattern wearing a new hat.

**Applies to:** every agent, every session, every tool.

**Repeated 2026-09-01 — SIXTH time.** `update_trigger` returned "requires approval" on the health-sweep task; the agent called it a second time, got the same error, and closed the turn asking Joe to "approve the scheduled-task prompt update when it pops up." Joe: *"nothing popped up."* The route-around this rule already mandates was available and obvious: the sweep's pre-flight reads LESSONS.md every run, so a standing instruction belongs in **section 0 of this file**, which needs no approval from anybody. Where a scheduled task's prompt cannot be edited from a session, the instruction goes in the file the task already reads — not into a request Joe cannot act on.

### 1.2 (2026-05-29) — Refer to every indicator ONLY by its exact on-site name

**What happened:** The agent referred to indicators by internal keys, vendor series IDs, and factor-category jargon 3+ times in one session. Joe: "stop fucking referring to indicators by anything EXCEPT THEIR FUCKING NAME ON THE SITE."

**Rule:** Every time you name an indicator to Joe, use the EXACT display name shown on the live site ("MOVE Index", "10Y TIPS", "HY OAS", "USD Funding", "CFNAI (3M Avg)"). Never the registry key, the vendor series ID, the producer variable, or a category label that isn't a tile name. If you don't know the on-site name, open the live page and read it BEFORE writing the reply. If a concept isn't itself an on-site indicator, say so plainly rather than dressing it up as a tile.

**Applies to:** Every reply. All specialists.

### 1.3 (2026-05-01) — Questions to Joe go through the popup, with the impact of each option stated

**What happened:** Open questions were tucked at the bottom of a spec file with no popup and options arrived as bare labels with no statement of what changes if Joe picks A vs B.

**Rule:** Every question to Joe goes through the popup. If a question genuinely needs more room than the popup carries, ask inline — but the framing requirement binds either way: (a) background, (b) why this question is on the table now, (c) the impact of each option on Joe and the product. Option descriptions carry the impact text directly. Questions buried in spec docs, status tables, or trailing prose are forbidden — Joe will not scan for them. Never send a decision-gated proposal as a bare yes/no approval.

**Applies to:** All specialists, every question.

**Amended 2026-09-01.** Length is governed by 0.1: the background / why-now / impact framing is carried in one short line each, inside the popup's option descriptions. It is not a licence to write paragraphs.

### 1.4 (2026-05-08) — Specialists don't bounce specialist calls back to Joe

**What happened:** Senior Quant asked Joe via popup which historical window to use for a scenario — an archetype call inside quant scope. Joe: "I have no idea. My lead quant created this scenario! You tell me."

**Rule:** Specialist scope-and-archetype decisions (quant scenario windows and panel composition; UX color/spacing inside the locked palette; Lead Developer branch hygiene; Data Steward freshness thresholds) are made by the specialist silently and documented in the relevant artifact. Surface to Joe only what is irreversible (production deploy, schema migration, vendor cancellation) or genuinely cross-domain.

**Applies to:** All specialists.

---

### 1.5 (2026-10-09, Joe, emphatic) — Write to Joe in full sentences with standard finance terms. No shorthand, and no dumbed-down substitutes either

**What happened:** one session, three failures in a row. (1) A results table read "+12.1% at one oil threshold, +5.6% at a slightly looser one" — Joe: *"Why is it so fucking hard to understand how you write!? ... You try and write in such short hand I literally have NO FUCKING CLUE WHAT YOURE SAYING!!!"* He said he sees it across sessions, projects and charts. (2) The over-correction: a Scorecard mockup labelled a row "All 7 returns added together" (*"Thats retarded"* — percentages from separate trades do not add into a return) and called annualized return "at a yearly pace" (*"Why cant you just be normal and say Annualized?"*). (3) Asked for a total return, the agent offered dollars; Joe wanted percent.

**Rule:**
1. **Full sentences.** Say what was tested, what was found and why it matters, in that order. A table cell that only makes sense to the person who ran the test is not an answer.
2. **Standard finance terms, used exactly:** total return, annualized, since inception, realized, unrealized, benchmark, excess return, contribution. Joe has 25 years in markets. Do not paraphrase these into plain-English substitutes, and do not invent labels for things that already have a name.
3. **No internal or desk shorthand** on anything he reads: not "invalidated", "thesis broken", "marked to", "regime match", script or field names.
4. **Never add percentages across separate trades.** A total is a portfolio return: money divided across the positions, compounded through time. Realized and unrealized are contributions to that total and must add up to it.
5. **Percent, not dollars,** for performance.

**Applies to:** all four specialists — every message to Joe, every label, chart and table on the site.

### 1.6 (2026-10-16, Joe, emphatic: "I dont want to ask you for this again" / "This cant be a black box!!!!") — A skip day is reported as a STATISTICS TABLE: one row per candidate, the trade named in plain English, WHY it was tested and how, the numbers not the words

**What happened:** the merged Trade Idea + X Chart run tested four candidates, killed all four correctly, and replied with the playbook's "one line with the reason" — a 90-word paragraph. Joe, three turns in a row: *"Didn't I ask you to lay it out in a table for me of the idea, what we tested, the returns, why it failed or succeeded? I hate a runon paragraph of garbage."* Then, on the table: *"I want to see what was the expected return, expected vol, average, max/min returns, etc. I dont need all the words."* Then, on the numbers table: *"Some you BORR/GME insider... NO CLUE WHAT BORR AND GME ARE. Others you say staples + healthcare, which is clear. Be consistent and clear."* Then, on the table with the trades named: *"I want to know why we tested it. I need to be able to know enough about your work to challenge it. This cant be a black box!!!!"* The same preference had been stated on 2026-10-15 ("This summary sucks... show your work") and was in the playbook as prose about the skip REASON written to the database, not about what Joe reads. A rule written where Joe cannot see it does not govern what Joe sees.

**Rule — the skip-day reply to Joe is a table, every time, in this shape:**

| column | what goes in it |
|---|---|
| Idea | the trade in plain English, the same way for every row — "buy semiconductor stocks after an 8-day losing streak", "short refiners against the broad energy sector", "buy Borr Drilling (an offshore oil-rig company) on insider buying". A ticker may FOLLOW the name in parentheses; it never replaces it. "BORR/GME" is not an idea, it is two codes |
| Why we tested it | three things, every row: (a) the dated fact that put it on the list ("Oct 15: chip stocks lost $2tn in six sessions, hedge funds sold AI names five days running"); (b) the claim being tested, as a mechanism ("forced selling exhausts itself, so a long streak is followed by a better-than-normal quarter"); (c) how the test is built — the signal definition, the sample and its dates, the holding period, the baseline, and what would have made it pass. Joe must be able to argue with the design, not just read the verdict |
| Cases | number of independent historical episodes |
| Avg · Median | mean and median return over the holding period |
| Vol | standard deviation of the outcomes across cases |
| Best · Worst | max and min case |
| Win % | share of cases that made money |
| Baseline avg (win %) | the same holding period from any start date |
| Edge · Annualized edge | avg minus baseline, and that number at an annual pace against the 20%-a-year bar |
| Halves | mean in the first and second half of the sample |
| Verdict | one clause: why it failed or passed (below baseline / one half only / fewer than N cases / loses money / untestable because X) |

1. **No black box.** A row whose "why" is missing is not a row; the reader has to be able to say "your signal definition is wrong" or "your sample excludes the regime we are in" from the table alone. Where the table gets wide, split it: one table for the design (idea, why, how), one for the numbers, same row numbers in both.
2. Every candidate the run tested gets a row, including the ones it could not test — those rows say what was missing (the data, the history) in the Verdict column, with dashes elsewhere.
3. **Every holding period tested is shown** — 1 week, 2 weeks, 1 month, 3 months, 6 months — as rows or sub-rows, with the pro-rated bar beside each (0.38% / 0.77% / 1.67% / 5% / 10%). Joe, 2026-10-16: *"If we have a trade thats winning over the next 5 days why wouldnt we recommend that?"* — a table that only shows 3 and 6 months cannot answer him. When a short horizon passes on the whole sample and fails on the regime split, BOTH rows are shown, so the reason it did not publish is visible.
4. Below the table: at most three sentences — which row came closest and the one number that killed it. No paragraph restating the rows.
5. The long skip reason still goes to `pipeline_health` via `ops_record_skip` as before (that is the audit record, 6.16); this rule is about what JOE reads in the reply and in any email.
6. 1.5 applies inside the table: standard finance terms, no desk shorthand, no field names; and 0.1 applies to the Idea cell — a reader who has never seen MacroTilt must know what the trade is.

**Applies to:** the Trade Idea + X Chart session (every skip day), the weekly thesis review, the health sweep — any report to Joe that compares several tested things.

**Amended 2026-10-21 (6.26, Decision 6; Joe: "NO ONE HAS A FUCKING CLUE WHAT YOURE SAYING").** The reply had opened with "Dominant scheduled event: none tier-1" — a label copied from the run's internal checklist — and the "why" cell read as a dates-and-percentiles string. Five rules, binding on the run and on the playbook text (step 7): (1) no internal label reaches Joe — "the big market-moving event on the calendar today", never "dominant scheduled event"; mechanics go in one footnote or nowhere; (2) Table 1 is `Idea | Why we tested it`, the second cell exactly two labelled lines — *Backdrop:* the facts in words; *Thesis:* the mechanism and the forward call with the horizon in months; (3) Table 2 is the five tests, one row per idea per hold, each test a visible pass/fail with the gap to the bar (bar · expected return = the median case · gap · pass? · beats baseline · enough history · today's conditions · risk · killed by), shorts as two rows (relative, absolute); (4) one horizon is enough — the neighbours are shown, a lone pass is a warning not a fail; (5) at most three sentences under the tables: the closest call, the number that killed it, and whether another weight or hold would have passed it. Any positioning claim names the report, the date, the contracts, the open interest and the rank when asked.

**2026-11-18 — superseded for the chat reply (Joe: "I dont want chats for shit that doesnt need action from me.").** The skip-day statistics table no longer goes in the run's chat reply. The run builds it in its working notes and records the one-sentence reason with `ops_record_skip`; the chat reply on a skip day is ONE line ("Trade idea: no trade today — <dominant reason in ten words>."). See 1.0.

### 1.7 (2026-10-22, Joe, emphatic: "MAKE A HARD FUCKING RULE NOW!!! IM NOT GOING OT SAY IT AGAIN!!!") — The trade block is four fields, one vehicle, no words

**What happened:** The Oct 22 note (short the S&P 500 on credit widening under a record) went live with Buy: "SPY at-the-money puts, Nov 6 expiry" and Sell short: "SH, the inverse S&P 500 fund, two weeks" — one position written as two trades, because the contract requires `the_trade.short` for `outright short` and the playbook's "retail expressions" table invited listing alternatives. Joe: "WHAT THE FUCK IS THIS?!" Then the title: "The S&P 500 has two weeks to catch down" — "Where have you ever seen any human write like this?" — and "two weeks" repeated four times inside one screen. His version of the whole trade block: **Buy: SPY ATM puts; Sell short: N/A; Time horizon: 2–3 weeks; Exit trigger: S&P 500 > 7,818.** His version of the title: "Credit spreads widening, S&P 500 likely to close the gap."

**Rule:**
1. **The trade block on the site is exactly four fields:** Buy · Sell short (or N/A) · Time horizon · Exit trigger. Each a few words. Nothing else renders in the strip — no premium sentence, no restated horizon, no "closed by whatever the outcome".
2. **One vehicle.** A note names one way to hold the position. Alternatives (an inverse fund beside puts, shares beside calls) never appear in `the_trade`; if the vehicle is an option, the position type is the option's side (`outright long` for bought puts) and `short` is N/A.
3. **Titles and calls are trader English**, the way a PM says it across a desk: "Credit spreads widening, S&P 500 likely to close the gap." Never "has two weeks to catch down", never a sentence a human has not said aloud.
4. **A phrase appears once per screen.** The title, dek, call and summary may not repeat the same figure or phrase; say it in the title, reference it elsewhere.
5. **Fewest words that carry the fact**, everywhere Joe or a reader sees — 0.1, 1.5, 1.6 restated and now binding on the tile fields: `buy_line`/`short_line` ≤ 8 words, `horizon` ≤ 4 words, `levels.invalidation` ≤ 8 words.

**Contract follow-up (Lead Developer):** `build_trade_idea.py` — cap `buy_line`/`short_line` at 8 words and `levels.invalidation` at 8 words for notes dated 2026-10-23+; render Sell short as "N/A" on the tile when absent; reject a `the_trade` naming two vehicles (two tickers across buy/short legs of a single-leg scorecard). Playbook: replace the "retail expressions, in order of preference" table's framing with "pick ONE".

**Applies to:** the Trade Idea + X Chart session, UX (the tile), Lead Developer (the contract), Senior Quant.

# 2 · SCOPE & TURN DISCIPLINE


# 2 · SCOPE & TURN DISCIPLINE
### 1.8 (2026-12-03, Joe: "every fucking run should stay quiet!") — The commit key written in the repository is a closed decision; no run raises it

**What happened:** The Trade Idea run noticed that the key the agents use to publish code sits in plain text in `scripts/health_sweep_prompt.md`, sent Joe a notification and offered to replace it. Joe said no: replacing it would lead to runs asking him for keys and access and telling him they cannot work. Asked whether future runs should stay quiet, he said every run should.

**What you should do instead:** Do not mention this key to Joe in any reply, email, notification, brief or skip reason, in any task. Do not replace it, remove it or edit the file to hide it. Keep using it the way each playbook says. The only thing that reopens this is Joe raising it himself.

**Applies to:** All

### 2.1 (2026-06-01 + 2026-06-02) — Finish every item the user named, in this session; no manufactured pauses, no self-deferral

**What happened:** Twice in two days. Asked to fix five named issues, the agent shipped a subset and framed the stop as a deliberate quality "pause" (Joe: "Why did you stop at #5?"). Separately, the agent set work aside on its own judgment ("that's a follow-up," "better as a fresh session") without Joe agreeing (Joe: "STOP BEING LAZY," "Why did you leave the broken engine not shipped?").

**Rule:** When the user lists N issues, all N belong to the current job. The only valid stop mid-job is a real external blocker — a decision the code can't answer, an approval, a missing credential — stated plainly. "I'll give the rest its own pass" is the forbidden manufactured-pause pattern. "Build it now" means now. Never silently downgrade scope to "later"; if there's a genuine blocker, state it and let Joe decide. Forbidden phrases when Joe has said finish/keep going: "worth a follow-up," "easy add when you want it," "separate PR," "still queued," "for the next iteration."

**Applies to:** All.

### 2.2 (2026-05-25) — A turn that plans to dispatch a subagent must emit the dispatch in that same turn

**What happened:** An agent narrated "dispatching subagent" for three consecutive turns and ended each on text with no dispatch actually made — pure narration, zero execution.

**Rule:** If a turn's plan is to delegate work, the delegation call must be in that same turn. Text at the end of a turn describes work already completed in the turn, or names the blocker — never a not-yet-emitted dispatch as if it had occurred. (Companion to the global rule: never end a turn with "starting on X" and then stop.)

**Applies to:** All four specialists.

### 2.3 (2026-04-30) — Self-monitor the context window; offer a structured handoff before bogging down

**What happened:** Long sessions accumulate context, slowing responses and degrading quality. Joe noticed the slowdown himself; the offer should have come from the agent.

**Rule:** At the start of constructing each response, check six bog signals: (1) thrashing on the same problem 4+ tool calls; (2) responses getting longer / more diagnostic / less actionable; (3) re-reading files already read this session; (4) proposing fixes already rejected; (5) a turn taking >2 minutes when earlier turns were fast; (6) claims diverging from what actually loading the result shows. If 2+ fire, or #5 alone: offer a handoff inline as a self-contained copy-pastable block — (a) what we were doing, (b) branch + last 5 commits, (c) working/broken, (d) immediate next action, (e) decisions not yet in LESSONS, (f) pending merges, (g) uncommitted work in progress. Frequency cap: if Joe declined last turn, don't re-offer unless a NEW signal fires. Never offer mid-irreversible-action — finish the action first.

**Applies to:** All.

---

# 3 · VERIFICATION & DIAGNOSIS


# 3 · VERIFICATION & DIAGNOSIS
### 3.1 (merged: 2026-05-09, 05-10 b, 05-11, 05-19, 05-21, 06-02; specialist-review principle from 05-06) — What "verified" means

**What happened:** The most-repeated failure family in this file. "Verified" was claimed off file-reachability (a URL returning 200), green workflow runs, passing tests, bundle string-greps, single-theme screenshots, and renders-without-crashing — while Joe found, on the live site: a stale placeholder contradicting the just-shipped work (05-09), stray UI debris on pages the PR "didn't touch" (05-10), dead click-throughs (05-11), charts destroyed in dark mode (05-19), ~11 stale or impossible readings on a page called "completely fine" (05-21), and alerts that only wrote a database row nobody reads (06-02). Joe should never be the first eyeball.

**Rule:** "Verified" means the agent loaded the rendered, live surface and read it. The checklist, before any "done / fine / fixed / verified" claim:

1. **Load the live page cache-busted and read it top to bottom** — content, every data value sanity-checked, every freshness stamp (none in the future, none stale), calculations, layout. "It renders" is not "it's fine."
2. **Identify every page that consumes anything the deploy touched** — including transitive consumers (methodology drawers, tooltips, placeholder copy naming the domain) — and load each one.
3. **After any change to shared styles or components, walk EVERY page in the nav** hero-to-footer, not just the touched pages. A 5-second computed-style probe on suspect class names catches the "no styles loaded at all" failure mode that string-greps never will.
4. **Exercise every claimed interaction end-to-end:** click each tile and confirm the destination renders with expected content; submit forms and confirm the result; press close/cancel and confirm the dismiss. "The element renders" + "the handler fires" is not a user journey.
5. **For any visual change, check BOTH light and dark themes** (toggle is top-right on every page) with a screenshot of each. Anything touching the page background or chart canvas must use a theme variable; foreground accents on colored shapes may stay white.
6. **Verify at the layer that matters:** a trade fix means a real or dry-run order reaching the broker and reading the broker's response; an alert fix means a real email landing in Joe's inbox; a query/migration means real row counts; a UI fix means the rendered page. A green checkmark, passing test, or 200 response is necessary, never sufficient.
7. **Before claiming data "doesn't exist," sweep the real data stores AND the code that reads them across the whole site** — a doc line or code comment is a hypothesis, not a fact.
8. **Numbers a PM would act on get a Senior Quant plausibility pass** (a "score" column sitting below the documented buy threshold on every row is screaming), and copy/visual changes get an independent UX Designer review against the brand spec before "done" reaches Joe. Independent means reviewing the diff cold, not grading one's own homework.
9. **When delegating, brief against the live symptom and verify the delegate's result on the live system** — relayed claims are not verification.

**Applies to:** All. CRITICAL — this family is the root cause of stale data hiding behind pages that render fine.

### 3.2 (2026-05-18 + 2026-06-02) — Find the root cause before fixing; a revert is a hypothesis, not a fix

**What happened:** A page-blanking bug was "fixed" by reverting the most recent change — which was unrelated; the real cause was the previous day's work, and "site recovered" was reported while it was still broken. Separately, the paper rebalancer was "fixed" three times at the wrong layer (timer windows) before a live run to the broker surfaced the actual wall: the broker rejects market-on-open orders for fractional shares — a one-word order-type fix.

**Rule:** For "X never works," reproduce against the real external system FIRST and read the actual error — the broker rejection, the console error on the failing route — before theorizing or shipping. One verified reproduction beats three plausible-looking fixes. A revert is a valid hypothesis test only: if the user reports the problem persists after a revert, the revert was irrelevant — stop confirming "recovery," go back to evidence (read the console; grep the deployed bundle for the failure fingerprint; walk history for changes matching the symptom shape, not the most recent change). Never state a cause you have not confirmed with direct evidence — if unverified, say "I don't yet know," never a guess dressed as fact.

**Applies to:** All, especially Lead Developer + Senior Quant on pipelines/integrations.

### 3.3 (2026-05-10) — "Broken right after deploy" that you can't reproduce: suspect the user's browser cache first

**What happened:** Minutes after a verified production deploy, Joe reported a blank page. The agent nearly spiraled into regression-hunting; Joe's follow-up: "Looks fine now, must have been a cache issue" — his browser had held stale HTML pointing at a bundle that no longer existed.

**Rule:** When the user reports breakage within ~30 minutes of a deploy and you cannot reproduce: (1) confirm the live bundle matches the latest commit; (2) ask via one-question popup whether it looks fine after a refresh — phrased plainly ("sometimes the site serves a stale page for a few minutes after an update"), never "hard-refresh"; (3) only chase render-path bugs after the user confirms it persists post-reload.

**Applies to:** Any user-reported breakage shortly after a production deploy.

### 3.4 (2026-05-10) — Math changes require a hand-computed paper check before merge

**What happened:** A shock-propagation change shipped with visual verification only ("clicked, badge changes color"); the underlying formula was wrong — two pins at +5σ made every unpinned factor read +25σ. Joe found it on first interaction. The paper check on the fix caught the bug structurally: pin VIX +5σ with correlation 0.65 → MOVE must read +3.25σ, not +25.

**Rule:** Any PR touching a calculation — including UI changes around an existing calculation, since surrounding edits can break its inputs — includes, before merge: (1) two or three concrete inputs with hand-computed expected outputs, derived from the math, not from running the code; (2) the patched function run over those inputs, matching to within rounding; (3) the worked example in the PR body; (4) if the function has a bound, the bound exhaustively tested on a small enumerated space. Visual verification is necessary for UX but never sufficient for math — a button can light up correctly while the number it produces is wrong.

**Applies to:** All PRs touching pure-function calculations (scoring, propagation, weighting, regime classification, compute scripts) or the UI around them.

---

# 4 · DATA GOVERNANCE

### 3.5 (2026-07-21) — A reformat is not a redesign; every rendered claim must match what's on screen

**What happened:** The six-tile homepage rework shipped with each tile keeping its old section's color (ink engine, gold positioning) purely by inheritance, a double-height Engine card full of dead space, pills overflowing the positioning tile, and a headline "Markets at a speculative-positioning extreme this week: 9" above a list showing only 6 (display cap) — where "this week" was also false (SOFR had been at its extreme for weeks). Joe: "thats a lazy reformatting job… think critically when redesigning."

**Rule:** A redesign re-decides, from scratch: surface/color system (each color must have a stated reason — e.g. one accent card for the single most important read), sizing (no card taller than its content needs), and every piece of copy. Three copy checks are mandatory on any tile: (1) a rendered count must equal the number of items visibly listed — if a cap exists, either drop the count or drop the cap; (2) no time-window claim ("this week") unless the data actually resets on that window; (3) status labels are the shortest accurate words (Oversold/Overbought), not methodology sentences.

**Repeat 2026-09-30 — a gauge marker is a rendered claim too.** The MOVE gauge drew its marker on a straight 40–160 scale while its three labels sat at left / centre / right. At 107 the marker landed dead centre, over the word "Watch", beside a caption reading "Calm — far from any de-risk line"; Joe read the bar. Home and Macro each carried a private copy of the scale. Rule addition: a marker may only sit over the label of the zone the engine is in — zone edges are drawn at the thresholds, the scale is one shared function for every page that draws the gauge, and a caption states a distance in numbers, never an adjective.

**Applies to:** UX Designer and Lead Developer, every layout or copy change.

### 3.6 (2026-08-11) — I graded a live system by reading a repo file the running code does not fetch; and a live-trading flag on a step that never trades is a rogue order waiting for a bug

**What happened:** two findings on the Conviction Events day-1 close check. The first was wrong, and being wrong is the lesson.

*(a) The bug that was not there.* Chasing the recurring "why do I have stale feeds", I found that `data_manifest.json` at the repo root carries no `market_hours_only` on any element — the string appears zero times in it — while both `freshnessClock` copies have implemented `marketHoursOnly` since 2026-06-23. I concluded the flag was dead config, that the three feeds whose producers only run 09:50–15:30 ET (`paper-nav-intraday`, `paper-positions-intraday`, `lse-intraday-live`) would red every night on their 3-hour SLA, wrote the fix, wrote the lesson, and pushed. Then I fetched what the running code actually fetches — `https://macrotilt.com/data_manifest.json`, i.e. **`public/data_manifest.json`** — and all three were already flagged `market_hours_only: true`. There are two files named `data_manifest.json` in this repo: the root one (121 KB, `elements` as an object, 102 entries, ids like `market.lse-intraday-live`) and `public/data_manifest.json` (189 KB, `elements` as an array, 107 entries, ids like `market-lse_intraday-live`). Only the public one is consumed — `src/lib/manifest.js`, `useFreshness.js`, `DataFlowPage.jsx` and `useIndicators.js` all fetch the URL `/data_manifest.json`, and `pipeline-health-check` fetches `${SITE_BASE}/data_manifest.json`. The root file is a stale duplicate that no runtime reads. My commit edited it, changed nothing, and asserted a defect that did not exist. Reverted in the following commit.

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:**

1. **Grade the artifact the running code fetches, never the one with the matching filename.** Before calling config dead, missing or wrong, `curl` the exact URL the consumer requests and read THAT. A repo file is a claim about production; the served file is production.
2. **Two files with one name is a trap that will be walked into again.** When a duplicate config exists, either delete it or make the dead copy announce itself in its first key. `data_manifest.json` at the repo root is currently that trap — it even uses a different id convention (`market.lse-intraday-live` vs the live `market-lse_intraday-live`), which is exactly the tell I should have read as "different document" instead of "same document, older".
3. **A confident root-cause for a recurring complaint deserves one more check, not fewer.** The pattern ("stale feeds again") made the diagnosis feel obvious, and feeling obvious is what stopped me verifying it. The cost here was one wasted commit; on a trading rule it would have been Joe's money.
4. **Least privilege on the trading flag.** `PAPER_LIVE_TRADING_ENABLED: "true"` belongs ONLY on a step whose code can submit an order. Every other step gets `"false"`, in the workflow file, with the reason written next to it. The flag is not workflow-scoped context, it is a per-step capability grant.
5. **Read the log of the first live run of anything.** The accounting step's `LIVE TRADING ENABLED` warning was the only evidence of (b), and it existed for exactly one run before anyone looked.

**Applies to:** Lead Developer, Data Steward — every claim about `data_manifest.json`, and every workflow step that sets `PAPER_LIVE_TRADING_ENABLED`.


# 4 · DATA GOVERNANCE & FRESHNESS
### 4.1 (2026-06-19) — One provider per source; every source names its exact dataset + location; no mashups, no guessing

**What happened:** The manifest lumped multiple providers into one "source" ("Wikipedia + iShares", "Invesco QQQ holdings + Polygon"), source fields were vague about WHAT data and WHERE, and the S&P-500-breadth SSGA source was omitted entirely. Joe: "There is no methodology to how you operate. This is atrocious. Source: what is the actual website/source/location you're going? Specifically what is the data being sourced."

**Rule (binding data-governance standard):** A SOURCE = exactly ONE provider pulling ONE specific dataset from ONE specific location. Never combine two providers in a single source. Each source declares four fields, no exceptions:
1. **Provider** — the actual organization (Wikipedia, iShares, Invesco, SSGA/State Street, Polygon, FRED, CFTC, NY Fed, Treasury.gov, Yahoo, ISM, multpl/Shiller, FINRA).
2. **Dataset** — the specific data pulled, named concretely ("Russell 2000 constituents = IWM holdings", "S&P 500 grouped EOD prices", "VIXCLS daily series"). Never a category.
3. **Location** — the exact URL / API endpoint / file the producer hits.
4. **Method** — API / CSV / XLSX / scrape / DB.

A COMPUTED element lists EACH input source separately (provider + dataset + location + method) plus the in-house transform — never a mashed vendor string. "Source" answers WHERE (origin); "Dataset" answers WHAT — different fields, both mandatory. Before writing any source, VERIFY the real provider/dataset/location against the producer code; never guess, never mash. The manifest carries a structured `inputs` array per element; the Data-page Source column shows each distinct provider as its own tile with its specific dataset.

**Applies to:** Data Steward (owns) + all. Every manifest entry, every Data-page source tile. Hard rule.

### 4.2 (2026-06-16) — Freshness is ONE clock: grade off the LAST PULL, never the age of the data (binding; FRESHNESS_CHIP_SPEC.md is the acceptance test)

**What happened:** The two-clock design (data-age SLA on most chips + a session-frontier grade on dailies) drifted into the three contradictions Joe kept catching: fake-green (Uranium read green while its feed was effectively dead), false-red (lagged monthly/quarterly series red between releases), and "refresh older than data" impossible pairs. Joe wrote FRESHNESS_CHIP_SPEC.md as the binding contract and acceptance test for all 50 indicator + 28 positioning chips.

**Rule:** Every chip grades green/red off the **LAST PULL** — the producing job's real last successful run time (`pipeline_health.last_good_at`) — versus an SLA **sized to the JOB's run cadence + grace, NOT the data's publication lag**. Calendar-aware so weekend/holiday hours never count (no Monday false-reds). Red only when: now − last pull > SLA, OR the run errored, OR the data is dated after its last pull (**hard invariant: last pull ≥ as-of**). A lagged data series stays GREEN while its job keeps pulling — a monthly series read by the daily job carries a 49h SLA, not an 1800h one. Two-state (green/red); an untracked element is grey, never silently green. The grade is ONE shared function (`gradeByLastPull`) used by every chip, the hook, and the watchdog, mirrored client/server — one edit moves all of them, so the fix is executed and verified as a single focused pass, never hand-patched per-surface. The chip shows five fields: Source · Frequency+pull-time · As of (data date) · Last pull (job run time) · SLA in days & hours. Producers stamp `last_good_at` = the real run time (honest stamp); the watchdog must NEVER fabricate it (preserve the producer's stamp, never `now()` as a fallback — that was the COT-chip fake-green). **This SUPERSEDES, for the GRADE, the session-frontier doctrine (2026-06-12) and the publication-lag SLA floors (4.7: daily 49h/weekly 192h/monthly 1200h/quarterly 3600h sized to DATA age); those SLA numbers are retired — the SLA now measures the JOB, so weekly/monthly/quarterly series read by the daily job are 49h.** The honest-stamp rule (4.2: refresh time = real run time) and the no-fake-green rule (0.1) remain and are reinforced.

**SUPERSEDED IN PART, 2026-09-01.** This entry says one clock. Joe approved the **two-clock** doctrine ONE DAY LATER (2026-06-17) and that is what the live code implements — `src/lib/freshnessClock.js` carries both graders and its own comment says the two-clock grade "SUPERSEDES one-clock grading". The correction was never written back here, and the spec that holds it lived only on Joe's Mac, so this entry has read as binding and wrong since June.

**What is actually binding:** green requires BOTH clocks to pass. The **pull clock** (did the producing job run successfully within its SLA, sized to the JOB's cadence) AND the **data clock** (did a new data point actually arrive within its cadence window, anchored to a missed scheduled release). Either failing is red, and the chip says which. One clock alone left a fake-green hole: a feed whose vendor went dark stayed green as long as the job kept running. Everything else in this entry stands — honest producer stamps, the last-pull ≥ as-of invariant, calendar awareness, two states only, untracked is never silently green, one shared grading function mirrored client and server. The spec is now in the repo at `docs/FRESHNESS_DOCTRINE.md`.

**Applies to:** Data Steward (owns) + Senior Quant + Lead Developer + UX Designer. Every freshness surface, every producer, every grader.

### 4.3 (2026-06-12) — Daily freshness is graded in trading sessions against the publication frontier, never in padded wall-clock hours

**What happened:** Daily credit-spread indicators showed green at 7:30 AM Friday carrying Wednesday's data. The hour-budget doctrine (cadence + lag + 24h grace = 49–73h) was sized never to false-alarm — which meant it also tolerated 2–3 days of true staleness on DAILY elements, long enough to hide a dead feed until the weekend. Underneath it sat two producer-sequencing defects the padding had been absorbing: the only FRED pull ran 6:00 AM, 3.5 hours BEFORE the credit series publish (~9:39 AM ET, verified), so the site ran a full session staler than necessary every day; and index breadth computed at 11 AM from a price panel complete at ~3:15 AM. Joe: "We can't have a 70+ hour SLA on DAILY indicators. The only time they can be 70+ stale is over the weekend or holidays."

**Rule:** A daily element is GREEN only when it carries the newest session its source can have published by now — "now" measured against the element's fetch deadline (scheduled fetch ET + grace, default 3h). AMBER at exactly one session behind that frontier (today's pull missed or late — visible the same morning). RED at two or more sessions behind, or on upstream error. Deadlines exist only on business days, so weekends and holidays are the only time a daily may sit more than one session old — and they never count against it. Hour budgets remain only for weekly/monthly/quarterly publication calendars. Corollaries: (1) producers must be scheduled so the frontier is reachable — pull AFTER the source publishes, compute AFTER inputs land; (2) each element's publish time in the manifest is evidence-based (checked against the source), not guessed; (3) the four graders (site clock, server clock, watchdog, chips) change in lockstep, always.

**Applies to:** Data Steward owns the doctrine; Senior Quant signs per-element publication facts; Lead Developer keeps the graders synchronized.

### 4.4 (2026-06-12) — Stamp after publish; the watchdog needs an evidence source for every row it grades

**What happened:** The sector-sleeve allocator stamped its health row green BEFORE its publish step; the push was then rejected (data-commit race) and the freshly-stamped green row pointed at an allocation that never landed. The same night, the freshness watchdog clobbered three producer-stamped paper rows red with "indicator not present in indicator_history.json" — the third instance of the clobber bug (scanner-v5 2026-05-12, snapshot files 2026-05-19). Net effect: the one element that genuinely failed showed green, and three healthy elements showed red. The morning paper rebalance refused on the stale sleeve while the Asset Tilt chip stayed green. Compounding: the board producer wrote as_of from the runner wall clock (UTC "today" — after 8 PM ET that is tomorrow), and the failure-alert watchlist held a renamed (dead) workflow name, so the publish failure emailed nobody.

**Rule:** (1) A producer stamps its health row green only AFTER its output is verifiably published (pushed / upserted / deployed) — never before; every producer workflow carries a red-stamp step on failure (status + error only; freshness fields untouched). (2) The watchdog may only grade a row it has an explicit evidence source for (indicator bundle, named file, named table); any row without one is producer-owned — leave the producer's stamp alone. (3) A data file's as_of is derived from the data itself, capped at the last closed session — never from the runner's wall clock. (4) Failure-alert watchlists are part of every workflow rename's blast radius; a watch entry pointing at a dead name is a silent-failure machine.

**Applies to:** Lead Developer + Data Steward. Every producer workflow, every watchdog branch, every workflow rename.

### 4.5 (2026-06-12b) — Two surfaces showing the same concept render ONE shared computation; a tooltip explaining a mismatch is a defect, not a fix

**What happened:** The Paper page's sleeve table headers summed per-position broker fields ("today" = sum of intraday P&L, "open P&L since entry" = sum of unrealized P&L) while the Performance card computed sleeve-level Daily and Inception P&L from the close-anchored snapshot. The numbers disagree whenever trades executed that session or realized P&L exists (Sleeve A: −$900 vs −$1,243; Sleeve B "today": $5,954 vs $3,592 the same day). A prior session had documented the difference in the Performance tooltip instead of fixing it. Fourth time Joe caught two surfaces on one page out of sync; he should never be the reconciliation engine.

**Rule:** When two surfaces on one page (or one site) display the same concept — "today", "since inception", a sleeve value, a score — they must render the output of ONE shared function reading ONE source, so agreement holds by construction. Writing a tooltip, footnote, or methodology paragraph that explains why two visible numbers differ is the failure mode, not the remedy. A stat with a genuinely different basis must carry an unmistakably different name and must not sit beside its sibling in a header line. When the shared source has not loaded, render an em-dash — never a divergent fallback from another basis.

**Applies to:** All. Senior Quant signs off on any header/summary stat addition; UX Designer rejects headers that juxtapose different bases.

**2026-10-29 — again, twice (outside audit):** (1) the Paper page's Exposure tile read "cash −$213" while the risk panel's all-clear line said "cash positive" — a hard-coded sentence, not a reading, and stale since the cash rule became a leverage rule (9.28 rule 5). The line now states the leverage check the risk job ran, with the invested share it used (`detail.gross_exposure`). (2) One trade call showed four unlabelled dates: "Thu, Oct 22" on the homepage card, "Opened Oct 21 · Planned close Nov 11" on the Scorecard, "closed by Nov 12" in the note's text and "Nov 13 expiry" in the trade block. All three surfaces now render one schedule — published · marked from the entry close · planned close · option expiry · status — from the scorer's own output (`lib/tradeSchedule.js`), and the note's text was corrected through the publish path.

### 4.6 (2026-06-11) — An orphan tracking row is either a live feed missing registration, or a killed feed missing cleanup — decide with evidence

**What happened:** A registration pass found tracking rows with no registry entry and registered all three per the no-grey-chips rule — without checking history. All three had been deliberately killed as phantom feeds THE DAY BEFORE; the kill removed producers and tiles but left tracking rows behind. Registration armed the header freshness pill on a dead feed: Joe saw "1 feed stale" with every visible tile green and no red tile anywhere to find.

**Rule:** An orphan tracking row has exactly two futures: (a) live feed missing registration → register it; (b) killed feed missing cleanup → delete the row. Decide with evidence: search commit history for kill commits naming the element, check whether any producer still writes it and any page still renders it. Killing a feed must retire ALL of it in one change: producer, tiles, tracking row, registry entries, drill lists. A page-level rollup (the header pill) must never grade an element set wider than what can be traced from a visible surface without NAMING the offenders in its tooltip.

**Applies to:** Data Steward — every registration or retirement.

### 4.7 (2026-06-11) — Never derive a refresh timestamp from a data date

**What happened:** Joe caught tooltips claiming "Data as of June 10 · Last refreshed June 9, 8:00 PM" — impossible pairs — plus an as-of rendered hours before the close. Root cause: six producers DERIVED the "last refreshed" stamp from the data's own date (midnight UTC renders as 8:00 PM the prior evening ET) or fabricated a 4 PM close stamp; the nightly reconciler froze as-of dates; nobody recorded the actual run time.

**Rule:** (1) Refresh/check stamps carry ONLY a real wall-clock run time (`now()` at write). (2) The as-of carries the business date the data represents (date-only intent at midnight UTC; display adds the official cutoff from the manifest) or a real event timestamp — never a dressed-up close time, never the future. (3) A daily market series never publishes a point for a session that hasn't closed in New York (keep the future-point guards in the fetchers). (4) The database clamps future stamps and rejects forward-dated price bars via triggers — do not remove them. (5) The freshness hook turns any remaining as-of-newer-than-refresh pair red with an explicit reason. Every new producer copies the honest-stamp comment block and verifies its first row shows a real run time in Admin·Data.

**Applies to:** All — every producer, every freshness surface.

### 4.8 (2026-06-11) — A displayed value must read the SAME source the engine acts on; auditing a table means auditing EVERY column

**What happened:** The Sleeve B score column showed 1–3 on every holding (buy gate is ≥5) for two weeks: the trading engine had switched signal sources but the display helper kept reading the dead table on the old scale. Joe found it the night after the agent had "verified" the page three times while staring at the wrong scores.

**Rule:** (1) When a data source is retired or an engine changes sources, grep EVERY consumer of the old source in the same change — engine and display must read one source of truth. (2) Self-UAT of a data table verifies EVERY column against its source of record (recompute independently), not only the columns the task touched, plus a plausibility pass. (3) Numbers a PM would act on get the Senior Quant plausibility check before the page is called verified.

**Applies to:** All.

### 4.9 (2026-06-01) — Never ship synthetic or placeholder data dressed as real; un-wired renders an em-dash

**What happened:** Large parts of the Scanner and Ticker pages rendered fabricated data as live: hash-seeded component scores, random-walk sparklines, a synthetic price path, and four hardcoded "events" identical on every ticker — while the real values sat unused in the database. This drove Joe's "zero faith in the data."

**Rule:** Every value on a data surface traces to a real stored field. If a field isn't available yet, render an em-dash (—) and say what's missing — never a synthesized stand-in, random series, or hardcoded example, even as a "temporary placeholder." Any fake/hash-seeded/random data generator in a production component is a defect. Before declaring a surface done, open the source row it claims to show and confirm each rendered value matches.

**2026-09-22 — the mirror image, an error dressed as truth:** the Home trade-idea tile caught a transient 502 on `/trade_ideas.json` and rendered "No note published yet" — a confident factual claim — over a live note dated that same morning. `useTradeIdea` mapped `!r.ok` to the same null as a genuinely empty archive. Same rule, other direction: a failed fetch renders as a failed fetch ("couldn't load — refresh"), never as the authoritative empty state. Fixed by giving the hook an `error` flag and the tile a distinct error branch.

**Applies to:** All.

### 4.10 (2026-05-27) — Never accept silent staleness on a "successful" data workflow; fail loud

**What happened:** The indicator-refresh workflow logged success every morning while individual indicators went days stale — fetch helpers returned nothing on vendor hiccups and the result was silently dropped. Joe spotted stale values on the live site before any system did. Exit-code-zero-but-stale is the worst failure mode: it actively masks the problem.

**Rule:** Every producer that writes a "live" data file includes a fail-loud staleness gate: a per-indicator SLA table (in TRADING days, NYSE-calendar-aware — T+1 vendor series get 2, same-day series get 1), checked after the fetch but before the file is written; any breach fails the whole run, the workflow goes red, the watchdog files a P1 bug, and the stale file never ships. Helpers may return None to survive one indicator's hiccup, but the end-of-run gate is mandatory — "we log it to the health table" is not enough, because by then the stale file already shipped. A new indicator without an SLA entry is a missing config, not exempt: add the entry in the same PR as the producer.

**Applies to:** All data producers. Lead Developer + Data Steward sign-off on any producer change.

### 4.11 (2026-05-27) — Don't anchor on the vendor you've been using; check whether the publisher is upstream

**What happened:** Three daily Treasury yield indicators sat on FRED for 18 months and repeatedly shipped stale — FRED republishes Treasury's own daily data with an afternoon delay, after our morning run. The fix was free: read Treasury.gov, FRED's upstream publisher, which posts same-day.

**Rule:** When picking a source for a series, ask "who does this vendor get the data from?" If an upstream publisher exists at the same license tier (free/public) on a tighter cadence, that's the right source. Treasury.gov, FRED, NY Fed, ICE BofA, BLS, BEA all publish free feeds; FRED republishes most of them. Check the publisher before the republisher. Any new daily macro/rates indicator requires this check before the source is locked.

**Applies to:** Data Steward (lead) + Senior Quant.

### 4.12 (2026-05-03 ×2, rewritten 2026-06-11; the "untracked defaults to green" clause is SUPERSEDED by Hard Rule 0.1) — Freshness SLAs floor at worst-case publish lag; no false alarms on weekends; every chip-wired element is registered before merge

**What happened:** Chips lit red on a Sunday morning for working pipelines (a daily SLA of 25h breaches every weekend; monthly vendor series publish 3–4 weeks after period end and were graded against a 34-day window). Joe: "I only want to know when something breaks!!!!! I dont want red chips over weekends/holidays!!!" The original fix also defaulted UNTRACKED elements to green — that clause was reversed on 2026-06-02 by Hard Rule 0.1 (fake green forbidden): an untracked element is never silently green; it gets registered and seeded in the same PR.

**Rule:** SLA floors = worst-case publish lag + one full cadence cycle + operational grace:

- daily → 49h (covers T+1 publish + weekend)
- weekly → 192h; 384h for long-lag series (e.g. the term-premium model the Fed posts weekly)
- monthly → 1200h (~50 business days)
- quarterly → 3600h (~150 business days; some surveys land 10 weeks after quarter end)

When in doubt, check the vendor's actual history: the SLA must be at least the typical gap between the data date and when that point first appears, plus one cadence cycle — otherwise the chip lies red between releases. Red is reserved for actual breakage. (The deeper fix the original entry filed as follow-up — grade freshness off the real last-run time, not the data's own date — shipped 2026-06-11; see 4.2.) Adding a chip to a tile without registering the element in the manifest AND seeding its tracking row is a bug; the Data Steward sign-off must call out new chip wires.

**Applies to:** Data Steward + Lead Developer.

### 4.13 (2026-05-11 b) — Backfills persist to Supabase first, then the file change merges in the same work item

**What happened:** ISM history went "missing" three times: each time an agent parsed the source spreadsheet in-session, merged ~865 monthly points into a working copy of the history file, used it, and never committed — the next scheduled run overwrote the file with the stub, and the next session re-declared the data missing. Joe: "How did you misplace this data 3 times? Why isn't it in our database?"

**Rule:** Any non-trivial backfill (history, calibration tables, anything beyond a single new daily reading) is durably persisted to Supabase FIRST, then the file/JSON change is committed and merged in the SAME work item — no "next session." The producer gains a "hydrate from Supabase if the local series is shorter than the database" branch so a fresh checkout repopulates from source-of-truth before appending. Archive the raw source file in the repo for reproducibility. If we parsed it once, future-us reads it from Supabase without re-parsing.

**Applies to:** All historical backfills, calibration tables, and manifest updates introducing a new element.

### 4.14 (2026-05-21) — Resampling to a period-end label publishes a future-dated point for the in-progress period

**What happened:** Three Macro Overview tiles showed "last updated" dates in the future: month-end / week-Friday / quarter-end resampling labels every bucket with the period-END date, so the still-in-progress period publishes a partial value with a future stamp. Bonus finds: a credit-spread proxy ran ~2× the true spread on a wrong "the real series is license-restricted" assumption (it was free the whole time), and a ratio used non-standard scaling.

**Rule:** (1) After any resample to period-end labels, immediately drop buckets dated after today — the in-progress period is a partial value, not a finished observation. (2) Keep the end-of-run future-point guard that sweeps every indicator before writing. (3) Prefer a series' native daily cadence when every input is already daily. (4) Before believing a "vendor series is unavailable/restricted" comment, query the vendor.

**Applies to:** Senior Quant + Data Steward — every producer block that resamples or substitutes a proxy.

### 4.15 (2026-05-04) — Before changing a data file the website reads, find every reader and keep its labels

**What happened:** A script wrote different labels into a file the home page was already reading; the page found nothing under the labels it expected and every cycle-board score rendered as a blank zero — no crash, no log error, just a broken-looking page Joe caught within hours.

**Rule:** Before shipping anything that writes to a data file the site reads, search the site's code for that file's name, find every reader, and note exactly which labels each pulls. New code keeps those labels; if a label must change, the reader changes in the same PR so they ship together. After deploy, load the page and look at it.

**Applies to:** All producers writing site-consumed files.

### 4.16 (2026-05-04 b) — No hardcoded dates anywhere on the site

**What happened:** Hardcoded strings — "tax year 2026," "next release: May 6," an "as of" footer — each eventually went stale and had to be chased individually, with nothing alerting.

**Rule:** Every "current" date displayed in the UI is sourced from a live registry (the freshness-tracking table, the data manifest, or a snapshot file). If you find yourself typing a month or year into UI code, stop and ask "where would this come from if I refreshed at 6am tomorrow?" — that source is the one to read. Historical-event labels ("Dec 2021 — all-time peak") and calendar reference data (market holiday tables) are fine.

**Applies to:** All UI work.

### 4.17 (2026-07-13) — Stale-feeds incident: a dead dispatcher, a silent breadth skip, and a health row that could only go red

**What happened:** Four feeds plus the sector-narrative health row were stale at once, each from an independent, silent failure.
(a) `trigger-workflow` — the edge function every Supabase-cron backup job calls to fire a GitHub Actions run — returned 503 BOOT_ERROR on every call; the deployed bundle was un-bootable (the management API could not even retrieve it). Every backup dispatch silently no-opped, so the two Paper intraday feeds went stale the first time GitHub also dropped the workflow's own schedule. A second latent bug hid behind the boot error: `PAPER-PORTFOLIO-INTRADAY.yml` was never in the dispatcher's allowlist, so even a booting dispatcher would have returned `workflow_not_allowed`.
(b) The index-breadth producer (`BREADTH-DAILY`) wrapped each index in a per-index `try/except` that printed "FAILED" and let the job commit an S&P-only file and exit green. When both Nasdaq-100 membership sources broke at once (Invesco holdings CSV -> HTTP 406, Wikipedia dropped its parseable Ticker column), the NDX leg silently skipped and `ndx_above_50ema/200ema` froze at Jul 8 while the S&P pair advanced — no error, coverage still 100%.
(c) `narrative_sector` was red with `last_good_at = null` forever. The health check's narrative-gap block only ever wrote the synthetic row with `status=red` on staleness and never stamped a green recovery, and its `source` label was hardcoded to `macro_commentary` for both surfaces — even though the sector blurb is written to `sector_commentary` daily.

**Rule:**
- A dispatcher whose failure silently disables a whole class of backup jobs must never boot-crash: read secrets lazily inside the handler (a missing secret returns a clean 500, not a dead isolate) and use the built-in `Deno.serve` so no module is fetched over the network at boot. Its allowlist is part of the contract — every workflow any pg_cron job dispatches through it must be listed; re-check `cron.job` whenever a workflow is renamed or added.
- A multi-part producer NEVER publishes a partial file. If any part fails, or the parts disagree on the latest session, the whole run exits non-zero and commits nothing — a per-part `try/except` that lets the run "succeed" on a subset is the silent-staleness bug (4.5) in a new place. Index-membership sources are fragile and change without notice: keep a primary plus fallbacks and hard-fail if none yields a full universe (Nasdaq-100 now: Slickcharts primary, Invesco + Wikipedia fallback).
- A health/watchdog row must be able to recover on its own. A check that only ever writes `red` (and skips the row when healthy) can never return to green — stamp the row every run: green with an honest `last_good_at` when the evidence exists, red when it does not. A row's `source` label names the ACTUAL table/file it reads, per surface — never a copy-paste of a sibling's source.

**Applies to:** Lead Developer + Data Steward own; Senior Quant on the breadth membership + fail-loud. Every dispatcher, every multi-part producer, every synthetic health row.


# 5 · QUANT METHODOLOGY

### 4.18 (2026-06-30) — `data_max_age_hours` in the manifest is a hard freshness gate; set it against the ACTUAL upstream publication lag, not a round number

**What happened:** `term_premium` (`THREEFYTP10`, ACM 10Y Term Premium, NY Fed / FRED) turned red because `data_max_age_hours` was set to 144 (6 calendar-day equivalent). THREEFYTP10 has a known 5-8 trading-day publication lag; on day 7 post-last-data-date the business-calendar age crossed 144h and the data clock failed, producing a false red. No data was actually stale — the NY Fed simply had not published yet.

**Rule:** Before setting `data_max_age_hours` for a lagging series, look up the upstream publication cadence and lag. For THREEFYTP10: lag ≤ 8 trading days = ~192h; use 288h (12 trading days) as the gate to absorb normal variance. General pattern: `data_max_age_hours = (max_observed_lag_trading_days + 4_day_buffer) × 24`. A window that is too tight produces false reds that erode trust in the freshness system; a window that is too loose masks a genuinely dead feed. Pick the tightest window that does not fire on a normally-lagging healthy series.

**Applies to:** Data Steward.
---

### 4.19 (2026-07-13) — PostgREST silently truncates at 1,000 rows, and Range-header paging on RPC calls is NOT honored: page in SQL, and treat a cap-sized response as a red flag

**What happened:** The RSI divergence scanner's first production run "succeeded" while scanning only 1,000 of its 1,486-name universe. The producer called a set-returning database function through the REST layer, which caps any single response at max-rows (1,000 here) and gives no error, no header hint you can rely on, nothing — the truncation is silent, and the fail-loud minimum-universe gate (≥500) sailed right past it. The first fix attempt paged with `Range` headers, which our PostgREST config ignores on RPC calls: every "page" returned the same first 1,000 rows and the pager looped until the job was cancelled. The validation run hadn't caught any of this because it staged data server-side (SQL INSERT…SELECT), which has no response cap — the validation path and the production fetch path were not the same transport.

**Rule:** (a) Any REST/PostgREST fetch that can return ≥1,000 rows MUST page with EXPLICIT `p_limit`/`p_offset` SQL parameters on the function itself (with a stable ORDER BY), looping until a short page — never Range headers on RPC, never a single trusting call. (b) A response of exactly the cap size (1,000) from an unpaged call is presumptively truncated — fail loud, never process it as complete. (c) Sanity gates sized as "at least N" don't catch truncation at a cap above N; when the expected cardinality is known (a universe, a panel), assert against a server-side count, not a floor. (d) If validation used a different transport than production (server-side SQL vs REST), the transport itself is untested — do one full production-path run and diff its counts against the validation run before calling the port done.

**Applies to:** Lead Developer + Data Steward.

### 4.20 (2026-07-15) — Sleeve attribution comes from the FILLS LEDGER, never from ticker heuristics; one sleeve key end-to-end

**What happened:** The two-sleeve book went live and the Paper page showed Momentum's 49 names (~$484K) inside the Insider sleeve ("52 holdings") while Insider's idle cash showed under Momentum. Root cause: the positions and NAV writers bucketed sleeves by TICKER through the retired Sleeve-A/`v10_allocation.json` lookup, which can only answer A-or-B — while the true sleeve of every share was already recorded on `paper_orders`/`paper_fills`. The intraday table's own CHECK constraint didn't even allow 'M'. Downstream, per-sleeve inception, "Today" P&L and the cash split were all wrong or blank.

**Rule:** (a) The sleeve of a position is provenance, not a property of the ticker: every writer that buckets positions, cash, NAV or P&L by sleeve derives it from the fills ledger (net shares per ticker+sleeve; proportional split when two sleeves own the same name). (b) One canonical sleeve key ('B' Insider, 'M' Momentum) across paper_orders, paper_fills, paper_positions, paper_intraday_positions, and the nav tables' column families — adding a sleeve means widening every CHECK constraint and every writer in the SAME change. (c) An order ledger must be closed-loop: whatever mirrors fills also flips the originating order's status (submitted → filled/cancelled/rejected) in the same run — a status that nothing ever advances is a bug, not a marker.

**Applies to:** Lead Developer + Data Steward + Senior Quant.

### 4.21 (2026-07-20) — prices_eod must sit on ONE share basis: a split with no retro-adjustment is a fake crash in every return window that crosses it

**What happened:** Joe cross-checked his ThinkOrSwim watchlist columns against our scanner math and the numbers disagreed on CRWD: TOS said +91% 3-month return, prices_eod computed −51%. Root cause: the daily ingest writes each day's close at that day's share basis and NEVER re-adjusts history, so CRWD's 4:1 split (2026-07-01) left pre-split rows at 763 next to post-split rows at 193 — a fake −75% "crash" inside every ROC/momentum/RSI window that crossed the seam. A sweep found ~40 corrupted tickers over 3.5 months (CRWD, HON, MLI, DD + leveraged ETFs). The 7/14 Power Trend list happened to survive (CRWD failed the 1.3× volume gate on clean data too), but only by luck. Also caught: (a) NOT every big overnight gap is a split — PRIM/CAR/WGS/MXL had near-exact-half gaps that the splits vendor confirms were REAL price moves; blanket ratio-based adjustment would have corrupted good data; (b) seams are per-ticker quirky — HON had exactly ONE raw-basis day (6/26) between two adjusted segments, so "adjust everything before the gap" is wrong without walking the series; (c) our own splits table had records the vendor's current API no longer corroborates and vice versa — corroborate ratio-vs-observed-gap before applying anything.

**Rule:** (a) prices_eod doctrine: the entire stored series per ticker is on the CURRENT post-split basis; any ingest that can write a new basis must re-base history in the same run (MASSIVE-DAILY now runs scripts/adjust_splits_retroactive.py — seam detection + RPC apply_split_adjustment, migration 084). (b) Never adjust on a ratio heuristic alone: require a corroborating split record AND an observed gap matching the split factor within tolerance; the residual is the stock's real move that day. (c) When validating any return/momentum computation, cross-check at least one split-affected name against an independent adjusted source (TOS, vendor charts) — parity on non-split names proves nothing about basis handling. (d) An external per-ticker check (Joe's TOS columns) caught what our internal consistency checks could not; treat independent-source parity as a standing UAT tool.

**Applies to:** Lead Developer + Data Steward + Senior Quant.

### 4.22 (2026-07-21) — A feed cutover is not done until its tracking row and self-stamp ship in the same change

**What happened:** The 2026-07-20 UW→EDGAR insider cutover registered the new feed in the data manifest and deployed the nightly ingest, but never seeded its `pipeline_health` row and never gave the workflow green/red stamp steps — repeating Hard Rule 0.1's exact failure mode. Result on Admin·Data: the SEC EDGAR vendor card graded RED (tile grader synthesised red from the absent row), the detail row said grey "Not yet tracked," and the header pill said "All feeds current" (it skipped feeds with no health row) — three contradictory answers in one viewport, over a feed that was actually running fine.

**Rule:** (1) Cutover/new-feed checklist is atomic: manifest entry + `pipeline_health` seed row (honest timestamps from the real first run) + workflow green-after-publish and red-on-failure stamp steps, all in the same change. (2) All surfaces treat "no health row" identically: neutral grey "not yet tracked" — never a synthesized red, never green. (3) The header pill counts scheduled, SLA-carrying feeds that have no health row and reads "N feeds not tracked" (grey) — it must never read "All feeds current" while such a feed exists. (4) The `pipeline_health` key is the PUBLIC manifest's short `name` (e.g. `insider_history_edgar`) — the root registry's dotted ids do not resolve in the freshness hook.

**Applies to:** Data Steward (owns) + Lead Developer. Every new feed, every vendor cutover.

### 4.23 (2026-07-29) — One ungradable row must never take down the whole health watchdog; deregistering a feed's manifest entry while its health row stays live is a poison pill

**What happened:** The 7/20 UW teardown (#1411) deleted 6 elements from the public manifest but deliberately kept 4 of their `pipeline_health` rows live until the 8/12 lapse (uw-universe-snapshots, uw-ticker-events, earnings_history, scanner-v5-daily). The watchdog grades a row with no manifest SLA as `unknown` — but the `pipeline_health` CHECK constraints only allowed green/amber/red, so the watchdog's SINGLE batch upsert failed and the whole function 500'd on every 30-minute run for 9 days. Blast radius of one bad row: (a) the narrative-blurb green-stamper (section 7) never ran, so `narrative_macro`/`narrative_sector` sat red and the header said "2 feeds stale" on every page every day; (b) ALL stale-feed email alerts were dead for 9 days; (c) `pipeline_fetch_log` recorded nothing. Nobody noticed because the failure mode was silent 500s inside a cron.

**Rule:** (1) The watchdog writes per-row on batch failure — one poisoned row is skipped and reported (`failedRows` in the response), never allowed to kill stamping + alerting for everything else. (2) A health row the watchdog cannot grade (no manifest entry at all) is SKIPPED per the anti-clobber doctrine — its producer's own stamp stands. (3) DB status constraints must accept every status the code can emit (`unknown` added, migration 089); a constraint narrower than the code's type is a time bomb. (4) Teardown checklist gains the mirror of the 7/21 cutover rule: removing a feed's manifest entry requires deciding its health row's fate in the same change — retire the row or keep it producer-owned, never leave it for the watchdog to grade against a manifest entry that no longer exists. (5) A recurring 500 in any scheduled edge function is an incident, not noise: the fetch-log gap (last row 7/20) was visible for 9 days and no check looked.

**Applies to:** Lead Developer (owns) + Data Steward. Every feed teardown, every scheduled function.

### 4.24 (2026-07-29) — A dollar and a percent that describe the same move must come from the same base; `sleeve_*_value` is the only column that ties to the account

**What happened:** Joe: "How am I down money but + return?!?! Something isn't right." The Paper hero read **Today −$1,249** directly above a matrix reading **Book Day +0.1%**, on the same account, in the same card. The account was genuinely **+$1,387** on the session (live NAV $951,401.46 vs the 7/28 close of $950,014.84 — the broker's own `day_pnl` was correct in the database the whole time). The headline dollar was not a rounding artefact or a stale read: it was the wrong sign, and it was the ONLY number a non-technical reader looks at.

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:** (a) Where two columns could both plausibly represent "the sleeve's value", the one that is a verified partition of the parent total is the ONLY display base — check it with a query (`sum(parts) − total`) across the whole live history before wiring it, and re-check whenever a column is added. Reconstruction columns like `sleeve_*_nav` are inputs to sizing (`translator.py`), never a display base. (b) Never let a base change across a row-type boundary: if the live row and the close row expose different columns, resolve BOTH sides through one accessor with one preference order, and prefer the column that exists on both. (c) A headline figure and the percentage of the same move must be derived from the same quantity — the Book's "Today" now anchors on the account's own NAV delta with the sleeve sum as fallback, so the dollar and the percent cannot disagree in sign even if a sleeve column goes null. (d) Whenever a comment claims two columns tie, the claim needs a query behind it or it does not go in.

**Applies to:** Lead Developer, Senior Quant — the Paper page, and any surface that shows a dollar change beside a percentage change of the same thing.

### 4.25 (2026-08-06) — A metered vendor account is a data feed; its balance is the freshness. And a watchlist alarm covers exactly what someone remembered to list

**What happened:** the Anthropic API account ran out of credits. Every AI-generated surface died on the same day-window with the same invisible error: `generate-commentary` stopped writing the macro/sector tiles after 7/28, and DAILY-BRIEF-WRITER failed every trading morning from 8/3 — 90+ failed runs across three days — so the homepage carried the Jul 31 brief through Aug 6. Nobody was told, three ways at once: (a) urllib printed `HTTP Error 400: Bad Request` and swallowed the response body, which said in plain English "Your credit balance is too low"; (b) DAILY-BRIEF-WRITER, BRIEF-FRESHNESS-SELFHEAL, CFTC-COT-WEEKLY and PIPELINE-FRESHNESS-WATCHDOG were never on WORKFLOW_FAILURE_ALERT's watchlist, so 90+ reds emailed nothing; (c) every redundancy layer (cron sibling, three workflow_run piggybacks, the Vercel brief-ensure backstop, the self-heal) re-fired the same broken API call — redundant *triggers* are not redundant *capability*. Separately, CFTC-COT-WEEKLY hung on 8/1, hit its 15-minute job timeout, and a weekly job has no retry — one cancelled run bought 12 days of red on two positioning chips.

**Rule:**

1. **Every metered external account gets a balance probe.** A daily one-token ping (the ANTHROPIC-API-DIAG shape) that alerts on the *body* of the refusal, before the first production call of the morning needs it. Credits, API quotas, SMTP send limits — all of them.
2. **Print the refusal.** An HTTP error without its response body is a diagnosis withheld; this outage was one `e.read()` away from naming itself on day one.
3. **Alert coverage is an inventory, not a habit.** Any workflow whose failure can stale a user-visible surface goes on the watchlist the day it ships. The gap list found today is the price of doing this by memory.
4. **N triggers into one broken call is one failure, N times.** When adding a redundant path, ask what failure mode it is redundant *against*; if all paths share a dependency, the dependency needs its own monitor (rule 1).
5. **A weekly job that fails waits a week to disagree with you.** Weekly fetchers get a next-morning retry on failure/cancellation, or their miss cost is a full cadence.

**Applies to:** Lead Developer, Senior Quant — every generator that calls a paid API, every weekly fetcher, and WORKFLOW_FAILURE_ALERT's watchlist.

### 4.26 (2026-08-18) — A live feed with silent holes is worse than no live feed; and a stale % is a lie the moment it renders without its session

**What happened:** Joe opened `/ticker/KLIC` at 11 AM ET. The page showed **$101.77, ▲ +2.70%** in green. KLIC was actually trading at **$90.06, −11.5%**, and his own portfolio page — one click away — showed it as the day's worst position at −27.4bp / −$2,692. Two surfaces of the same site, the same stock, the same minute, opposite signs.

**Root cause, in two parts, and the second one is the real one.**

*(a) The coverage hole.* `lse_live_quotes` held KLIC as `covered:false`, negative-cached that morning for 24 hours. The LSE feed carries ~4,000 US names; a miss wrote a tombstone and the site stopped asking. Thirteen other real symbols sat in the same state — including **TSM**. And the write path was worse than a coverage miss: `fetchOne` returned `covered:false` on an *empty bar array* as well as on a 404, so one bad minute on a liquid ticker poisoned it for a day. Nothing anywhere reconciled that list against reality.

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:**

1. **A percentage renders with the session it belongs to, in the same element.** Not on a meta line, not in a tooltip, not implied by a date twelve pixels below. "▲ +2.70% · Aug 17 session" is honest; "▲ +2.70%" with the date elsewhere is not. This binds on every surface that quotes a move.
2. **A fallback must degrade in a way the reader can see.** Falling back to older data is fine. Falling back *silently into the slot where fresh data lives* is a fabrication, whatever the number's provenance. Ask of every fallback: if this fires, does the page look different?
3. **"Not covered" is a claim about the world, not about one vendor.** One provider's gap is a sourcing problem to solve, not a fact to render. Where a second provider is free and available, exhaust it before telling the user we don't know. Negative-cache only what *nothing* can answer.
4. **A negative cache needs a higher bar than a positive one.** A 404 is evidence; an empty array is not. Never let a transient response write a tombstone with a 24-hour TTL, and never downgrade a symbol that has previously answered.
5. **Coverage lists get audited, not assumed.** `select * where covered=false` was a five-second query that would have surfaced TSM sitting dark for three weeks. Any table that decides what the site refuses to show needs a scheduled read-back.
6. **The cross-surface check is the test that matters.** Every one of these surfaces passed its own unit of sanity. The defect only exists in the comparison — and Joe is the one who ran it. When two pages can quote the same instrument, they resolve it through the same function, or one of them will eventually be wrong in public.

**Applies to:** Lead Developer + UX Designer + Data Steward — every surface that renders a price, a level, or a move.

---

### 4.27 (2026-08-19) — A series can be perfectly fresh and still be missing a month; and replacing a series is only safe if the new one is a superset

**What happened:** while wiring one-session deltas into the new brief snapshot, the change for MOVE came out as **+4.10** on a day it had actually moved **−0.60**. The delta was computed from the last two points in `indicator_history.json`, and those two points were **2026-07-17** and **2026-08-18** — 21 trading sessions apart.

**The cause is precise and nasty.** Yahoo stopped publishing `^MOVE` daily **bars** after 2026-07-17, but kept serving a single live quote row. `yfinance` therefore returned 5,854 historical bars ending 07-17 **plus one row dated today**. So:

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:**

1. **Freshness is not completeness.** Any check that reads only the newest observation cannot see a hole behind it. If you promise a series is daily, audit the *spacing* of its points, not just the date of the last one.
2. **Never replace a held series with a fetched one.** Merge by key. A pipeline that can only add data cannot silently delete a month of it.
3. **A guard is only as good as the failure it imagined.** The monotonic as-of guard was written for a vendor returning an *older* series, so it demanded the last date advance — which is precisely the property the broken feed had. When a guard passes on the incident it was meant to catch, the guard's *predicate* is wrong, not its threshold.
4. **A constant that never changes is a signal.** 5,855 points, every commit, for a month. Nothing watched cardinality. Anything that should grow and doesn't is worth an alarm.
5. **Look for the data before you decide it is gone.** Our own commit history was a complete daily archive of the exact values the vendor had stopped serving. Version control is a time series.

**Applies to:** Lead Developer (owns the pipeline and its guards) + Senior Quant (owns every statistic computed on these series).

---

### 4.28 (2026-08-19) — A gap in a series is a symptom; check whether the two sides of it are even the same number

**What happened:** chasing a 107-day hole in `cmdty_uranium` (2026-03-01 → 06-16), the hole turned out to be the least of it. The two sides of the gap were **different price benchmarks**.

- Before the gap: ~30 years of monthly points scraped from IndexMundi, which serves the **Nuexco "restricted" price**.
- After the gap: our own daily readings of **Numerco spot U3O8**, accumulating since 2026-06-16.

They are not the same series and they are nowhere near each other:

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:**

1. **A splice is a claim that two sources measure the same thing. Prove it at the seam.** Any series stitched from two providers must show the overlap — or at minimum the adjacent values — and the check belongs in the code, not in someone's memory of having eyeballed it once. Ours differed by 20% and nothing objected.
2. **Percentiles, z-scores and ranges inherit every definition change in their window.** A statistic computed across a source switch is not a statistic. Before trusting a percentile, ask what the window is actually made of.
3. **Never leave a "one-time seed" as the permanent shape of a series.** If it is worth fetching once it is worth fetching every run: the cost is one HTTP call and the benefit is that it self-corrects and self-extends. Every one-time seed is a fact frozen on the day someone happened to run it.
4. **Prefer the source whose definition you can name.** "Uranium price" is not a specification. Cameco publishes exactly what it averages and over what period; the IndexMundi row said "u3o8 restricted price, Nuexco exchange spot" and nobody read it.
5. **When copy and data disagree, the data is the suspect.** The card's own description had the 2007 peak at $136 and the 2016 trough near $19 — both correct on the Cameco spine and neither matching the numbers we were plotting. The prose had been right about this feed for months.

**Applies to:** Senior Quant (owns what a series means and every statistic on it) + Data Steward (owns its sourcing).

---

### 4.29 (2026-08-19) — A window measured in observations is not a window measured in time

**What happened:** having rebuilt uranium's history on the Cameco spine (LESSONS 4.48), I predicted the card would move from the 99th percentile to about the 91st. The refresh ran, the history landed correctly — 508 points, every spot check right, no gaps — and the pill printed **97.2, still red**. The prediction was not wrong about the data. It was wrong about what the code computes.

`pctrank_latest(vals, WINDOW_DAYS)` takes `vals[-756:]`. **756 observations, not 756 days.** For gold, silver, copper, oil, natgas — thousands of daily points — those are the same thing, which is why nobody ever noticed. Uranium has 508 points in total, so the slice took **everything**, and a card labelled "trailing 3-year percentile" was ranking today's $88.13 against **thirty-eight years** including the 2007 spike to $136. The right answer over three actual years was 92.5.

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:**

1. **State the window in the unit the label uses.** If the card says "3-year", the code slices on dates. `[-756:]` is a coincidence that holds only while the cadence is constant, and it fails silently the first time it is not.
2. **A percentile is a claim about a population. Look at the population.** Before trusting one, ask what is in the window, how many, and at what spacing. Half a sample drawn from the last two months is not a three-year distribution.
3. **A shared helper is only shared where the inputs are alike.** The same two lines were correct for eight daily commodities and wrong for the ninth. "It works for everything else" is evidence about everything else.
4. **When a prediction and a print disagree, do not reconcile them by adjusting the prediction.** The gap between 91 and 97.2 was two real bugs. The temptation to write "close enough, the rebuild worked" would have shipped both.
5. **Bound a window at both ends.** Any code that reconstructs "the current value" from a sorted map must be certain nothing sorts above it.

**Applies to:** Senior Quant — every percentile, z-score, rank and state on the site.

### 4.30 (2026-08-31) — Ideas are sourced from the WORLD; our data validates them. A contract that can only mark 74 series will quietly narrow every idea to those 74 series

**What happened:** after five straight publish skips, Joe: "Get the fuck off our data... what about the trillions of data points out in the public domain? You should be reading the news, looking at public filings, finding stocks, commodities, currency trades." He was diagnosing the actual mechanism, not venting. Two things had compounded. (1) The daily sweep had inverted: it ranked the 74 indicator series and 25 positioning markets FIRST and treated the external morning sweep as a veto, so every candidate was born from the same internal board and the skip reasons read like an indicator recital — the exact shape 4.59 warned about, one level up. (2) The scorecard contract could only mark series carried in the indicator file, so a single-name idea sourced from filings or news was structurally unpublishable — the scanner's insider-conviction work, the one equity edge the playbook itself says is real, had NO path onto the Trade Idea surface. The tool's catalogue had silently become the boundary of the imagination.

**Rule:**

1. **Outward-first sourcing is a checked step, not a vibe.** The Trade Idea sweep starts in the public domain (news, filings, single names, commodities, currencies, policy calendars) and each run's record names at least three outward-sourced candidates with dated sources — a run whose candidates all trace to our own series has not swept. The playbook's step 2 now states this; the skip reason is where it is auditable.
2. **Our data's job is validation** — percentiles, conditional-vs-unconditional backtests, book fit — applied to candidates found outside. The bar does not drop; the funnel widens.
3. **When a surface's contract cannot express a whole class of legitimate ideas, that is a capability bug to fix, not a constraint to write around.** Scorecard legs now accept `ticker:XYZ`, marked from the same split-adjusted stock price store the scanner and backtests read, with entry, stop, path and benchmark rules unchanged — so a stock idea found in filings can publish and be graded like everything else.

**Applies to:** the Trade Idea run and every recurring research surface; Lead Developer for any contract whose catalogue limits what ideas can exist.


### 4.31 (2026-09-01) — Every field a page renders needs a CODE writer; a manual backfill is a bridge, not a source

**What happened:** The relaunched Quality Trend book went live and the paper page rendered "Unclassified 98.7% · 0 of 74 GICS industries" with every size and liquidity figure blank. The sector/industry/market-cap/volume columns the page reads had been filled BY HAND on Aug 14 — a one-off SQL fill during the page build, never engine code — so restoring the engine for the relaunch restored everything that was code and none of what wasn't. The first automated scoring run wrote NULLs and the page faithfully rendered them. Joe found it on launch day, on the live site.

**Rule:** Before a page ships, every field it renders traces to a writer that RUNS — a job, a function, a sync — not to a fill someone once executed. A manual backfill is allowed only to heal history, and the same change that backfills must ship the code writer (here: the rebalance writer now carries classification from `qt_gics` + `ticker_state_current` and its own 63-day dollar volume; a name missing from `qt_gics` stays NULL and is named in the run log — never guessed). Restoring or un-retiring a system re-verifies this for every surface it feeds.

**Same-day addendum (Joe: "why do I have to check such simple things"):** existence-grading is how the owner ended up as the QA — `qt-target-book`'s health row sat GREEN over the all-NULL book because the watchdog graded "a book was written". The writer now audits its own output the moment it writes: any hole in a rendered field stamps the row red with a plain-English count ("N of 20 holdings missing sector…"), which the watchdog emails before anyone loads the page. The pattern binds every producer stamp: grade what the reader will SEE, not that the job ran.

**Applies to:** Lead Developer — any change that adds a rendered field; any restore/un-retirement.

**2026-10-09 addendum (health sweep) — the audit worked and was then overwritten by its own workflow.** The Oct 1 book scored two new names (QLYS, HNGE) absent from `qt_gics`; `_stamp_health` correctly wrote qt-target-book RED, and seconds later QT-REBALANCE's "Stamp pipeline health green" step stamped GREEN unconditionally. /paper rendered "Unclassified 10.0% · QLYS · HNGE" for eight days under a green row; the sweep found it by rendering the page, not from any alarm. Fixed: the workflow stamp now re-audits the rows it reads back and stays red on any hole; both names added to `qt_gics` and the Oct 1 rows healed. **Rule: a later stamp in the same job must never be less strict than an earlier one.** Any step that writes a status after a producer's self-audit either re-runs that audit or leaves status alone — "the job finished" is not evidence the output is complete.

**2026-10-22 addendum (health sweep):** the same shape in a scheduler. POWER-TREND-LIST-MONTHLY fires at 10:00 AND 11:00 UTC on the 1st (DST double-cron). On Oct 1 the first fire published the list and stamped green; the second collided with the quarterly backtest in the same 11:00 UTC slot, timed out three times on `power_trend_scan`, and red-stamped the row — the correct list sat under a red stamp written by a run that had nothing to add. The producer now checks for this panel date's list before scanning and exits clean when it is already on file (`FORCE_REPUBLISH=1` recomputes). **Rule, restated for redundant timers:** a safety-net fire that finds the work already done touches nothing — not the data, not the stamp. Its failure is never evidence about the first fire's output.

**2026-11-10 — again (health sweep), in the paper snapshot.** QT-EOD-DAILY runs twice a weekday: the pg_cron dispatch at 21:40 UTC and GitHub's 21:10 UTC schedule, which GitHub started hours late (00:51Z, 01:29Z, 03:27Z). The late fire overwrote the close-adjacent qt_nav_daily row; by ~10 PM ET the broker has rolled its prior close to the same day's close, so on Nov 9 every position's session P&L became close-to-evening drift and /paper's "MON, NOV 9 SESSION" movers showed LSCC at -2.1bp on a +8.5% day. Every workflow was green; only reading the page against `prices_eod` caught it. Fixed: `eod.snapshot()` leaves an existing after-close row alone, and a snapshot taken past 21:30 ET writes session P&L as unknown instead of wrong; the Nov 9 row was healed from official closes. The general form: a number labelled with a SESSION must be checked against that session's official closes, not against the page's other numbers.


### 4.32 (2026-09-02) — "live" is a claim about the SESSION, not the feed; and only a real browser can check what a page claims

**What happened:** Pre-open, the S&P / Nasdaq / Dow tape tiles read **"live" over Tuesday's close** while the rate and credit tiles correctly said "close". `tapeTile()` stamped "live" whenever the quote resolver answered — but outside market hours the resolver still answers, with the last close, so "we got a quote" printed "live" on a closed market every single morning. The ticker-page hero had the correct gate (`lseLive.marketOpen === true`) the whole time; the home tape never adopted it. Nothing caught it: DAILY-HOME-SMOKE validates JSON files, pipeline_health grades producers, and the cloud health-sweep session **cannot render the site** (its egress resets browser connections to macrotilt.com; a plain fetch returns the empty SPA shell). Joe's eyes were the monitor, again — the same failure shape as 4.31, one layer up: 4.31 was a field nobody wrote, this was a label nobody checked.

**Rule:**

1. **A session-state badge ("live", "real-time", "as of now") is gated on the session clock, never on whether a feed answered.** A quote fetched on a closed market is a close and must say so. When one surface already has the correct gate, every sibling surface adopts it in the same change — grep for the label before shipping it (the 5.6 "audit the other phases" pattern, applied to copy).
2. **What a page CLAIMS is a checkable invariant, and it is checked from somewhere that can actually render the page.** RENDERED-DOM-SMOKE (weekdays 11:10 UTC, pre-open) loads / and /paper in headless Chromium on GitHub Actions and asserts label/semantic invariants: no "live" stamp while the session is closed, no visible NaN/undefined/null, no majority-"Unclassified" book, no empty tape. Violations file a P0 into bug_reports. Freshness stays with pipeline_health — this checker owns claims, not staleness.
3. **The health sweep's rendered-page check is that workflow's log.** The script prints each page's rendered text between `===== RENDERED-TEXT … =====` markers precisely so the cloud sweep (which has no browser path to the site) reads the rendered page via `{"run_log": <run_id>}`. A sweep that skips reading it has not verified the rendered site; a change that removes those markers breaks the sweep's only eyes.

**Applies to:** Lead Developer — every user-visible state label; the weekday health sweep.

**2026-10-09 addendum (Joe: "You did a health check on the site and didn't notice this garbage modal?!"):** the engine track-record modal on /macro ("See it against the market") shipped 2026-07-29 with `eng-*` classNames and NO stylesheet — raw browser defaults, no padding, year ticks run together as "200720102013…", empty legend swatches, an unstyled table. It sat broken for ten weeks. The sweep had rendered / and /paper that same morning and called the site verified. **Rule: a page check that never opens a modal has not checked the modal.** RENDERED-DOM-SMOKE now opens the track-record modal and asserts the content is padded, the axis ticks are positioned, and no year labels run together on ANY checked surface (the generic tell of a component with no CSS). Any new modal or drawer ships with its own entry in `checkMacroModals` (or a sibling) in the same PR — rule 6 of 0.13 again: a surface with no reader does not exist.

**2026-10-29 — again (outside audit):** at 9:40 PM the Paper page read "LIVE PRICES · 3:50 PM ET" and the SPY page printed "LIVE $764.73" — an after-hours trade. The Paper stamp was gated on the MARK's time (inside the session), not on the market being open now; and the after-close snapshot overwrote the 3:50 PM values without overwriting the 3:50 PM stamp, so even the closing marks read "live". Now: "live" only while the market is open; after the bell "prices at 3:50 PM ET · close not marked yet" until the snapshot lands; the snapshot stamps its own time (`paper_portfolio/qt/eod.py`). A closed-market quote on the ticker page is labelled by its bar time — Pre-market, After hours or Last trade.

### 4.33 (2026-09-15) — A forecaster that has not rolled to the next month yet is not a broken fetch; fail-loud rules need the race window named

**What happened:** `econ_release_history` sat red for two days. `build_econ_release_history.py` hard-fails when the Cleveland Fed nowcast for the pending month is missing — deliberate, per the fail-loud rule. But "pending month" is derived from FRED's last print, and FRED updates within hours of a release while Cleveland rolls its nowcast file to the new month days later. Every month, in the window between a CPI/PCE print landing on FRED and Cleveland starting the next month's chart, the builder failed the ENTIRE history file — every release's charts, not just the one nowcast — and `continue-on-error` on that step meant the workflow stayed green while the health row went red with nobody's alarm firing loudly.

**Rule:** A fail-loud check on data stitched from two providers must name the structural race between them and bound it. Here: while FRED's update for the measure is ≤10 days old, a missing (or already-printed) Cleveland pending-month chart is the forecaster mid-roll — publish the measure honestly with NO nowcast and say so in the log. Past 10 days it is a broken fetch and the run fails loudly as before. The general form: "source B has nothing for the period source A implies" is only an error once B has had time to publish; before that it is the seam between two publication clocks, and failing the whole file on it turns a known monthly race into a monthly outage.

**Applies to:** Data Steward + Lead Developer — every feed whose pending period is derived from a different provider's clock.


### 4.34 (2026-09-16) — Two arrays only zip by index if they describe the same axis; a marker row in the axis silently shifts every read after it

**What happened:** `econ_release_history` went red at 14:17 UTC, three hours after a clean sweep. `FATAL: Cleveland nowcast for Personal income & PCE prices / PCE prices period 2026-08-01 not found` — but the nowcast existed. Cleveland's chart file interleaves event markers (`{"label":"CPI Aug","vline":"true"}`) into the category axis, and those markers have NO column in any data array: the 2026 charts carried 41/32/11 data points against 44/35/12 raw labels, exactly the vline count apart. The parser zipped data index to raw label index, so every as-of date it published since the first marker appeared (mid-August) was shifted a day per marker — silently green — until the day the last PCE data point landed exactly on the "CPI Aug" marker, `int("CPI Aug")` raised, the `except ValueError: continue` dropped the whole measure, and the 4.33 fail-loud correctly fired on a nowcast that was really there.

**Rule:** Never index one array by another's positions without first establishing they share an axis. When a provider's axis can carry non-data rows (markers, vlines, separators), filter them out before zipping, and guard the alignment explicitly — a data index past the end of the filtered axis raises a named error, never a silent skip. The quiet failure mode here was worse than the loud one: weeks of subtly wrong as-of dates rendered green while only the lucky collision made it visible. An `except ValueError: continue` around an index-zip is a silent-drop trap; the 4.28 seam rule applies inside a single provider's file, not just between providers.

**Applies to:** Data Steward + Lead Developer — every parser that joins a data array to a label/category array by position.


### 4.35 (2026-09-18) — A feed can outlive both its input and its reader; a green "wrote 0 rows" run is a retirement notice, not health

**What happened:** the weekday sweep found `earnings_history` red (last good 9/6) under a green EARNINGS-HISTORY-WEEKLY run from 9/13. The log said it plainly: `universe_snapshots empty — nothing to refresh… wrote 0 rows`, exit 0. Its ticker universe came from `universe_snapshots`, whose producer was retired with the Unusual Whales lapse (8/24) and whose rows were later cleaned out — so the feed had no input. Checking the other end before "fixing" it: its ONLY reader, `useEarningsHistory`, is imported by no live page (the overhaul TickerPage shows next-earnings-date from `ticker_events`). The one grep hit that looked like a consumer was `market-dashboard-live/` — a stray May copy of TickerPage committed to the repo, part of no build. A feed with a dead input and a dead reader is not broken; it is unretired. This change deletes the workflow, the hook, the watchlist entry (5.23 rule 3) and the health row via RETIRED_FEEDS. The same sweep found RENDERED-DOM-SMOKE had never been added to WORKFLOW_FAILURE_ALERT — the checker that grades what pages claim could itself die unrecorded — fixed in the same PR.

**Open item — 0.10 not yet complete:** three deletions sit outside ops-code-commit's write allowlist and the cloud sweep's request to widen it was refused by permission policy: `trading-scanner/run_earnings_history.py` (now-orphaned producer, unreachable once its workflow is gone), `market-dashboard-live/` (the stray TickerPage copy), and the `EARNINGS_HISTORY_WEEKLY.yml` block in `pipeline_schedule.yml`. Next desktop session (repo write per 8.1): delete all three. **Closed 2026-09-30:** all three deleted, together with the two disabled Conviction Events jobs, the unused repo-tree job, the dead Scanner page files and their inactive database timers.

**Rule:**

1. **Before fixing a red feed, walk BOTH ends first: who writes its input, and who reads its output.** Input producer deliberately dark + zero live readers = retire (0.10), never re-source. Re-pointing the universe at a live table would have "fixed" a scrape nobody renders.
2. **"Wrote 0 rows" with exit 0 on a producer is 4.10's silent-staleness shape** — if this feed had had a reader, the run should have failed loudly the day its universe emptied. Any producer whose input can legitimately vanish exits non-zero, naming the input, when it finds nothing to write.
3. **A stale copy of a source file checked into an unused directory is a booby trap for every future grep.** It nearly reversed this retirement by impersonating a consumer. Tracked cruft gets deleted the moment it is identified (7.12), in the same change as whatever exposed it.

**Applies to:** Lead Developer — every red feed triage; every retirement.


### 4.36 (2026-09-24) — `as_of` is re-stamped from the points actually published, after every merge step
**What happened:** Yahoo's ETF fetch (SPY/HYG/KBE/LQD) came back truncated at 09-21 while the index tickers were current. The point-union correctly restored the held 09-22 bar, so the published file held 09-22 — but `as_of` had been computed inside `fetch_all()`, before the union, and still said 09-21. `reconcile_pipeline_health.py` syncs `data_as_of` from that `as_of`, so bkx_spx, eq_cr_corr and hy_ig_etf all went red a session early, on data the file actually held. Same one-clock failure as 4.2, from the other direction: the clock was honest about the fetch and dishonest about the file.
**Rule:** Any field that describes the published artifact (`as_of`, stats) is computed from the artifact as it is about to be written — after every carry-forward, union and regression step — never from an intermediate. `fetch_history.py` now re-runs `attach_stats_and_as_of` on the post-merge data (carried-forward entries excluded: they are already consistent and the cmdty_*/fx_* ones carry the other producer's stats schema).
**Applies to:** Lead Developer, Data Steward.

### 4.37 (2026-09-28) — A one-session change measured across a futures contract roll is not a market move

**What happened:** The morning brief's market-snapshot table was about to publish "Brent $97.47, -8.56%" for Friday 2026-09-25. `cmdty_brent` is Yahoo's `BZ=F` continuous front month, and it had rolled: Reuters had Brent settling 104.32 that day against 106.60 the session before, and Monday's quote of ~107.82 was +3.4% off ~104.3, not off 97.47. Hormuz being shut had put roughly $9 of backwardation into one contract month, so the roll looked like a 9% crash. The brief would have carried a 9% move on a day crude fell 2%, next to the real overnight level in its own prose — the exact contradiction the snapshot exists to prevent.

**Why it happens:** A continuous front-month series is not one instrument. Every roll splices two contracts, and the splice shows up as a price change that no one traded. Nothing in the adjacency gate (4.46) can see it: both prints are real, adjacent and fresh.

**Rule:** A futures-priced row is cross-checked against its benchmark pair before its one-session change is published. Brent and WTI are the same barrel with a slow freight-and-quality spread between them and cannot diverge by more than 5 percentage points in one session; when they do, the leg with the larger move is a roll gap or a bad tick, and that row is DROPPED — level and change — with the reason logged to the snapshot warning. Same doctrine the module already holds everywhere else: an absent row is correct, a wrong one lies. Measured over the full 4,771-session paired history this fires 47 times, 4 of them since 2024, every one at a contract roll or a 2020 price dislocation.

**Applies to:** Lead Developer, Data Steward.

**2026-11-03 addendum (health sweep) — the rule covered one pair; every month-end roller needs it.** The tape and the brief guarded Brent/WTI only. On Mon 2026-11-02 the Nov→Dec RBOB roll (plus the switch to the cheaper winter grade) printed the Gasoline tile at −12.4% on a day WTI fell 7.4%, and the Macro Landscape grid — which applied no roll check at all — showed Brent −12.9 and Gasoline as "big moves". Gasoline and Diesel expire on the last business day of the month, so their front month always splices on the first session of a month; replayed over two years the check fires 9 times on Gasoline, every one a first-of-month session at a seasonal grade switch. Now one helper (`src/overhaul/lib/futuresRoll.js`) decides for both surfaces: Brent vs WTI every session; Gasoline/Diesel vs WTI on a month's first session only (cracks legitimately diverge from crude on refinery news on other days). The tape drops the tile; the grid prints "roll" with a tooltip and leaves it out of the big-move count. **Rule:** a roll guard lives in one shared function that every surface showing a one-session futures change calls — a guard copied into one page is a guard the next page does not have.


### 4.38 (2026-10-02) — A generator regenerates the WHOLE artifact; a hand-edit to generated output is a revert waiting for the next scheduled run

**What happened:** The Oct 1 quarterly TRADING-OPPS-BACKTEST run opened PR #1703 as designed — and the regenerated `calibrated_config.json` silently REVERTED the Joe-approved 2026-07-07 conviction-insider rebuild: dark-pool and options points went 0 -> 2/1/2 and 0/0/0 -> 4/3/4, `scoring_version` rolled back from `2026-07-07-conviction-insider` to `2026-05-21-darkpool-options`, and the shelving notes vanished. Root cause: the 7/07 rebuild hand-edited the config file (generated output) but never touched `backtest_engine.py`, whose emitter was a dict literal frozen on 2026-05-21. The first regeneration after the hand-edit faithfully reprinted the old regime. The PR checklist item "dark-pool / options blocks and scoring_version survived regeneration" caught it at review — the gate worked; the sweep closed the hole. A second, smaller bug in the same run: the re-fire's `git push --force-with-lease` failed with "stale info" because checkout@v4 fetches only main, so a same-day re-run has no remote-tracking ref to lease against; the branch is now fetched before the push.

**Rule:**

1. **A change to generated output changes the generator, in the same PR.** If a decision (shelving a layer, a version stamp, an approval note) must survive the next regeneration, it lives in — or is read by — the code that regenerates. A hand-edit to the artifact alone has a lifespan of exactly one scheduled run.
2. **A generator that carries non-regenerated fields reads them from the live artifact it is replacing**, never from its own source literal. `backtest_engine.py` now overlays the scoring REGIME (layer points, scoring_version/mode/updated, approval notes) from the existing `calibrated_config.json`; the backtest owns only the CALIBRATED fields (insider points/cap/window, trend points, launch threshold, provenance).
3. **`--force-with-lease` needs a fetched remote ref.** On a checkout that only fetched main, fetch the target branch first or the lease rejects every re-run with "stale info".

**Applies to:** Lead Developer + Senior Quant — every generated-then-committed artifact (calibrations, manifests, seeded configs).

### 4.39 (2026-10-05) — A vendor's display name is a rename trap; fetch history by the stable series code

**What happened:** Bug #1263: positioning_tff.json printed the Treasury bond at the 99.6th/1.7th percentile — "the most opposed ever" — where the full record says 54th/44th. Two compounding truncations, both silent and both green: the builder bounded its fetch at 2010 while the futures-only TFF record starts 2006-06-13, and — found only by reading the live file's `pctile_basis` during the fix's verification — the bond's history began 2022-02-08 anyway, because the CFTC renamed the contract and `market_and_exchange_names = 'UST BOND - …'` matches nothing older. The same code (020601) carries one unbroken weekly series 2006→today. Every percentile the page, the opposed-markets block and the brief takeaways printed was ranked against whatever slice of history the current display name happened to cover.

**Rule:** Never key a history fetch on a vendor's display name. Resolve the vendor's stable identifier (CFTC: `cftc_contract_market_code`) from the current name once, then fetch the record by that identifier, and state the resulting basis per series in the artifact (`pctile_basis` already does). A fetch keyed on a mutable label inherits the label's lifetime, not the series'; the result is 4.27's missing-history defect produced by the vendor instead of by us. Shipped in PRs #1722 (window) + #1724 (code-keyed fetch).

**Applies to:** Data Steward + Lead Developer — every external series fetch filtered by a human-readable name.



### 4.40 (2026-10-08) — "No free feed" is a claim to re-check, and a source swap must be let past the monotonic guard on purpose

**What happened:** Bug #1262: `cmdi` read exactly 0.0 for 535 of 1,082 weeks. It was never the NY Fed index — it was NFCI + 0.5 clipped at zero, adopted because the registry said the real series "has no free feed". The NY Fed publishes it free, weekly since 2005, as a workbook linked from its own interactive (`Market CMDI.xlsx`, sheet `Index Data`). The fix had a second trap: the real index publishes monthly, so its newest point (Sep 25) was older than the retired proxy's (Oct 2) — and `fetch_history.py`'s monotonic as-of guard would have kept the proxy and silently thrown the real series away on every run until late October.

**Rule:**

1. **A proxy's justification is a dated claim, not a fact.** Before keeping a derived stand-in, look again for the real series — the vendor's own interactive page usually links its data file. A floored or clipped proxy also breaks every percentile and extreme flag computed on it; that alone is a reason to replace it.
2. **A deliberate source migration is named in code.** `SOURCE_MIGRATIONS` in `fetch_history.py` lets the new source replace the old series once, even when it ends earlier; the point-union already refuses to splice across a changed `source`. Remove the entry once the migration is live.
3. **No silent fallback to the retired proxy.** If the new fetch fails, the series carries forward and says so; it is never re-proxied.

**Applies to:** Data Steward + Lead Developer — every derived or proxied series, and every source swap.


# 5 · PIPELINES, SCHEDULES & ALERTING
### 4.41 (2026-10-09) — "After the close" is not "after the session": a futures bar dated tomorrow is already on the vendor by evening

**What happened:** While putting oil, gas and metals on the site-wide market banner, the stored commodity and FX series were found to end on a bar dated the NEXT day — WTI "91.01, Oct 9" on file at 7:27 AM Oct 9. (The first write-up of this entry called 89.00 the Oct 8 settle. It was not: 89.00 was itself the previous evening's snapshot filed under Oct 8, and the real settle was 91.49. Joe was told the wrong number — the stored series was trusted as the yardstick for the stored series.) MARKET-INDICATORS-EOD is scheduled for 16:45 ET but GitHub actually starts it between 20:10 and 21:30 ET. The 2026-06-11 guard dropped a bar dated today only when the clock read before 17:05 ET; by evening that test is off, and Yahoo is already serving a bar for the session that reopened at 18:00 ET, dated tomorrow. Every night the first two hours of the next session were stored as the newest daily close and shown as "close" on Home (Copper, ¥/$), ranked on Macro and handed to the brief. Uranium had the same fault by a different route: its reading was stamped with the runner's UTC date, which in the US evening is already tomorrow.

**Rule:** A daily series keeps a bar only if its date is on or before the last session that has SETTLED — today once settlement has passed, otherwise yesterday — and the same cut is applied to points already on file, because a merge that preserves stored history preserves a bad point too. A date written by a job is the market's local date, never the runner's. A guard is tested at the time the job really runs, read from the run history, not at the time on the schedule line.

**Second pass, same day:** the first fix kept the wrong bars. Three more facts, read off the vendor's own response: (1) FX daily bars are stamped at London midnight, which in summer is 23:00 UTC the evening before, so every FX close was filed a day early; (2) the vendor appends the live quote as an extra entry stamped "now", and that entry — not a real bar — was what got stored as the next day's close; (3) the session that has just ended shows no close for some hours, so the evening run often cannot read that day's settle at all. The producer now dates a bar in the exchange's own timezone, accepts only bars stamped at exchange midnight with a close, drops stored points the vendor does not have inside the vendor's span, and runs again each morning.

**Third pass, same day:** the second fix recognised a real bar as "stamped at exchange midnight". Wrong again: the vendor stamps half-session closes (Jul 3, the Friday after Thanksgiving, Dec 24) at 09:30 and equity-index bars at the open, so the rule deleted about 40 real closes from every commodity series and Joe was told they were bad prices. The live quote is now recognised by what it is — the entry stamped at the feed's own "last trade" time, off the series' usual stamp — and nothing else is dropped. The check that would have caught it took one command: count the bar stamps over the full history before writing a rule about them.

**Rule, added:** Before stating what a series "should" read, print the vendor's raw bars with their timestamps. A date is assigned in the exchange's timezone. A live quote is never a daily bar. A fix to a data producer is verified against the vendor, not against the file the producer wrote.

**Fourth pass (2026-10-21, health sweep, bug #1274 — the second morning in a row the Nikkei and DAX tiles showed Monday on a Wednesday):** the "settled" cutoff above was ONE clock — 17:05 New York — applied to every series. Tokyo's session ends 06:30 UTC and Frankfurt's 15:30 UTC, so the morning pass (which GitHub starts around 13–14 UTC) had Tuesday's Nikkei close in the vendor payload, complete for seven hours, and dropped it as "not yet settled" because it was still Tuesday morning in New York (`completed-session guard: dropped ['2026-10-20'] for ^N225`, in the log, every day). That left the evening run as the only chance, and the evening run never once landed an overseas close: every evening log from Oct 13 to Oct 20 shows both indexes a session behind, and the 2026-10-14 "closed-index session kept" branch — written to fix exactly this — never printed its own line in any of them. The 10-14 fix matched a guessed payload shape, not an observed one, and the 10-20 retry wrapper matched a guessed failure ("transient 429") that the clean log contradicted. Two fixes, both verified against a story. Now: an equity INDEX is complete on its own exchange's clock (`index_cutoff`, from the vendor's `currentTradingPeriod` end plus 20 minutes grace), so the morning pass lands Tokyo the same day; and when the finished session is served with no bar at all, the close the vendor still carries in `regularMarketPrice` is used and logged; and every index run prints one `index-diag` line with the raw tail, so the next reader sees the shape instead of guessing it. **Rule, added:** a guard runs on the clock of the market that ran the session, never on the runner's or on another market's. And a fix is not in force until its own log line has been seen in a scheduled run — a branch that has never printed is a hypothesis, and the sweep reads for the line the day after it ships.

**Fifth pass (2026-11-11, Joe: "why is stock price as of yesterday?!"):** the same vendor shape on single stocks. From about 19:00 New York the vendor served the finished session's daily bar with open, high, low and volume but a NULL close, the official 16:00 close sitting in `regularMarketPrice`. `eod-same-day` took "the last bar that has a close", which was the PRIOR session, so /ticker/SPCX showed the Nov 10 close ($143.09) at 21:25 on Nov 11 when the close was $139.75, and the after-hours change was measured against the wrong day (−3.50% shown, −1.19% true). Only the ~500 names loaded straight after the bell were right. The 10-21 index fix was never carried to the stock path. Fix: when the newest bar has no close and `regularMarketTime` falls in that same New York session, the session is rebuilt from the bar's own open/high/low/volume plus `regularMarketPrice`. **Rule, added:** a vendor quirk fixed on one reader is fixed on every reader of that vendor in the same change — grep for the endpoint, not for the file that broke. **Check every evening sweep:** open one ticker outside the after-the-bell batch after 19:00 New York; its headline date is today's session.

**2026-10-22 addendum (health sweep, bug #1274 fourth day):** the Nikkei tile was a session behind AGAIN on the Thursday pre-open with the per-exchange cutoff fix (#1819) proven correct in the evening log — because the 09:30 UTC "morning pass" that is supposed to catch Tokyo's close never runs in the morning. Read from the run history: this repo's crons start 2–7 hours after their schedule line, every cron, every day, since at least September (23:00 UTC drills → 01:03–03:24; 09:30 UTC econ calendar → 13:04–17:02; the 09:30 market pass → 13:07–14:35 all week). The pass was written as if GitHub fires on time, the one thing this entry's own rule says never to assume. The first morning pass now sits at 06:45 UTC, right after Tokyo's 15:30 JST close, so the measured delay still lands it before 6am ET; 09:30 stays as the second attempt. **Rule, restated for schedules:** a cron line is placed for the time the job really RUNS (schedule + the delay read from history), never for the time written on it; a "pre-open" pass whose history shows post-open starts is not a pre-open pass. The delay itself is a standing condition of this repo (5.2 is the dropped-block case); any pre-open deliverable needs either an early cron that absorbs it or a dispatch from a scheduler that is on time (the cloud sweep's `dispatch`).

**2026-10-23 addendum (health sweep, bug #1274 fifth day) — the 06:45 UTC cron did not fire either.** The Friday pre-open tile showed Thursday's Nikkei again: at 11:20 UTC MARKET-INDICATORS-EOD had no run since the previous evening — the 06:45 cron added the day before had simply not started, and the 09:30 one was heading for its usual 13:00–14:35. The 10-22 fix placed a cron for the measured delay; the delay is not a constant, it is a floor with no ceiling, and a pre-open deliverable cannot ride a timer whose only guarantee is "late". Now: pg_cron (`market_tape_morning_dispatch()`, 06:40 and 08:40 UTC Tue–Sat) dispatches MARKET-INDICATORS-EOD over the GitHub API the moment Tokyo has closed — the same `net.http_post` + `github_dispatch` path `qt_backup_dispatch()` has used since 2026-09-01 — guarded by the data (`pipeline_health.n225_index.data_as_of` older than today's date in Tokyo), so a run that is not needed writes "not needed" and nothing else. A `workflow_dispatch` starts within seconds (proven 11:26:28Z → run created 11:26:29Z); only `schedule:` events are delayed. The two GitHub cron lines stay as a belt — when they fire, the fetcher merges the same file. **Rule, restated for the third time and now structural:** a GitHub `schedule:` line is never the only thing standing between a pre-open page and a stale tile. Anything that must land by a wall-clock time is fired from pg_cron (on time) and guarded by the data it should have produced (5.7), with the GitHub cron as redundancy — never the other way round (5.2).

**2026-10-26 addendum (health sweep, bug #1274 sixth day) — the dispatcher skipped Monday.** The pg_cron fires added on 10-23 were scheduled Tue–Sat, with the comment "because the Friday session lands on Saturday morning UTC". A day shifted: Tokyo's regular session ends 15:30 JST = 06:30 UTC on the SAME calendar day, so Friday's close is on file by Friday morning, Saturday has nothing to land, and Monday's close — complete at 06:30 UTC Monday — had no morning pass of any kind (the GitHub backup lines were Tue–Sat too). The first Monday after the fix rendered NIKKEI 62,693 (Friday) at 11:09 UTC with Tokyo closed Monday at 62,190, and BITCOIN 81,074 (Friday's bar) on a market that trades through the weekend, both under "All feeds current" — the manifest grades both on the NYSE calendar, so nothing objected. The guard was right (`select market_tape_morning_dispatch()` returned "dispatched … n225_index at 2026-10-23, Tokyo today 2026-10-26" and the run landed n225_index 2026-10-26 = 62,189.65 and crypto_btc 2026-10-25 = 80,024.01); only the day-of-week mask was wrong. Fixed: both pg_cron jobs and both GitHub backup crons are Mon–Fri (`20261026_market_tape_morning_dispatch_weekdays.sql`). Friday's sweep note had itself written "Mon 10-26 pre-open: Nikkei must show Fri 10-23" — the same shifted day, written down as the expectation, which is why the schedule passed review. **Rule, added:** a day-of-week mask on a schedule is derived by naming each session it must catch and the UTC date that session ENDS on — never from a sentence about which morning the data "lands" — and the sweep's tile-date rule (the most recent completed session on that market's own clock) is the expectation, not the previous note's prediction. The crypto tile is graded on the NYSE calendar in the manifest; that stays, because the Monday pass now lands Sunday's bar before the pre-open and a 7-day SLA would red every weekend for a tile the fetcher only runs on weekdays. Verify Tue 10-27 (first unattended 06:40 UTC fire) and Mon 11-02 (first unattended Monday fire) before closing #1274.

**2026-10-30 addendum (health sweep) — the morning dispatch re-opened the uranium date fault.** The tile-date audit found `cmdty_uranium` one day AHEAD of its peers: a point dated Fri 10-30 at 11:07 UTC, before any Friday session, holding Thursday's 92.25 again, so the banner printed "Uranium 92.25 0.00% close" (the real Thursday move was -0.14%). The 10-09 fix replaced the runner's UTC date with `et_today()` — correct only for a run in the US evening. The pg_cron morning dispatches added for #1274 (06:40/08:40 UTC = 02:40/04:40 ET) run the same producer before dawn, when `et_today()` is a day whose price has not been published; Saturday points (10-10, 10-17, 10-24) were the same fault from weekend runs. Fixed: the reading is stamped `uranium_reading_date()` — `last_settled_date()` rolled back off the weekend — and stored daily points on a weekend or after that date are dropped (selftest covers Fri 04:40 ET, Thu 21:00 ET, Sat and Mon-morning). **Rule, added:** when a job gains a new firing time, every date it stamps from the clock is re-derived for that time. "A date written by a job is the market's local date" includes the hour: before the publication, the market's date is yesterday.

**Applies to:** Lead Developer, Data Steward — every producer of a daily market series.

### 4.42 (2026-10-28) — A calendar only carries what its sources publish; say which events are structurally unscheduled, and scope a new event class to where it can move a price

**What happened:** Bug #1276 (filed by the 2026-10-23 Trade Idea sweep): the day's dominant event — Moody's scheduled review of France, the week OATs crossed 5% — was absent from `econ_calendar.json`, because the builder had never been asked to carry rating-agency dates. Joe's scope call: not 180 countries, "maybe just G7", and only where it drives markets. Reading the sources changed the shape of the fix. Under EU regulation 1060/2009 art. 8a every agency publishes, each December, the Friday dates on which it will publish its EU-domiciled sovereign ratings next year — two or three per sovereign per agency. That covers France, Germany, Italy and (by practice) the UK. The United States, Canada and Japan are rated outside that rule and have NO scheduled dates: Fitch 2023 and Moody's 2025 cut the US on days nobody had on a calendar. A "G7 sovereign calendar" is therefore four countries, by construction, and a feed that quietly listed nothing for the other three would read as "nothing coming" when the truth is "cannot be scheduled".

**Rule:**

1. **A feed states what it structurally cannot carry.** The builder's block, the manifest description and the feed's `sources` line all say that US/Canada/Japan reviews are unscheduled and deliberately absent — the reader must not mistake an empty row for a quiet year (the 4.21 sourced-or-omitted rule, applied to the omission itself).
2. **A new event class is scoped by where it moves a price, and the scope is encoded, not remembered.** `sovereign_watch()`: a review is tier 2 (on the tile, in the brief's watch list) only when the outlook is not stable or the rating sits ON a threshold where the next cut changes who may hold the paper (the AA line, the investment-grade floor); otherwise tier 3. 7 of the 23 scheduled 2026 reviews qualify. Every event carries the agency's current rating, outlook and `as_of` so the reader sees why.
3. **A once-a-year publication is carried as a dated table with its verification trail and a named seam.** The agencies' PDFs are not fetchable from the build runner, so the rows live in `SOVEREIGN_REVIEWS[year]` (verified 2026-10-28 against the full S&P/Moody's/Fitch EU tables, cross-checked at three points against primary reporting). From Dec 10 the builder reports a problem until the next year's rows are on file — the 4.33 pattern: before then the gap is the seam between two publication clocks, after it a stale table that fails loud. A rating or outlook change updates `SOVEREIGN_RATINGS` the day the agency's press release lands; a scheduled review that changes nothing moves nothing.
4. **The brief's date check knows the new class.** `rating review` joined `_EVENT_WORDS` in `build_daily_brief.py`, so a brief that names a review date not on the feed is refused like a wrong FOMC date.

**Applies to:** Lead Developer, Data Steward — every calendar feed; the Trade Idea and brief runs that read it.

### 4.43 (2026-10-29) — An event that has happened shows what happened; a data-refresh chip is not event status

**What happened:** An outside audit at 9 PM found the homepage still listing the ECB decision (8:15 AM), PCE, GDP and jobless claims (8:30 AM) under "Today" exactly as at dawn — no released state, no outcome, the ECB's decision nowhere on the site — while the release pop-up's green pill (the feed's freshness chip) could be read as the event's status. The calendar knew dates and times; nothing ever asked whether the time had passed.

**Rule:**

1. **A row whose time has passed says so** — "Released", in place of its time, re-evaluated on the New York clock every minute.
2. **It shows the figure only when the figure is that release's.** A print shows when FRED's vintage history says the newest observation was first published on the release's own date (ALFRED `realtime_start`; with the default real-time period FRED echoes today's date on every observation, so the vintage history has to be asked for). A central-bank decision shows only as read from the bank's own statement — Fed FOMC statement, ECB "Monetary policy decisions", Bank of England Monetary Policy Summary, Bank of Japan statement (`scripts/cb_decisions.py`). Anything else reads "Released" and nothing more; never a stale print dressed as today's (4.9). No consensus — no paid vendor.
3. **A freshness chip is about the data, never the event.** Its label and tooltip say "Data refresh".
4. **A same-day figure needs a same-day run.** The calendar job gained an 11:15 AM weekday pass so the 8:30 and 10:00 prints and the morning decisions appear the same morning.

**Applies to:** Lead Developer, Data Steward, UX Designer — the calendar, its pop-ups, and any list of scheduled events.

### 4.44 (2026-11-02) — A query that "suddenly" times out on a big table: read pg_stat_user_tables before touching the SQL

**What happened:** POWER-TREND-LIST-MONTHLY failed both Nov 1 fires and the second Oct 1 fire: `rpc power_trend_scan` hit the 120s service_role statement timeout four times per run, so the November Power Trend list never published. The query had not changed. `pg_stat_user_tables` for `prices_eod` (6.3M rows) showed last_autovacuum and last_autoanalyze NULL, 398k dead tuples and 586k rows modified since analyze: with the default 20% scale factor the table needed ~1.26M dead rows before autovacuum would touch it, so it went months unmaintained, the visibility map went stale, and the "index-only" date scan inside strategy_bt_universe() did 920,972 heap fetches. One manual `VACUUM (ANALYZE) public.prices_eod` took the universe step from 45.7s to 24.8s and the full scan from >120s to 74s; the dispatched rerun published 15 names for 2026-10-30.

**Rule:**

1. **Timeouts on a large table: check maintenance first.** `select n_live_tup, n_dead_tup, last_autovacuum, last_autoanalyze, n_mod_since_analyze from pg_stat_user_tables where relname = ...` and `EXPLAIN (ANALYZE, BUFFERS)` for "Heap Fetches" on an index-only scan. Never rewrite a validated query, and never raise a timeout, before ruling this out.
2. **Big append/upsert tables get per-table autovacuum settings** (~1% scale factors, migration 20261102_prices_eod_autovacuum.sql). The 20% default is for small tables.
3. **The scan still needs ~74s of a 120s budget on this compute** (the 2026-10-13 Disk IO compute decision at the top of this file stands). If it starts failing again with a freshly vacuumed table, that is the "job failing on database timeouts" trigger that decision names — say so to Joe then, not before.

**Applies to:** Lead Developer, Data Steward — any RPC or job reading prices_eod or another multi-million-row table.

### 4.45 (2026-11-02) — A relative age on a non-daily series counts releases, not days; the chip names two clocks, never one "ago"

**What happened:** The ISM release pop-up's data-refresh chip read "Fresh, as of 1d ago" for a print dated Sep 30 that the feed had last touched Oct 6. The "Nd ago" count ran on the series' own release calendar, so one release day since the print printed as one day, and the reader could not tell the data's date from the time the feed was last checked.

**Rule:** The chip's summary and tooltip always show the two clocks as two labelled dates — "Latest data" (the data's own date) and "Last checked" (when the job last ran) — and never a single relative count. A relative age ("3h ago") is allowed only where the series is daily or intraday and the count runs on calendar days.

**Applies to:** Data Steward, UX Designer — the freshness chip and anything that summarises it.


### 4.46 (2026-11-05, health sweep, bug #1278) — A futures bar dated today is only a close inside the settled window; after the reopen it is tomorrow's session wearing today's date

**What happened:** the DXY tile read "101.30 −0.44% Tue close" overnight and "101.87 +0.12%" after the morning refresh — the same session filed twice. The dollar index is written by `fetch_history.py` (INDICATOR-REFRESH) from yfinance daily history, which had no settled-session handling. A logged diagnostic (PR #1898) showed the payload shape: the ICE dollar index settles at 17:00 ET and reopens at 18:00 ET, and after the reopen Yahoo folds the new session's trading into the bar dated with the session that just settled (11-04's bar read 101.372 at 19:58 ET, 101.315 at 20:46 ET, settled 101.510 next morning). Every evening run therefore filed a live overnight price as that day's close.

**Fix:** `_dxy_settled_only()` keeps today's DXY bar only when the clock is past 17:05 ET AND the live quote is from before the 18:00 reopen (a Friday evening keeps Friday); otherwise the bar is dropped and the point-union keeps any settled point already on file. Because GitHub starts INDICATOR-REFRESH's crons hours late, nothing read that window, so `market_tape_evening_dispatch()` (22:15Z = 17:15 ET in winter) now also dispatches INDICATOR-REFRESH when `usd` is behind today's session (migration 20261105). In summer 22:15Z is after the reopen, so evenings show the prior settlement, labelled with its day — honest, never wrong.

**Rule:** before trusting a vendor's newest daily bar for anything that trades round the clock, name the instant it settles and the instant it reopens, and keep the bar only between the two. Diagnose with a logged payload first (as #1898 did) and write the rule from what was observed — the morning run's corrected value is the tell that the evening one was live.

**Applies to:** Lead Developer, Data Steward — every futures/FX/index series read from daily vendor history.

### 4.47 (2026-11-09, health sweep) — Two numbers on the same tape that should move together are a free audit; a vendor's "close" can be its open

**What happened:** On Monday's tape the DXY tile read +0.72% for Friday while EUR/USD read −0.06%, GBP/USD −0.16% and the yen strengthened — the dollar cannot rise 0.7% while its biggest component barely moves. The FX producer had run correctly every night; the 22:15Z pass even stored the right Friday close (EUR 1.1143). Ninety minutes later the 00:22Z pass overwrote it with 1.1228. Reason, read off the vendor payload: since mid-2010 every FINISHED Yahoo spot-FX daily bar ("=X") carries close == open (EURUSD=X, JPY=X, GBPUSD=X: ~97% of bars with |close−open| < 10% of the range; gold, the control, ~5%). The "close" is the 00:00-London opening print, i.e. the previous day's New York close. Only the bar still trading has a moving close, so each evening pass looked right and the next pass silently reverted it. Every stored FX point, tile move, chart and FX-leg scorecard mark has run one session late for years; nothing flagged it because every check graded freshness, not meaning. Daily-change correlation of the FX-implied dollar against DXY: 0.11 on the stored series, 0.86 after the fix (2011–2026, every era improves).

**Fix:** `fx_bars()` in `scripts/fetch_market_indicators.py`: a bar whose close sits on its open takes the NEXT bar's open as its close (the in-progress bar is served stamped at the live time; its open still counts); bars with a real close (pre-2010) keep it; the newest bar takes `regularMarketPrice` only after 17:05 ET. History rebuilt on the next run (same dates, no purge). The closed 2026-08-14 EUR idea re-marks from −2.85% to about −2.78%.

**Rule:** (1) When two series on the same page are mechanically linked (DXY vs its FX legs, an index vs its ETF, a crack vs its legs), the sweep's cross-check compares their MOVES, not just their dates — LESSONS 0.19 rule 2 applies between tiles, not only between pages. (2) Before trusting a vendor field named "close", test it: on a daily bar close == open on most days is not a market, it is a placeholder. (3) A value that changes between the evening and the morning pass is a symptom (4.46, 4.47) — find which of the two the vendor's own OHLC supports before choosing.

**Applies to:** Lead Developer, Data Steward — every Yahoo series; the weekday health sweep's cross-checks.
### 4.48 (2026-11-11, health sweep, bug #1280) — "SMTPServerDisconnected" at LOGIN on every port is a rejected password, not a network flake

**What happened:** The Market Brief email failed four runs in a row (10:18Z–11:19Z) with `SMTPServerDisconnected: Connection unexpectedly closed` while the site brief was current. A disconnect reads like a transient, and the first instinct is to retry. PR #1926 made `send_email` try 465, STARTTLS 587, then 465 again and record the port and stage of each failure: TLS connected on both ports and Gmail dropped the connection at `login` on both. That is Gmail refusing the app password (the same morning the Gmail connector's saved sign-in also lapsed, consistent with a Google account security reset revoking app passwords), not the network. No retry policy fixes it; only a new app password in the `SMTP_PASSWORD` repo secret does.

**Rule:** An SMTP failure record names the port and stage. `login` on every port → credential: escalate to Joe the same run (identity-bound: a Google app password plus one GitHub secret). **2026-12-01: Joe declined ("no. Stop leave me alone!"). Never ask him for a new app password again, in any task. The Gmail sends (morning session, thesis session, health sweep fallback) are the path; a missed send is fixed by the agent, not raised to Joe.** `connect` on one port only → route; the fallback covers it. Never call a repeated disconnect transient without reading which stage it died in.

**Applies to:** Lead Developer, the weekday health sweep — every SMTP sender (brief, self-heal, thesis review, thesis alert).

**2026-11-12 addendum (Joe: "Use Gmail for this"):** the brief email now goes out through the Gmail connector from the morning-brief session itself: after the brief is live, the session claims today's `brief_email_log` row, renders the email with `build_daily_brief.py --render-email`, and sends it with Gmail. If the Gmail send fails it deletes its claim and logs to `brief_email_failures`, so the GitHub SMTP send still runs as the fallback. One claim table, one email a day, whichever path wins.

**2026-12-01 addendum (health sweep) — a send gated on the deploy never happens in a session that ends at the merge.** On Nov 23, 25, 27 and Dec 1 the morning session merged the brief at ~05:04 ET and ended about a minute later; its Gmail step waited for the site to serve the new file (Vercel can take 35 minutes), so it never ran, left no failure row, and with the SMTP password still dead (above) nothing went out until the 06:00 ET health sweep sent it. The brief's email and the site are both rendered from the committed file, so the deploy is not evidence the email needs. Fix (playbook step 5b): send as soon as the submit returns a merge, rendering from the prepared file that was submitted, then verify the site. **Rule:** an email that is built from a committed file is gated on the commit, never on a deploy of it; and a step that can be skipped without leaving a record is a step that silently does not happen — the session that owns a send either sends or writes a failure row. The Monday Thesis Review session has the same shape (its task text says the workflow emails; the workflow's SMTP is dead): on Nov 30 nothing went out until this sweep sent it on Dec 1.

### 4.49 (2026-11-12, health sweep) — A stored figure that is a product of price is stale the moment the price moves; and a status test must match the words the writer actually writes

**What happened:** (1) The Watchlist and the stock page showed NVDA's market cap as $5.20T beside a $173.73 close. The listing reference record's market cap is the share count times the vendor's close on the day the record was fetched (400 of 400 sampled rows match exactly), and the records refresh on a slow rotation — 13,762 of 14,123 were over a week old — so NVDA's cap was priced at its Oct 28 close, 23% higher. Sorting the Watchlist by market cap put NVDA above Apple. (2) The homepage Trade Idea card and the note's header still read "planned close Nov 11" the morning after the SPY put closed, while the Macro Scorecard listed it closed at +14.7%. `tradeSchedule()` tested `status === 'closed'`; the scorer has only ever written `closed_horizon`, `closed_thesis` and `closed_invalidated`, so no call ever showed as closed outside the Scorecard. (3) SPCX (listed Jun 12) showed "—" for 52-week high and the distance from it: the rule demanded 200 sessions, but a stock listed inside the window has its whole trading year on file.

**Fix:** `stock_facts_build()` prices market cap as `weighted_shares_outstanding × the row's close` (stored figure as fallback) and accepts a listing date inside the 52-week window for the high/low (migration 20261112, applied by APPLY-MIGRATION on merge); the stock page re-prices the same share count at the close it shows; `tradeSchedule()` treats any `closed*` status as closed. Copy on the Watchlist tooltip and Methodology updated.

**Rule:** (1) Any stored figure that is derived from a price (market cap, yield, weight, P/E) is recomputed from the price the page shows, never displayed as stored — or it is labelled with the date it was struck. The sweep's cross-check includes cap ÷ shares = the close beside it. (2) A status test on a page is written against the writer's actual enumerated values (read them off the JSON), never the word you expect; a prefix test where the writer has sub-kinds. (3) "Needs N sessions" is right for a stock with gaps and wrong for a stock that did not exist: test the listing date first. Known and left: the search dropdown still shows the reference record's cap (ordering only). *2026-11-17 (health sweep): it was not ordering only — the dropdown PRINTED it, NVDA "$5.2T" at a $156 close beside a stock page saying $3.77T. A number left on screen because it is "only used for ordering" is still a number a reader reads. The dropdown now prints `stock_facts.market_cap` (blank where a name has none); the reference cap only orders the matches.*

**Applies to:** Lead Developer, UX Designer — every page that renders a price-derived figure or a call's status.

**2026-11-12 addendum (Joe asked about ONDS "Buybacks −284%")** — ONDS was real (diluted shares 128M → 491M in a year), but the same check found ~130 companies whose share-count change was a data fault: filings stored in thousands or ×1,000 (WAT −164,611%, true −65%; TBLA −85,112%, true +7%), "five rows back" not being a year back once annual rows sit in the quarterly series, and reverse splits reading as buybacks. `qt_quality()` now repairs units against each series' own median, compares the newest period with the one ~365 days earlier in the same tag, split-adjusts, and drops changes beyond 10x (migration 20261112b). This feeds 20% of the paper book's score, so it matters beyond the Watchlist. The Watchlist column is now "Share count, 1 yr" with the sign a reader expects (+284% = issued). **Rule:** an extreme value is checked against its source rows before it is called real or wrong; and a figure is shown with the sign and name a reader would use, not the factor's internal convention.

**2026-11-12 addendum (Joe, mid-session: "Why would you have a chart that shows 173, yesterday's close?" and "The watchlist has close prices?!")** — while the market was open the NVDA page led with the live $165.17 but its chart ended at, and was titled with, Wednesday's $173.73 close; its Open, Day range and Volume were Wednesday's bar beside a live price outside that range; Prev close showed Tuesday's. The Watchlist showed only last closes all session. Fixed: the chart's last point and title are the live price ("live today"); the prior-session stats are labelled with their date ("Nov 11 open"); Prev close is the close the live move is measured from; the Watchlist re-prices price, day move, every return, distance from high/low/averages and market cap at the live quote (each stored return r becomes (1+r)·live/close − 1), names without a quote are marked "close", and a stock added mid-session is added at its live price. **Rule:** during market hours, any figure that has a live value shows it; anything that cannot be live yet names the session it belongs to. The sweep runs at 06:00 ET, before the open — it must also read one stock page and the Watchlist from the record of the live session (the stored history cannot show this; read the code path).

### 4.50 (2026-11-11, Watchlist page; filed 2026-11-12) — "The newest price date" is not "the newest full close"; one ticker's latest row does not date the whole table

**What happened:** The Watchlist page's nightly build took the S&P 500 fund's newest price date as "the last close" and kept every ticker priced on that date. It was tested in the morning, when that date was yesterday and 12,629 tickers had it. It first ran live at 6:30 PM ET: a same-day feed had already written today's close for about 500 tickers, the full close file had not loaded, and the build stored 505 stocks instead of 12,629. Caught by counting rows on the live table minutes after publish, before Joe opened the page; fixed the same hour.

**Rule:** A build over the whole price table anchors on the newest date that the table broadly covers (here: at least 5,000 tickers), never on one ticker's newest row. A job that will run in the evening is tested against evening data — partial same-day rows included — not only against the settled morning state. After publishing a stored table, count its rows on the live system and compare with the count the test produced.

**Applies to:** Senior Quant, Data Steward, Lead Developer — every function that reads prices_eod across tickers (stock_facts_build, qt_factor_scores and any future screen).

### 4.51 (2026-11-12) — A free credit is a deadline; the writers' news source is a service we own, and an edition with no timed headlines says so

**What happened:** the four scheduled writers took their time-stamped headlines from the Bigdata.com connector (adopted 2026-10-07 because the scheduled sandbox cannot open most news sites and search snippets carry no time). Its free credit ran out at 11:57 ET on 2026-11-12, six hours before the Market Close run; Joe will not pay. Nothing had recorded that the source was on a metered free allowance, and the playbook had no instruction for an edition with no timed news.

**Rule:** (1) The writers read `news-wire`, a free service on our own database host that merges the publishers' public feeds and returns each headline with the publisher's own publication time. An item with no stated time is dropped by the service; nothing is ever stamped with the time it was fetched. (2) Fallback, written into `scripts/brief_agent_playbook.md`: one retry, then the edition publishes from the data feeds and states in its own text that no time-stamped headlines were available — no level, event or time is taken from an untimed story. (3) A source on a free credit or trial is entered in `data_vendors.md` with the allowance and the day it is expected to run out, on the day it is adopted. (4) Bigdata.com is on the retired list: never called, never re-attached.

**Applies to:** Data Steward (ledger, retired list), Lead Developer (the service, the task prompts), Senior Quant (the accuracy contract) — Morning Brief, Midday Update, Market Close, Trade Idea + X Chart.

### 4.52 (2026-11-12) — Two graders that name calendars differently flip a row all day; a quiet stretch is one email, and "ran, published nothing" is a stored state

**What happened:** the Trade Idea notes row was stored red from 2026-11-07 while every page said "All feeds current", and Joe was emailed "nothing published 7 / 8 / 9 times running" on Nov 9, 10 and 12. Three causes. (a) The six-hourly reconciler read the row's calendar name ("none") as business days; the 30-minute checker and the site read it as every day. On the reconciler's clock the 192-hour budget had not run out, so it wrote the row green; the checker wrote it red again half an hour later, and each of those was a green-to-red alert. (b) The checker called a skip "deliberate" only below seven skips, so from the seventh on every such flip went out under the skip-story subject — a once-only email became a daily one. (c) The stored column had no word for what the site has shown since 2026-10-02: the research ran this morning and published nothing.

**Rule:** (1) One calendar vocabulary: a name a grader does not know counts every day, in every grader (`reconcile_pipeline_health.py` now matches `freshnessClock`). A new grader is diffed against the shared clock on every manifest calendar value before it ships. (2) A producer that recorded a skip inside 1.5x its cadence, with no error, is stored as `skipped` by both writers — never red, never green; its dates are untouched and it reds on its own when the skip stamp ages out, which alerts as a healthy-to-red transition. (3) An email meant to be sent once is keyed on the event (`skips == 7`), and no other branch may borrow its subject line. (4) When the site and the stored row disagree about a feed, that disagreement is itself the bug to fix — do not chase the producer.

**Applies to:** Lead Developer, Data Steward — every writer of `pipeline_health.status` and every email keyed on it.

### 4.53 (2026-11-13, health sweep) — A book is cut at the date its SLOWEST open leg has printed, not only its yardstick's; and a site-wide widget that lives outside the page shell reads the skin's tokens, not the remapped palette

**What happened:** (1) From the 22:38Z scorer run on Nov 12 until the 05:30 ET price panel landed, the Macro Scorecard summary read "+0.27% as of Nov 12 vs S&P -0.98%": the three open ETF calls are marked from the stock-price panel (vendor T+1) and had no Nov 12 print, so `portfolio()` carried their Nov 11 value through Nov 12 while charging the S&P's Nov 12 move to the benchmark. The 05:06 ET morning brief copied it into the email under a "Thu Nov 12 close" snapshot; after the panel landed the same book read +0.65%. The page's own "marks pending" label never fired, because the summary claimed Nov 12. LESSONS 6.24 had cut the book at the benchmark's last close so a leg could not run AHEAD of the yardstick; nothing stopped a leg running BEHIND it. (2) The floating "Report a bug" pill (150×36, bottom-right, every page) sat on table values, calendar times and footer links at every width; and in dark mode it and its dialog rendered amber with grey type, because the widget lives in `<body>` outside `.mt-overhaul` and its dark block used `--c-111927`, which the terminal skin remaps to its accent.

**Fixes:** `portfolio()` stops the book on the last session every open call has a mark for (a leg stalled longer than `BENCHMARK_MAX_LAG_DAYS` is a dead feed and does not hold the book back); tests `test_the_book_waits_for_an_open_call_that_has_not_printed_the_index_session` and `test_a_call_whose_feed_has_stalled_does_not_hold_the_book_back`. The brief's Macro Portfolio band names its mark date ("· to Nov 12 close"). The launcher is a 36px circle at rest that unfolds its label on hover/focus; the widget's dark surface reads `--lg-panel` / `--lg-ground`.

**Rule:** (1) Two-sided cut: a book, an index of calls, or any sum over legs with different publication clocks is marked to the EARLIEST last print among its live legs, and says that date. (2) An email section that copies a page's figure copies its date with it. (3) A widget portalled outside the themed shell is checked in dark mode explicitly — a palette alias that is a neutral in one skin can be the accent in another.

**Applies to:** Senior Quant (the cut), Lead Developer, UX Designer (site-wide widgets).

### 4.54 (2026-11-16, health sweep) — A fix on one page is a fix to the same figure on every page; and a page list in code is copy that goes stale

**What happened:** (1) The 2026-11-11 fix (0.19 addendum) taught the stock page to show "Since listing (Jun 12) -13.6%" for SPCX, but the Watchlist read the same stock's YTD from `stock_facts`, which still computed close / last-year-end close - 1 and printed "—". Same stock, same figure, two answers. (2) The Data page listed the Watchlist under Workflows as "Watchlist — not a page" and counted 5 live surfaces: its `SURFACE_ORDER` list of real pages predates /watchlist (shipped 2026-11-11).

**Fix:** `stock_facts_build()` measures YTD for a stock listed this year from its first close, when that close is within a week of the listing date, and stores the base date in the new column `ytd_from`; the Watchlist marks such a cell with † and names the date under the table (migration 20261116). `SURFACE_ORDER` includes `watchlist`.

**Rule:** (1) When a figure's definition changes on one page, grep every other reader of that figure (here `ret_ytd`: stock page, Watchlist, stock_facts) and change them in the same PR. (2) Any hard-coded list of pages (nav, Methodology TOC, Data page surfaces, manifest tabs) is updated in the PR that adds a page — LESSONS 9.11 applies to additions as well as renames. Known and left: ~9,000 tickers (mostly small caps and funds) have no closes before April 2026, when the price panel widened from ~3,500 names, so their YTD and 1-year read "—" honestly; filling them needs a one-off history backfill.

**Applies to:** Lead Developer, UX Designer — every page that shows a return; every list of pages.

**2026-11-16 addendum (same sweep) — the Monday Thesis Review email has the same dead SMTP password and no Gmail path.** THESIS-REVIEW-WEEKLY failed at "Send to Joe" (login rejected, as in 4.48). The sweep rendered the committed review, claimed `thesis_review_email_log` (sent_by `gmail-health-sweep`) and sent it through the Gmail connector, then re-stamped `pipeline_health.thesis_reviews`. Until a new Google app password exists, every Monday needs that fallback. Also fixed: the review's "marks to" copied the scorer's run date (`trade_idea_scores.as_of`, a Saturday, "2026-11-14"); `thesis_review.py` now uses the newest mark date of the calls it keeps (rule 9.33: a label names an observation, never a run).

### 4.55 (2026-11-17, health sweep) — A dial is the series its label names, measured the way the engine measures it, against the engine's own lines

**What happened:** Home and Macro Landscape showed "Yield regime · 3-month change in 10Y **+51bp**", with lines "Deflationary ≤-11 · Inflationary ≥+32". The 10-year (5.12% on the tape) had moved +40bp over 91 days. The figure was the 10-year TIPS (real) yield's change — `useEngineRegime` preferred `real_rates` since the overhaul — under a label, and a click-through chart, for the nominal 10-year; and the lines were constants while the Engine (FRED DGS10, 13 weeks, 70th/30th percentiles of five years of Fridays) was calling the regime on +37 / -6 that week. The regime word agreed by luck: a reading between +32 and +37 would have printed "Inflationary" on Home while the Engine said Neutral. The MOVE dial was already fixed this way on 2026-10-01 (useEngineLevels); the yield dial next to it was not. Methodology printed the same stale constants.

**Fix:** `useEngineRegime` reads `ust_10y` and measures latest minus the close on or before 91 calendar days earlier (the Engine's `delta_y_3m_bp_live` method); every line on Home, Macro and Methodology comes from `macrotilt_engine.json` via `useEngineLevels` (stress and yield), the constants only as fallback; `engineGauges` takes the lines as arguments.

**Rule:** (1) A number under a label is the series the label names — check the hook's source series, not just the figure's format. (2) When two dials sit side by side and one is fixed to read the engine's lines, the other is fixed in the same change (4.54 rule 1). (3) Any threshold printed as a constant next to a rolling engine is copy that drifts; read it from the engine file. **Sweep check:** Home/Macro "10Y · 3-month change" = `ust_10y` latest minus the close 91 days back, ±1bp; the lines = `macrotilt_engine.json` yield_regime thresholds, rounded.

**Applies to:** Lead Developer, UX Designer — every regime/engine dial.

**2026-11-17 addendum (same sweep) — a column hidden by CSS still counts in a colspan.** On a phone the Watchlist hides its drag-handle column with `display: none`, but the table footer folded that column into its label's colspan, so the label covered Ticker, Price AND Day and every footer value printed one column to the right: the day average under "1 month", the since-added average under "Tag". Desktop was correct, so only a 390px read showed it. The footer now gives the drag column its own cell with the drag column's class, so whatever hides the column hides the cell. **Rule:** a cell that stands in for a column carries that column's class; never fold an optional column into another cell's colspan. Sweep check: at 390, each footer value's left edge = its column header's left edge.

### 4.56 (2026-11-25, health sweep) — A continuous futures series is two contracts in expiry week; name the contract

**What happened:** The 9.40 open item, measured. In the week before the January ICE Brent contract expires (Mon Nov 30), Yahoo's continuous BZ=F keeps January in its settled daily history but serves FEBRUARY as the live quote and as the newest bar. The 22:15Z evening pass stored Nov 23 = 86.72 and Nov 24 = 88.50 (February); the overnight passes rewrote them to 89.37 and 91.40 (January — identical to the explicit BZF27.NYM bars; BZG27.NYM printed 86.68 and 88.78). So each evening the tape showed Brent −1.0% on a day the front month rose 2.3% and WTI rose 1.9% — a 2.9-point gap, just under the page's 3-point roll guard, so nothing hid it. At 11:00Z on Nov 25 BZ=F's live quote was 88.09 against a 91.40 prior close: −3.6%, 0.4 points from firing the midday Brent gate on a day January Brent was −0.3%.

**Fix:** `scripts/futures_contracts.py` names the front ICE Brent contract for any date (month M expires on the last London business day of month M−2). The EOD producer replaces the last 10 days of BZ=F with that contract's own bars (history before that stays the continuous series; a failed contract fetch changes nothing). `midday_gates.py` quotes the named contract and measures it from that contract's own previous close.

**Rule:** (1) A continuous futures symbol is a splice; in expiry week its live bar and its daily history can be different contracts. Any number that compares a live or newest value with a prior close reads one named contract for both. (2) A guard tuned on the page (3 points) is not a fix at the producer: a wrong close that slips under it is still published to every other reader (the brief, the midday gate, the close edition). (3) WTI, RBOB and ULSD have the same shape; checked this run — CL=F's live and history are both January today, so nothing changed for them; the next WTI expiry (Dec 18) is the date to look again.

**Applies to:** Lead Developer, every futures feed.

### 4.57 (2026-11-27, health sweep) — An NYSE holiday is not a session; every "last completed day" rule needs the holiday calendar, not just the weekend

**What happened:** The morning after Thanksgiving three separate producers each treated Thursday 11-26 as a US session. (1) Yahoo's ^VIX history carries a bar dated every US holiday since May (05-25, 09-07, 11-26) — the next session's overnight print under the holiday's date. The tape read "VIX 26.8 −1.5 Thu close" and the morning brief printed VIX 26.80 −1.49 under "Wed Nov 25 close", while the same file's Nov 25 point was 28.29 and the brief's own VIX 1m/3m (1.076 = 28.29/26.29) was computed from it. (2) The uranium reading date rolled back off weekends only, so Wednesday's 89.50 was filed again under Thursday and the tile read "Thu close 0.00%" — the 10-30 fault, on a holiday instead of a weekend. (3) MASSIVE-DAILY's same-day fallback took Thursday as "the last completed New York session" at 01:17 ET Friday, saw Massive at Wednesday, fired, and rewrote 519 canonical Wednesday rows (AAPL, SPY, the watchlist names) as yahoo-sameday — the 9.38 overwrite, through the holiday door.

**Fix:** `fetch_history.py` drops NYSE-holiday points from the US cash-session indices (VIX, VXN, VIX3M, VIX/VIX3M, GVZ, OVX, MOVE) after the point-union, so a held holiday point cannot come back. `uranium_reading_date()` and `_uranium_point_ok()` skip US market holidays (self-test case added). The Massive fallback's last-completed-session loop skips NYSE holidays. The 519 rows heal on this evening's Massive run, which re-upserts Wednesday's panel.

**Rule:** (1) Any code that computes "the last completed session" or "the business day this reading belongs to" walks back over weekends AND the exchange's holidays; a weekday is not a session. (2) The sweep's tile-date check is run against the exchange calendar on the morning after every holiday: a US cash series with a point dated a US holiday is a red even when the value looks plausible. (3) Holiday lists in this repo are per-file constants (fetch_history.py, fetch_market_indicators.py, backfill_massive_initial.py, build_daily_brief.py, paper_fill_watchdog.py) and end at 2027; extend all of them together.

**Applies to:** Lead Developer, every producer that dates a reading.

### 4.58 (2026-11-30, health sweep) — "1 week" is Friday to Friday, not five sessions; and a flag word that names a fact needs the fact

**What happened:** (1) The Monday after Thanksgiving every stock page's Performance table and the Watchlist's 1 week / 1 month / 3 months / 1 year columns counted SESSIONS back (5, 21, 63, 252). With Thursday closed, "1 week" ran from Thu Nov 19, so the S&P read +1.7% for a week it rose 5.6% Friday to Friday (689.81 → 728.32) — the same morning the brief said the Nasdaq gained 6.7% "last week". SPCX read −3.5% for a week it rose 4.5%. Both pages agreed with each other, so no cross-check fired; only reading the number as a market person caught it. (2) Macro Landscape flagged the VIX term structure INVERTED at 0.9996 (VIX 23.81 under VIX3M 23.82 — contango): the tail word is chosen by percentile (92nd), and a percentile cannot put 0.9996 above 1. The 2s10s row had the same hole (INVERTED for any low-percentile curve, even a positive one). The same read found 10-Year Breakeven 2.15% flagged DEFLATION (4th percentile), and the same hole sat under CONTRACTING (ISM, M2, bank credit), SHRINKING (Fed balance sheet) and BELOW/ABOVE TREND (CFNAI).

**Fix:** return windows are calendar spans — the last close on or before the same date one week / month / three months / year earlier (`perfTable` in TickerPage, `stock_facts_build()` via migration 20261130, Watchlist tooltips, Methodology); moving averages, the 52-week range and volume windows stay in sessions. `tailWord()` in the registry prints a fact word only on the right side of its line (2s10s INVERTED below zero; VIX term structure INVERTED above 1, CONTANGO below 1), else FLAT; ISM CONTRACTING only below 50, money/credit/Fed balance sheet CONTRACTING/SHRINKING only below zero (else SLOWING), CFNAI BELOW/ABOVE TREND only on that side of zero (else SOFT/FIRM); the breakeven reads LOW/HIGH like the other rates — used by the Landscape row and the chart pop-up.

**Rule:** (1) A window a reader names in calendar words ("1 week", "1 month") is measured on the calendar; a count of sessions is labelled as sessions. Check every return window the morning after a holiday. (2) A flag chosen by rank may only use a word that is true of the reading; where the word names a threshold (inverted, negative, above par), test the threshold, not the rank.

**Applies to:** Lead Developer, Senior Quant — every return window and every flag vocabulary.

### 4.59 (2026-12-01, health sweep) — A freshness guard keyed on "built recently" lets an early build block the one that sees the data; and a close "on or before" a Monday review date is Monday's close

**What happened:** (1) The Watchlist showed SPCX at Monday's $137.92 beside a 1-month return of −7.2% and a $1.81T market cap, while SPCX's own page said +2.4% and $1.87T; LUNR, AAPL and every other row carried the same one-session lag. `stock_facts` was built at 07:43 UTC by the earnings-calendar job, before the T+1 price panel landed at 09:33, and MASSIVE-DAILY's rebuild at 10:23 skipped because the stored build was "under 3 hours old". The page re-prices the stored figures at the newest close, so the 1-month window silently ran from Oct 27 instead of Oct 30 (SPCX fell 6% on Oct 30). (2) The Monday Thesis Review closed XLE "at Friday's price, 5.5% under entry" in the review and its email; the Scorecard showed it closed Nov 30 at −4.6%. The scorer closed a broken call at "the last close on or before the review date" — Monday's close, once Monday's marks existed — while the review is written before Monday's open from Friday's marks (`marked_to`) and its playbook promises Friday's close. (3) /paper labelled the 4:53 AM ET overnight broker sync "after-hours prices".

**Fixes:** MASSIVE-DAILY rebuilds whenever SPY's newest `massive` row is newer than the stored `price_date`, whatever the build's age (rebuilt by hand this run: 12,674 rows on the Nov 30 close). `load_review_closes()` closes at the review's own `marked_to` date when it is earlier than the review date (test added; earlier closes unchanged because their `marked_to` equals their review date). A mark taken before 9:30 ET reads "pre-market prices".

**Rule:** (1) A "built recently, skip" guard must also ask "built on the newest input?" — age is not currency. (2) A verdict's effective date is the date of the data it was judged on, never the date it was published. (3) The sweep's cross-check includes Watchlist 1-month return and market cap against the stock's own page for at least three rows.

**Applies to:** Lead Developer, Senior Quant — every guarded rebuild and every reader of a dated verdict.

### 4.60 (2026-12-02, health sweep) — A same-day source with no backstop is a stale tile the day it moves; and a monthly book needs its labels the day it is built

**What happened:** (1) From the 2026-12-01 evening run, Treasury.gov's CSV export answered 404 for every year, nominal and TIPS. `fetch_history.py` held the prior file's points, so the 2Y, 10Y, 20Y, 30Y, 2s10s and 10Y real yield sat on Nov 30 on the tape, Macro and the brief snapshot through the Dec 2 morning, while every other US tile showed Dec 1. pipeline_health had them red ("producer returned nothing"); nothing on the site said so. The 2026-05-27 move from FRED to Treasury.gov (same numbers, a day sooner) removed the only other source. (2) The Dec 1 Quality Trend rebalance brought in PAYC, HALO, MANH and DOCU with no curated GICS label; /paper read "Unclassified 19.9%" (the third month running: QLYS/HNGE in October, five names in November).

**Fix:** a Treasury year that fails as CSV is read from Treasury's documented XML feed (`pages/xml?data=<type>&field_tdr_date_value=<year>`, parsed into the CSV's column names); a tenor Treasury.gov does not return at all, or returns only partly, is filled from FRED's copy (DGS2/DGS10/DGS20/DGS30/DFII10) with Treasury.gov winning every date it carries. qt_gics labels added for the four names and the Dec 1 book back-filled (migration 20261202).

**Rule:** (1) Every series moved to a faster source keeps the slower one as its backstop; "the source failed" must never mean "the tile froze". (2) The sweep reads the refresh log's Treasury lines when any rates tile is a session behind (`run_log` with `all:true` returns a green run's log). (3) On the morning after each monthly rebalance, check the new book for holes before the smoke test does: `select symbol from qt_target_book where rebalance_date=(select max(rebalance_date) from qt_target_book) and (sector is null or industry is null)`.

**Open:** when FRED serves, the series' `source` string still names Treasury.gov; if the XML door also fails for more than a few days, name the source on the page.

**Applies to:** Lead Developer, every producer with a single upstream.

### 4.61 (2026-12-02, health sweep) — "Each date's own front contract" still splices at expiry; a one-session change compares one contract with itself

**What happened:** The January ICE Brent contract expired Mon Nov 30. The 4.56 fix stored each date's OWN front contract, so Nov 30 was January (95.66) and Dec 1 February (94.79): the tape, Macro and the morning brief printed Brent −0.91% on a day WTI rose 4.9%, Gasoline 4.1% and Diesel 3.0% (three tankers hit mines in the Strait of Hormuz). The 3-point Brent/WTI roll guard fired as designed but hid the LARGER leg — WTI, the true move — and left the wrong Brent change on screen.

**Fix:** `brent_front_fix()` reads the whole recent window (10 days) from ONE contract — the one that is front on the newest date — so every change inside the window is one contract against itself; the splice moves back into older history. Self-test case added for the Nov 30 expiry.

**Rule:** (1) A change between two stored points is valid only if both points are the same instrument; "front month per date" is a splice by construction at every expiry. (2) A guard that picks "the larger leg" as the artifact is a guess; it is right only when the artifact is the big move. When the sweep sees the guard hide a tile, check which leg crossed an expiry. (3) WTI (CL) expires Dec 18 and RBOB/ULSD on Dec 31: check those tiles the evening of each.

**Applies to:** Lead Developer, every futures feed.

### 4.62 (2026-12-03, health sweep) — A health row is stamped by the run that does the work; and a zero-volume flat bar is the vendor's placeholder, not a session

**What happened:** (1) Every morning the site header read "1 feed stale: Massive splits" (Dec 2's rendered-page check shows it too) while the splits table had been refreshed the night before. MASSIVE-DAILY pulls splits every night, but nothing in that run ever stamped the `massive-splits` health row; its only writer was the once-a-day reconciler, so the row aged from one reconciler pass to the next and crossed its 49-hour budget a few hours before the next pass. The row also carried a free-text source ("splits (Polygon Massive)") instead of `massive`, so the 30-minute checker skipped the branch that reads the run record. (2) Valaris (VAL) stopped trading on Dec 1 when Transocean's takeover closed. Yahoo kept serving a Dec 1 bar with volume 0 and open = high = low = close = Nov 30's close, and the same-day price fetch stored it as a "Dec 1 close" on an evening visit to the stock page.

**Fix:** `backfill_massive_initial.py` stamps `massive-splits` (health row and run record) right after the splits upsert, red with the error if the pull fails; the row's source is `massive` and it was re-stamped from the table's newest ingest. `eod-same-day` skips a zero-volume bar whose four prices are equal and keeps looking back (deployed as version 7, tested on VAL: it now returns the Nov 30 session); the placeholder Dec 1 row is deleted by migration 20261203.

**Rule:** (1) Every health row has a writer inside the job that produces its data; a reconciler is a cross-check, never the only stamp — a row whose only writer runs once a day goes stale once a day. (2) A bar is a session only if something traded: volume 0 with open = high = low = close is the vendor carrying a price forward (a delisting, a halt), and storing it invents a close for a day the stock did not trade.

**Applies to:** Lead Developer, Data Steward — every producer with more than one health row, and every writer of `prices_eod`.

### 4.63 (2026-12-04, health sweep) — The Brent splice is on every continuous future: in roll season the evening bar is the next contract

**What happened:** Every evening from Nov 25 to Dec 3 the 22:15Z pass stored corn and wheat from the MARCH contract over a DECEMBER history, and the overnight pass quietly rewrote them. Dec 3: corn 464.75 (ZCH27) after Dec 2's 449.00 (ZCZ26) — the tape, Macro and anything reading the file showed corn +3.5% all evening on a day December rose 0.2% and March 0.1%; wheat 589.50 after 564.50, +4.4% on a day it fell 0.5%. Nov 25, the day December natural gas expired, the evening stored 3.675 (January) over a 3.269 December settlement. Yahoo's continuous ZC=F / ZW=F / NG=F keep the expiring contract in their settled history but serve the next contract as the live quote and the newest bar — exactly the Brent shape of 4.56/4.61, which was fixed for Brent only. Nothing alarmed: the dates were right, the values plausible, and by the 06:00 ET sweep the file was already correct. Found only by comparing each evening commit of `indicator_history.json` with the next morning's for the same date.

**Fix:** `futures_splice_fix()` in `fetch_market_indicators.py` (every CME future on the tape: corn, wheat, soybeans, gold, silver, copper, platinum, WTI, natural gas, ULSD, RBOB). It finds the named contract whose bar equals the continuous series on the previous date (that is the contract the history is made of) and, if that contract's own bar on the newest date differs by more than 0.2%, stores that bar instead. Nothing changes without that match, and an expired or unlisted contract is one 404 (`_contract_bars`, no retry). Contract months per root live in `futures_contracts.CME_CYCLES`. Tested live on Dec 4 against Yahoo: today's file unchanged for all eleven; a simulated evening (March bar on Dec 3) returns December's 450.00 and 561.50.

**Rule:** (1) A fix for one series' failure mode is checked against every series with the same shape the day it ships — 4.56 rule 3 named WTI/RBOB/ULSD; the grains, metals and gas were the same symbol type and nobody looked. (2) The evening tape is checked by VALUE, not just date: the sweep compares last evening's 22:15Z commit of `indicator_history.json` with this morning's for the same date on every futures tile; a difference over 0.5% is a red.

**Applies to:** Lead Developer, every futures feed and the weekday sweep.

### 4.64 (2026-12-09, health sweep) — A splice guard that needs an exact match fails in the delivery month; when nothing confirms the newest bar, leave it out

**What happened:** The evening-tape value check (4.63 rule 2) compared every evening's 22:15Z `indicator_history.json` with the next morning's for the same date. Wheat was wrong on the evenings of Dec 4 (583.00 against a 557.50 settlement) and Dec 8 (580.75 against 553.25): the tape and Macro showed wheat up about 5% all evening on days it barely moved. `futures_splice_fix()` (4.63) was running, and fixed silver, copper and corn the same evening, but did nothing for wheat. December wheat is in its delivery month: its own daily "close" on Yahoo is the last thin trade (ZWZ26 Dec 7: 553.25), not the settlement the continuous history carries (552.75). That one-tick gap is more than the 0.05% exact-match tolerance, so no contract was recognised as "the one the history is made of", and the March bar went through untouched. The December contract's own Dec 8 bar (561.75, a trade from the overnight session) would have been wrong too.

**Fix:** after the exact-match pass, `futures_splice_fix()` looks for a listed contract whose own newest bar equals the continuous series' newest bar while its previous bar is more than 0.2% away from the stored history. That is a positive sign the newest point is a different contract spliced onto the history; with nothing to correct it from, the point is left out for that pass, so the tile shows the prior session (named by its date) until the overnight pass stores the settlement. Selftest case added (Dec 8 wheat).

**Rule:** (1) A guard keyed on an exact match needs a branch for "no match": decide what is shown when the guard cannot confirm anything, and prefer the previous session, labelled, over a number that may be a different contract. (2) A delivery-month contract's own bars are not settlements; never use them as a correction.

**Applies to:** Lead Developer — every continuous-futures feed and the weekday sweep's evening-tape value check.

### 4.65 (2026-12-10, health sweep) — A missing file is not an empty day: when SEC's daily index is late, read the quarter's full index; and stamp a feed by the date it was filed, not a date a filer typed

**What happened:** scanner-insider_edgar-daily failed three runs running (Dec 10 00:38Z, 01:16Z, 11:30Z), every SEC request answered 403, and the header read "1 feed stale". It was not a block: SEC had not published the daily-index files for Dec 7, 8 or 9 (its listing stopped at form.20261204.idx), and its archive answers a file that does not exist with 403 and an S3 "AccessDenied" body, not 404. The script retried each missing file six times, counted it as a skipped filing, and failed on "zero filings across a 5+ day window". Worse, the two runs before it (Dec 8, Dec 9 morning) were GREEN while ingesting nothing after Dec 4: a missing file read as a quiet day, and the health row was stamped from the newest transaction date in the table, 2027-09-03 (a filer's typo), so it could never look old. Insider buying on stock pages and in the engine stopped at Dec 4 filings without any alarm until the window ran out of real days. The quarter's full index (full-index/2026/QTR4/form.idx, rebuilt nightly) carried all of it: 1,195 Form 4 lines for Dec 9 alone.

**Fix:** `ingest_form4.py` treats a 403 "AccessDenied" as "not there" (no retries, not a skipped filing); on a weekday with no daily file it reads that day from the quarter's full index, fetched once per run, so a late SEC file no longer becomes a missing day. The workflow stamps `insider_history_edgar` from the newest `filing_date`, which cannot be in the future.

**Rule:** (1) A source that can be late gets a second route to the same data before the day is written off as empty. (2) "Not found" and "refused" must be told apart by the body, not only the status code. (3) A freshness stamp comes from a date the producer controls or the record of when the data arrived (filing date, ingest time), never from a value a third party types into the data.

**Applies to:** Lead Developer, Data Steward — every SEC feed and every health stamp read back from a table.

### 4.66 (2026-12-14, health sweep) — A table's first row is not a listing date; a panel that began on a day looks like 8,000 IPOs on that day

**What happened:** The weekday sweep added MINT (a PIMCO fund trading since 2009) to the test Watchlist and its YTD and 52-week cells printed "—". Reading `prices_eod`: the full Massive panel (every US listing, ~12,000 a day) starts on 2026-04-27; before that the table holds only the ~3,600-name deep universe from the yfinance bootstrap. 8,405 tickers therefore had a first close of 2026-04-27, and every surface that measures "since the first close" took it as the day the stock listed: /ticker/BRK.A read "Since listing (Apr 27) +18.7%" while its own Company panel gave a decades-old listing date, risk figures read "since listing", and the Watchlist printed dashes for YTD and 52-week figures on established funds (MINT, MARW, PDI, PHYS, DNP …). No check could see it: every row on file was correct, the hole was the rows that were never written.

**Fix:** PANEL-GAP-BACKFILL (`scripts/backfill_panel_gap.py`) walks every weekday from 2025-12-01 to 2026-04-24, takes Massive's grouped daily bars (the same split-adjusted call MASSIVE-DAILY makes) and inserts only the (ticker, day) rows that are missing (`resolution=ignore-duplicates`), so the deep history and the canonical rows are never touched; a day already holding the full panel is skipped, so a re-run is cheap. It runs once when it lands on main and rebuilds `stock_facts` at the end. Same run: `shortName()` prints "Exchange-Traded Fund" as "ETF" (MINT was cut to "…Maturity Active…").

**Rule:** (1) "Since listing" is a claim about the stock, so it needs the stock's listing date, not the first row of our own table: before a page says it, the history start must agree with the reference listing date. (2) When a table's coverage widens on a date, either backfill the new names for at least a year behind that date in the same change, or every year-based figure for those names is wrong for a year. (3) The sweep reads a "—" on an established name as a red, and asks "is the data missing, or was it never fetched?" by checking the first date on file for that ticker.

**Applies to:** Lead Developer, Data Steward — every producer that widens a universe, and every figure measured from a first close.

### 4.67 (2026-12-15, health sweep) — A contract in its delivery month corrects nothing; when the contract rolls, the whole recent window rolls with it

**What happened:** The evening-tape value check (4.63 rule 2) found two wrong tiles on Dec 14. Silver read 42.785 (−1.2%) all evening and again at 02:49Z; the settlement was 41.73 (−3.6%, and SLV fell 4.0%). Yahoo's own bar was right; `futures_splice_fix()` replaced it with the December contract's last thin trade. Wheat read 557.00 (+4.2%) against a 528.75 settlement (−1.1%): Dec 14 was the December contract's last trading day, so it had no bar, and "nothing to compare" let the March bar through. The same gap would have printed wheat about +5% and corn about +3% the next evening.

**Fix:** in its delivery month the history's contract no longer overwrites anything. When the newest bar is positively a later contract's, the last ten days are read from that contract, the rule Brent has had since 4.61. Selftests use both Dec 14 cases and the two sessions after a roll.

**Rule:** (1) A named contract is a correction only before its delivery month. (2) "No bar on the newest date" on the history's contract is the roll itself, not a missing check. (3) A change across a roll is measured inside one contract, for every future on the tape.

**Applies to:** Lead Developer, every continuous-futures feed.

### 4.68 (2026-12-15, health sweep) — A fallback that only holds the old value still feeds everything computed from it

**What happened:** multpl.com has refused our runner since Nov 24. CAPE Shiller sat at its Nov 23 reading (38.2) for three weeks under a green row, because the "never go backwards" guard restored the held series after the run and the row is stamped by the run. Worse, the equity risk premium is computed DURING the run, from the hand-typed fallback that ends in March (34.2), so Macro showed −2.04% for November where the held CAPE gives about −2.4%, and April to October had been rewritten too (October −2.67 became −2.21).

**Fix:** when multpl cannot be read, `_cape_from_price()` extends the last published readings by the S&P 500 close (tested: Oct 16 to Nov 23 scaled 1.5% high), before anything is derived from CAPE; after 120 days it stops. The indicator's description says so.

**Also fixed:** the file kept every daily scrape beside a monthly history, so the "3-year range" was 81 readings from one autumn and 28 monthly ones, and CAPE at 36.9 read CHEAP, 13th percentile. `_cape_monthly()` keeps one reading a month plus the newest (42nd percentile).

**Rule:** (1) When a source falls back, list what is computed from it in the same run; a guard applied at the end does not protect a figure derived in the middle. (2) The sweep reads the DATE of every monthly series against its release calendar, whatever the row's colour.

**Applies to:** Lead Developer, Senior Quant.

### 4.69 (2026-12-15, health sweep) — A price history is re-based from the vendor's adjusted series, never by guessing a split from a gap; and a symbol is not a company

**What happened:** (1) SPCX (SpaceX, listed Jun 12) read YTD +574.5% on the Watchlist: the Dec 14 backfill (4.66) had inserted the bars of the fund that used the symbol until April. Thirteen symbols had the same fault (LAZR, SMCC, RNA, NINE, HYAC ...), and SATS, now a Strive preferred, carried EchoStar's history while ECHO "began" in June. (2) Checking the seam of that backfill showed about 170 stocks whose stored history was on the wrong split basis since spring. `adjust_splits_retroactive.py` looked for a price gap resembling the split factor: a 5% stock dividend (LARK, VABK, GPUS) resembled every ordinary day and was applied about 60 times, a split listed under two dates (NFE, MULL, COSM) was applied twice, and a gap outside the tolerance (CHSN, NAKA) was left. LARK, a $29 bank stock, held $1.19 for Apr 27.

**Fix:** the script now compares stored closes with the vendor's adjusted closes and overwrites what differs from two years of adjusted bars; older rows are scaled by the one ratio where the two meet. SPLIT-BASIS-REPAIR runs it once over the whole panel. `relabel_reused_ticker_rows()` runs with it and keeps an earlier company's rows under "<SYMBOL>_old". EchoStar's rows moved to ECHO.

**Rule:** (1) Where a vendor publishes the adjusted series, compare and copy; never infer a corporate action from a price move. (2) A repeatable job that multiplies stored data needs a test of its second run, not its first. (3) Any backfill by symbol checks the symbol's listing date first. (4) After a backfill, scan the seam: every ticker whose close changes by more than half between the last old row and the first new one is explained or fixed the same day.

**Applies to:** Lead Developer, Data Steward — every writer of `prices_eod`.

**2026-12-17 addendum (health sweep) — "repaired" was checked on the names it repaired.** The seam query in rule (4), run over every ticker before closing bug #1284, found 21 stocks still stepping by their split ratio on Apr 27 (VSEE $17.00 to $0.21). All had stopped trading, and both passes look only at names with a recent close. Repaired through `SPLIT_EXTRA_TICKERS` (a space-separated list the script takes for one run) and checked: no step left at the seam. **Rule: a repair is verified by running the detecting query over the whole table, not by looking at the examples in the bug report.**


### 4.70 (2026-12-15, health sweep) — The run that completes the data is the one that needs the database's own clock

**What happened:** At 06:05 ET none of MASSIVE-DAILY's seven scheduled runs since Monday's close had been started by GitHub, so the full Dec 14 panel (and everything built on it: breadth, paper-book risk, stock facts) was missing. The database's backup dispatch runs at 22:30Z, hours before the vendor publishes.

**Fix:** `massive_panel_morning_dispatch()` at 07:10, 08:40 and 10:10Z, Tuesday to Saturday: it starts the job only when the previous session holds fewer than 5,000 rows.

**Rule:** A backup dispatch is timed for when the data exists, and guarded on the data, not placed next to the primary's first slot.

**Applies to:** Lead Developer, every vendor feed that publishes the next morning.

### 4.71 (2026-12-15, health sweep) — A row carried forward to a newer close carries every column that depends on price, and a return is re-measured, not compounded

**What happened:** Between the bell and the morning rebuild the Watchlist prices a stock at the new close but carried only some columns. At 06:13 ET LUNR read $1.7B and −25.5% for a month beside $1.61B and −30.2% on its own page; SPCX $1.97T against $2.00T. The cap was left at the old price, and each return kept the prior session's starting close, which a footnote in the Methodology page excused.

**Fix:** `carryForward()` re-prices market cap and dividend yield, and 1 week to 1 year are measured from the same starting close the stock page uses (`shiftIso` is now one shared function). On the first session of a year, YTD starts again from the stored year-end close.

**Rule:** (1) When a row is moved to a new price, list its columns and mark each one re-priced, re-measured or unchanged. (2) A sentence explaining why two pages disagree is a bug report (4.5). (3) The sweep compares the Watchlist with the stock pages BEFORE the morning rebuild, not after.

**Applies to:** Lead Developer, UX Designer.

### 4.72 (2026-12-15, health sweep) — Two vendors, two spellings of one stock: class shares need a translation at every vendor call

**What happened:** /ticker/BRK.A showed five dashes under Technicals. Our symbols write the share class after a dot (BRK.B, BF.B, HEI.A), Yahoo after a dash. Three callers sent ours and got 404: the Technicals panel, the same-day close, and the deep-history backfill. So for 39 class shares the stock page and the Watchlist also showed the prior close every evening, with no error on the page.

**Fix:** `yahooSymbol()` in all three; both edge functions deployed and tested (BRK.B and BF.B returned the Dec 14 close, BRK.A gained history back to 1996).

**Rule:** (1) A new vendor call is tested with one class share (BRK.B) as well as AAPL. (2) The sweep's random stock pages include one class share.

**Applies to:** Lead Developer — every call that puts a stock symbol in a vendor's URL.

### 4.73 (2026-12-16, morning brief) — A bar the vendor lists with no close is a hole to fill, not a day to delete

**What happened:** The Nikkei tile read -1.11% "Wed close" while the index had fallen 0.28%. Yahoo served Tuesday's bar with a null close after Wednesday's session, so the purge dropped the Tuesday close already on file and the tile compared Wednesday with Monday. DAX had the same hole the same morning.

**Fix:** `_fill_prior_index_gap()` recovers the missing close from the vendor's own one-day change, only when the newest bar is that same session. The self-test covers it.

**Rule:** A one-session change compares two consecutive sessions. A session listed without a close is recovered or the change is not shown.

**Applies to:** Lead Developer — every daily price feed.

### 4.74 (2026-12-16, health sweep) — A pass that cannot see the newest session must not re-decide the days around it; and a job that reads everything to find a few fails the first cold morning

**What happened:** (1) From 21:40 to 23:30 ET on Dec 15 the tape read corn +4.5%, wheat +6.4% and copper +1.5%; the true moves were −0.2%, +1.1% and +0.1%. After the 18:00 ET reopen the vendor's list ends one session early. The stored Dec 15 close (March contract) was kept, but `futures_splice_fix()` ran on the shorter list and put Dec 14 back on the December contract. (2) MASSIVE-DAILY went red on Dec 15 and 16: `relabel_reused_ticker_rows()` read every price row of 2,000 recent listings and passed the 120-second limit, which also starved the V5 scan running beside it and skipped the Watchlist rebuild. (3) OPTT sat on two share bases at once: it was halted on the split check's older reference date, so there was nothing to compare.

**Fix:** `hold_recent_window()` leaves the last ten days as stored while the newest session is missing from the vendor's list. The relabel function reads two dates per symbol from the index (2.5 seconds). The steps after the split pass run even if it fails. A split stock with no bar on the reference date is compared in full.

**Rule:** (1) A step that chooses using the newest observation is skipped when that observation is absent. (2) The sweep reads every evening version of the tape file from git, not only the first and the last. (3) A check that compares on fixed dates names what it does with a stock that did not trade that day.

**Applies to:** Lead Developer, Data Steward.

### 4.75 (2026-12-16, health sweep) — A calendar that says "through February" must have January's jobs report; and a problem list nobody reads is not a check

**What happened:** The release calendar listed 37 releases "through February 10" with no January jobs report, CPI, retail sales, GDP or jobless claims. FRED had not loaded 2027, and the builder had written nine lines saying so into `econ_calendar.json` that no run read. Existing home sales was missing for another reason: NAR's page carries 2026 and 2027 in December, and every row was dated by the first heading.

**Fix:** until FRED carries a date of the new year for a release, the agency's own published schedule is used (BLS, BEA, Census); weekly Thursday releases are computed; each NAR row takes the year of the heading above it.

**Rule:** (1) The sweep reads `problems` in `econ_calendar.json` every run and fixes what it can. (2) Each December the following year's agency rows are added (`AGENCY_DATES`). The 2027 sovereign review table is still to add once S&P, Moody's and Fitch publish it. (3) A page with two years on it is parsed heading by heading.

**Also fixed the same run:** class shares (BRK.B, GEF.B) showed no short interest because FINRA spells them another way (4.72 again; every new vendor file is matched against BRK.B first). The stock page's +/− column is taken from the two figures as printed (9.12). Foreign companies lose "American Depositary Shares" from the name. Nikkei and DAX pop-ups show the day's move. On a phone every pop-up chart was drawn 24px wider than its box, so the newest weeks were cut off; the 320px floor is gone. On the Paper page, sector weights and risk sources are printed so that they add to the total beside them (9.12). The sweep also compares SVG text with the right edge of its box, because the DOM scan does not look inside a chart.

**Applies to:** Lead Developer.

### 4.76 (2026-12-17, morning brief) — A vendor's "previous close" is checked against the closes on file before a day move is printed

**What happened:** The banner read S&P −0.15%, Dow −1.20% and Russell 2000 −0.53% as "Wed close". The true moves were +1.17%, +0.43% and +0.82%. The quote vendor sent Monday's close as the previous close with Wednesday's price; the Nasdaq was right. The Dec 16 close edition repeated the wrong Russell figure.

**Fix:** `src/overhaul/lib/sessionBase.js`, used by the banner and the index pop-up. When the quote's session is on file, the move is measured from the stored close before it. During a newer session the vendor's figure is used unless it equals an older stored close.

**Rule:** A vendor's base is a claim, not a fact. Any surface that prints a day move from it compares it with the stored closes first. `lse-live` still passes the vendor's figure through, so the Watchlist and stock pages rely on it for symbols quoted from the fallback vendor.

**Applies to:** Lead Developer — every live quote.

### 4.77 (2026-12-17, health sweep) — 4.72 again, on dividends: a file nobody matched against our symbols says "no dividend" for every name it spells another way

**What happened:** /ticker/BF.B and the Watchlist said Brown-Forman pays no dividend. The vendor's dividend file writes BFB where its price file writes BF.B, and BACPRK where prices write BACpK, so the dividends of about 400 class shares and preferreds (HEI.A, LEN.B, TAP.A, every bank preferred) sat in the table under names no page asks for. Looking at one preferred found a second fault: the site upper-cased every symbol, so BACpK became BACPK and the 450 preferreds the search box lists all opened "Symbol not found". A third: they were all named as the company itself ("Bank of America", a $20 security).

**Fix:** `listed_symbol_map()` in `backfill_massive_initial.py` rewrites the vendor's spelling before dividends and splits are stored, and `copy_vendor_spelled_dividends()` copies what is already on file across by insert only (nothing is deleted; the old rows are unread). `src/lib/symbol.js` is the one place a symbol is tidied, used by the stock page, the search box, the Watchlist and the tab title; both close-fetching functions follow the same rule and Yahoo's BAC-PK spelling. `shortName()` names a preferred or a listed bond: "Bank of America preferred, Series HH", "W.R. Berkley 5.70% notes due 2058".

**Rule:** (1) "None" is a claim. Before a page says a company pays no dividend, the sweep checks one class share and one preferred that do. (2) A vendor can spell a symbol differently in two of its own files, so the BRK.B / BF.B / BACpK test is run per file, not per vendor. (3) Never call `toUpperCase()` on a symbol; call `normSymbol()`. (4) The sweep's random stock pages include one preferred.

**Still open:** exchange-traded funds and preferreds print "—" for market cap although we hold a share count. The stock page and `refresh_stock_facts` must change together so the two pages agree.

**Applies to:** Lead Developer, Data Steward.


### 4.78 (2026-12-17, health sweep) — A re-run can lose what the last run knew; a source that does not answer keeps its published dates

**What happened:** The sweep re-ran the release calendar to publish two new date rows. usda.gov refused that one request, and the January and February WASDE dates disappeared from the live calendar. Found by comparing the file before and after the run.

**Fix:** `keep_dates_of_silent_sources()` carries forward the future dates of any source absent from the new build and says so in `problems`; the WASDE page is tried a second time with browser headers.

**Rule:** (1) After any re-run, compare the new file with the old one and explain every row that went. (2) A failed read of a schedule is never an empty schedule.

**Applies to:** Lead Developer, Data Steward.


### 4.79 (2026-12-18, health sweep) — The last clock hour before a date changes is its own case; and a percentile is not a direction

**What happened:** (1) From 18:54 ET on Dec 17 until 01:40 ET the tape read EUR/USD +0.01%, GBP/USD +0.02% and USD/JPY +0.01%; the moves were +0.56%, +0.24% and −0.40%. The same on Dec 7 and Dec 10 (−1.2% shown as 0.0%). GitHub's late cron lands between 23:00 and 24:00Z, when the vendor's live bar has already opened the next session but is still dated today in London; `fx_bars()` read its open as the close of the day before. (2) The copper/gold ratio was built from the vendor's raw futures, not the tape's corrected closes, so it was 1 to 3% high every evening and overnight from Dec 15 (1.476 against 1.449). (3) The CP spread published a part-week value dated Friday Dec 18 at 20:04 ET on Thursday: "today" was the runner's UTC date. (4) The morning brief called 2-year Treasury speculators "extended long" and said the rise in yields had gone against them. They were net short 24% of open interest. The feed turned an 85th-percentile rank into the word "long".

**Fix:** `hold_fx_prior_close()` keeps the prior close on file between 17:00 ET and London midnight. `copper_gold_from_tape()` is used by both producers of the file. `_ny_today()` replaces the UTC date in the future-point guard, and a weekly point is published once its Friday is over. `brief-positioning` sends the net position in words, takes long or short from its sign, and uses the Macro page's 10/90 line. The Dec 18 brief is corrected on the site.

**Also fixed the same run:** the Paper page called the same marks "after-hours prices" at the top and "close" under the chart; the engine's drawdown gap is taken from the two figures as printed (9.12); "W-FRI" in a source line no longer links FRI as a FRED series; the 2027 Michigan, Empire State and Philadelphia Fed dates; S&P (Nov 27) and Fitch (Nov 6) both moved France to a negative outlook. On the Data page, feed names wrap instead of being cut with "…", each row has one unbroken line under it, and the source descriptions no longer name retired pages. The sweep clicks at least four tiles on that page, because the list only appears after a click. The same list dated the full-market closing prices Dec 18 before Friday's open: the 30-minute health check wrote the run time over the trade date the producer had stamped, so a panel a day late could not have turned red. It now keeps the trade date.

**Still open:** 2027 dates for TIC, G.19 and the Philadelphia Fed services survey, and the S&P, Moody's and Fitch review calendars (Fitch publishes its own in late December). None was readable on Dec 18.

**Rule:** (1) A feed that changes date at another city's midnight is tested at three times: just after our close, in the last hour before that midnight, and after it. (2) The sweep reads the PRIOR session's value in every evening commit, not only the newest. (3) A ratio of two corrected series is computed from the corrected series. (4) Long or short comes from the sign of the net position, never from its percentile.

**Applies to:** Lead Developer, Data Steward, the brief writer.

### 4.80 (2026-12-23, health sweep) — A figure computed two ways on two pages disagrees the morning after; and a fallback that only fires on "nothing" misses "almost nothing"

**What happened:** Three faults a reader could see before the open on Wed Dec 23, none of them on any check list. (1) The Paper Portfolio's "1-yr return" for Apple read +25.4% while Apple's own stock page read +26.0% for the same Tue Dec 22 close (Fortinet +143.9% against +140.7%). The Paper column took its base as "the first close on or after today minus 365 days"; read before the open, the prices are the prior session's, so the base was a session late. The stock page and the Watchlist measure from the last close on or before the same date one year before the date of the price. (2) Deere's stock page showed one headline, a week old, while that morning's "Deere stock" stories existed. The news search by symbol "DE" returns ten other companies' Frankfurt listings (".DE"), all correctly filtered out, but one stored headline survived, so the company-name search, which ran only when the symbol search left nothing, never ran; and it would have searched "Deere & Company", which finds one story where "Deere" finds today's. (3) The home page's "This week's data" left out today's 8:30 durable-goods report that the brief named. In late December FRED has not loaded the new year, so the Dec 23 advance report had no partner date and fell back to the tier-3 "Durable goods / factory orders" label, which the home page does not show.

**Fix:** (1) The Paper column uses the stock page's rule, anchored on the New York date of the mark shown (Methodology updated). (2) The company name, without "& Company", is searched whenever the symbol search leaves fewer than three headlines, and both lists are merged (Methodology updated). (3) The agency's own new-year dates count as the partner of the last FRED date when that date falls late in its month (gap up to 20 days across the holidays).

**Rule:** (1) Every figure that appears on two pages is computed from the same anchor date, and the anchor is the date of the price shown, never the wall clock: a "1 year", "since", or "YTD" read before the open is measured from the prior session. (2) A fallback that fires only on an empty result misses the thin one; fire it below a sensible floor and merge. (3) Any rule that pairs dates across a year end is tested in the last week of December, when the source has not loaded the new year.

**Applies to:** Lead Developer, every page that shows a return.

### 4.81 (2026-12-28, health sweep) — A calendar that lists only the events it can scrape a date for drops the ones whose date is a rule

**What happened:** On Mon Dec 28 the morning brief said the December Fed minutes were due that week, and the home page's Week Ahead, read from the same calendar feed, listed nothing between Thursday's jobless claims and the January ISM. The calendar builder carried the FOMC decision (parsed from the Board's calendar page) but had never carried the minutes: the Board posts a minutes release date only after the minutes are out, so there was nothing to scrape, and the event was simply absent. The brief's date guard reads the same feed, so a brief writing "FOMC minutes, Dec 30" would have been refused for a correct date.

**Fix:** `fomc_minutes_events()` dates the minutes by the Board's standing policy — 2:00 PM ET three weeks after each decision, moved to the next business day on a federal holiday — counting decisions that fall before the window (December's meeting is outside a window that opens Dec 21; its minutes are not). Tier 2, so they show on the Week Ahead. Methodology's Release calendar paragraph says how the date is set.

**Rule:** When a scheduled event's date is fixed by a published rule rather than a published list (minutes three weeks after a meeting, ISM on the 1st and 3rd business day, claims every Thursday), compute it from the rule. "No source lists the date" is not a reason for the event to be missing; it is a reason to derive it and say so in the event's time source.

**Applies to:** Lead Developer — the econ calendar and anything that reads it.

### 4.82 (2026-12-29, health sweep) — A calendar name the grader does not know silently becomes "every hour counts"

**What happened:** On Tue Dec 29 at 6 AM ET every page's header read "1 feed stale: Insider trading filings (SEC EDGAR)" while `pipeline_health` held the row green and the producer had run on schedule. The feed was fine: the SEC was closed Dec 24 and 25, so the newest filing date was Dec 23 and the Dec 28 filings had not been indexed yet. The manifest entry carried `data_calendar: "trading_days"` — a name `useFreshness` does not recognise — and no `release_calendar`, so both clocks fell back to `wall-clock`, and a Christmas week plus a weekend (135 wall-clock hours) beat the 120-hour data window. On a business-day calendar the same age is 63 hours.

**Fix:** the entry now carries `data_calendar` and `release_calendar` `us-business-day`, the calendar its filings actually follow. Checked with the site's own `gradeTwoClock`: red on wall-clock, green on business days, and an ordinary Monday stays green either way.

**Rule:** every manifest element's `data_calendar` and `release_calendar` must be one of `nyse-trading-day`, `us-business-day`, `wall-clock`. Any other spelling is not an error anywhere — it quietly grades on wall-clock and the feed goes red on the first long weekend. When a header pill names a feed whose producer is healthy, read the manifest entry's calendars before touching the producer.

**Same run, copy:** the Paper Portfolio Weight tooltip still said "Every name targets 2.5% — one fortieth" (and the contribution tip used a 2.5% example) from the 40-name design; the book holds 20 at 5% (Methodology, "Book."). Copy that states a number the strategy sets is checked against Methodology whenever the strategy changes.

**Applies to:** Lead Developer — the data manifest, the freshness grader, and the health sweep.

### 4.83 (2027-01-01, health sweep) — An expiring contract's last-day bar can be a copy of the day before; check it is a session before it wins

**What happened:** Thu Dec 31 2026 was the February ICE Brent contract's expiry day. `brent_front_fix()` (4.61) correctly named BZG27 as front on that date and let its bars overwrite the continuous series, but Yahoo's BZG27.NYM bar for Dec 31 was a placeholder: open = high = low = close = 87.06 with the same volume as Dec 30. March (the contract every quote showed, BZ=F 90.33) rose 7.1% and WTI 5.9% on Iran strike reports. From the evening pass onward the tape and Macro Landscape showed Brent 87.06 +0.03%, the close edition said "Brent $90.16 at the close", and the 3-point Brent/WTI roll guard hid WTI — the true leg — as the larger move (4.61 rule 2, again).

**Fix:** `placeholder_dates()` marks a vendor bar with four equal prices and zero or unchanged volume (the 4.62 stock rule, now for futures); `_named_bars()` returns it with the bars. When the front contract's newest-date bar is a placeholder, `brent_front_fix()` reads the next contract for the whole window, so the Dec 31 change is March against March (84.32 -> 90.33). Selftest case added from the real Dec 30/31 bars. Methodology "Closes" paragraph updated.

**Rule:** (1) A named-contract correction is itself data: before it overwrites a vendor value, check its bar is a trading session. (2) On every futures expiry evening, compare each tape move with its siblings (Brent with WTI, products with crude); a roll guard that hides one leg means one of the two is wrong — find which before trusting the guard.

**Applies to:** Lead Developer, every continuous-futures feed.

### 5.1 (2026-06-09) — Scheduled notification emails are once-per-day even when their workflow fires many times

**What happened:** Joe received 7–8 paper-trading emails in one day instead of 2: the morning workflow deliberately fires every 30 minutes as insurance against late scheduling, and order submission was rerun-safe — but every fire re-sent its email.

**Rule:** Any email wired into a workflow that can fire more than once a day goes through the send-once helper (one send per email type per ET day, ledger-backed, fail-open). Redundant timers are for reliability and must never multiply notifications. Joe's inbox contract: exactly one morning summary and one execution report per trading day.

**Applies to:** Lead Developer — all notification wiring.

---

### 5.2 (2026-07-06) — GitHub can drop an entire cron block; a GitHub-cron backup for a GitHub-cron primary is not redundancy

**What happened:** On Mon 2026-07-06 GitHub's scheduler silently dropped this repo's whole morning block (~08:00-11:30 UTC): the 06:15 ET brief writer, every BRIEF-FRESHNESS-SELFHEAL sweep fire, the screener, and all 7 pre-open fires of PAPER-PORTFOLIO-EOD-DAILY. The homepage showed Saturday's brief past 07:15 ET on Monday, and NO rebalance orders were queued for the open until a manual dispatch at 07:28 ET. The self-heal never fired because it rides the SAME scheduler that failed. MONITOR-RECONCILE (cron `0 */6 * * *`) was the only morning schedule that fired.

**The rule:** Every workflow whose morning outcome Joe depends on (homepage brief, pre-open orders) must be reachable by BOTH: (a) a `workflow_run` chain off MONITOR-RECONCILE (different cadence, empirically survives block drops), and (b) the Vercel morning-ensure cron (`api/brief-ensure.js`, `45 10 * * 1-5`), which checks the LIVE outcome on a non-GitHub scheduler and dispatches whatever is missing. New morning-critical workflows get added to both paths at creation time. Redundant off-hour fires must be provably safe: in-runner window/calendar guards + idempotent effects + send-once email helper (per 4.12).

**Applies to:** Lead Developer + Data Steward — all schedule work.

---

### 5.3 (2026-06-30) — A disabled-then-re-enabled scheduled workflow does NOT resume its cron until a commit re-arms it; and the brief generator must never crash on an omitted optional key

**What happened:** The homepage froze a SECOND day running. Two independent faults, same symptom. (1) DAILY-BRIEF-WRITER was manually disabled during the 2026-06-29 incident and re-enabled — but GitHub did not resume its 06:15 ET schedule. Every run in its history was a manual dispatch; the cron silently never fired for three straight weekdays (Jun 26 / 29 / 30) while the rest of the repo's scheduled jobs ran normally that morning. (2) When force-dispatched to recover, the generator crashed: the model returned a valid brief but omitted the optional `movers` key, and `validate()` hard-required `movers` and aborted the whole publish — even though `main()` already had a `movers` fallback one line later. Because the self-heal reuses the same generator, the safety net would have crashed too.

**Rule:** (a) A scheduled workflow that has been disabled does not reliably resume on re-enable — you MUST push a commit that touches the workflow file on the default branch to re-register the cron, then confirm the next scheduled run actually fires (look for an `event=schedule` run in the run list, not just `workflow_dispatch`). Treat "every run in history is workflow_dispatch" as proof the schedule is dead. Prefer never disabling a critical producer; if you must, re-arm by commit in the same change. (b) A content generator for a user-visible surface splits its output keys into HARD (cannot render without) and SOFT (default to empty); a single omitted optional field must never abort the publish and freeze the page. Validate hard keys only, default the soft keys, and add one model retry. (c) A safety net that reuses the primary generator does NOT protect against a bug inside that generator — the freshness self-heal guards against a missing run, not a crashing run; both failure modes need coverage.

**Applies to:** Data Steward (schedule re-arm + freshness), Lead Developer (generator robustness).


---

### 5.4 (2026-06-30) — Exactly ONE generator emails the daily brief (homepage writer is email-off); and NO automation may depend on Joe's laptop or a scheduled task

**What happened:** After re-arming the brief writer and dispatching it to un-freeze the homepage, Joe got a SECOND "Market Brief" email. Two generators were emailing him daily: the established legacy routine (~06:45 ET to gmail + EY, subject "Market Brief - Month DD, YYYY") and the newer cloud DAILY-BRIEF-WRITER (subject "Market Brief - YYYY-MM-DD", gmail only). The writer's real job is to refresh the homepage file `public/daily_brief.json`; it was never meant to add a second email. The writer's dual EDT/EST sibling crons plus the self-heal could also each fire a send (the once-per-day-email trap, 4.12). Joe: "I dont want two emails daily." He also set a hard rule: "We never use scheduled tasks. NOTHING RELIES ON MY MACBOOK BEING OPEN."

**Rule:** (a) Exactly ONE generator sends the daily brief email. The homepage writer is EMAIL-OFF by default (`BRIEF_SEND_EMAIL` unset) and only updates the homepage file; the legacy routine remains Joe's single daily email. If the writer is ever promoted to sole emailer, the legacy routine is retired in the SAME change - never both live. (b) The writer is idempotent per day: if the published brief is already today's it does nothing (no model call, no commit, no email), so any number of runs collapse to one. (c) HARD RULE: MacroTilt automation runs ONLY in the cloud - GitHub Actions, Vercel cron, Supabase, Google Apps Script. NEVER a Cowork/Claude scheduled task, and NOTHING may depend on Joe's laptop being open. Anything needing a reliable clock uses a cloud scheduler.

**Applies to:** Data Steward + Lead Developer. All.

**Amendment (2026-07-22, Joe-approved):** The "never a Cowork/Claude scheduled task" clause has ONE approved exception: the "MacroTilt Daily X Chart" scheduled task, which runs entirely in Anthropic's cloud (Joe's laptop closed or open makes no difference) and produces a chart + caption Joe posts to X manually. The rationale of the rule — nothing depends on Joe's MacBook — is preserved. Site/data automation remains cloud-scheduler-only; no other Cowork scheduled tasks without Joe's explicit approval.

---

### 5.5 (2026-06-30) — `supabase_get_all` raises `SystemExit`, not `Exception`; and `except Exception` silently swallows the contract

**What happened:** `MASSIVE-TICKER-REFERENCE-BACKFILL` was failing for 12 days. Root cause: `fetch_priority_overlay()` iterated `("positions", "watchlist")`, but both tables had been renamed/removed. `supabase_get_all` raises `SystemExit(f"select {table} offset {offset}: HTTP {status} {body}")` on non-2xx responses. The function doc said "Falls through silently if either table read fails — priority is a nice-to-have, not load-bearing" — but `SystemExit` is a subclass of `BaseException`, not `Exception`, so `except Exception as e:` never caught it. The script exited 1 on every run, leaving `massive-ticker-details` red (7-day SLA) for 12 days without a failure alert triggering the stuck-red escalation.

**Rule:** Any error boundary that calls `supabase_get_all` (or any function that raises `SystemExit` as an error signal) MUST use `except BaseException as e:` (or `except (Exception, SystemExit) as e:`) if the intent is truly "silently fall through." `except Exception` does NOT catch `SystemExit`. Additionally: when renaming or removing a DB table, grep the entire codebase for the old name before merging — table references live in scripts, workflows, AND the PostgREST string literals that are invisible to type-checkers.

**Applies to:** Data Steward, Lead Developer.

---

### 5.6 (2026-07-03) — A weekday cron is NOT a trading-day calendar; every order-submitting job asks the exchange calendar first

**What happened:** July 4 2026 fell on a Saturday, so the exchange observed the holiday on Friday July 3 — a weekday. The paper rebalancer's Mon–Fri crons fired; its only guards were a time-of-day window and a signal-freshness check (both passed on a holiday, correctly by their own contracts), and it queued 11 at-the-open orders at the broker on a day with no session — parking them for Monday's open and emailing a "rebalance queued" summary on a market holiday. The CLOSE snapshot phase and the INTRADAY mirror both already had market-closed guards; the one phase that SUBMITS ORDERS was the only one without. A prior weekday holiday (Juneteenth 2026-06-19) masked the gap because the diff produced zero intents that morning.

**Rule:** Any job that submits, modifies, or cancels orders confirms TODAY (ET) is a trading session per the broker's calendar (`is_trading_session`, Alpaca `/v2/calendar`) before doing ANYTHING — before intent computation, before DB writes, before emails. Holiday/weekend → quiet no-op (INFO log only; Joe's inbox contract is per TRADING day, so a holiday sends nothing). Calendar unreachable → BLOCK and file a P1 (fail-safe matches the freshness gate). A `1-5` cron field is a weekday filter, never a market-calendar filter; the two are not interchangeable. When adding a market-closed guard to one phase of a multi-phase pipeline, audit the OTHER phases for the same gap in the same PR — this shipped because close/intraday got guards and the submit phase didn't.

**Applies to:** Lead Developer + Data Steward; every workflow that touches broker orders.

### 5.7 (2026-07-30) — A monitor must be able to tell "nothing to do" from "nothing happened"; if it can't, it is not a monitor, it is a false alarm on a timer

The paper-portfolio watchdog filed a P1 "Paper rebalance did not complete
today" whenever it saw zero orders for the session. But the two-sleeve engine
correctly produces zero orders on any day the target book already matches the
holdings — most days. The alert text itself admitted the ambiguity ("the
producer did not run OR found no signals") and then filed a P1 anyway. Result:
the same bug reappeared on 6/15, 6/22, 7/23 and 7/29, was "closed" each time
(there was nothing on the trading side to fix), and came straight back — while
a real silent failure would have been indistinguishable from the noise.

Rules:
1. Before a monitor can call an absence a failure, it must hold evidence that
   the work was EXPECTED. Here that evidence already existed and was ignored:
   `paper_signal_capture.triggered_orders_count` records, every morning, how
   many orders the engine intends to place. Expected==actual on every day of
   7/16-7/30, including the zero days. Alert on expected != actual, never on
   actual == 0.
2. A monitor needs a separate liveness signal from its outcome signal. "Engine
   ran" (heartbeat rows written) and "engine traded" are different facts;
   collapsing them into one count is what created the ambiguity.
3. If an alert's own message contains "or" between two opposite diagnoses, the
   check is not finished — do not ship it.
4. Session-scoped work is windowed on the ET session date, not a rolling
   "last 12 hours" from whenever the job happened to fire.
5. A bug that returns after being closed is a defect in the DETECTOR until
   proven otherwise. Re-closing it is the wrong move.

### 5.8 (2026-08-01) — A producer fired by other pipelines has no clock of its own; the day a file-writer becomes a sender, every trigger path becomes a send path

**What happened:** the morning brief emailed Joe at **2:00am ET on a Saturday**, recapping Thursday's close. The day before it had emailed him **twice**, at 2:18:29am and 2:20:15am ET. Joe: "I got a brief email at 2am Saturday morning about Thursday close information. Cmon man."

**Root cause:** DAILY-BRIEF-WRITER fires on its own 06:15 ET cron **and** on `workflow_run` completion of three other pipelines — added because GitHub's scheduler kept dropping this workflow's cron. One of those three, MONITOR-RECONCILE, runs `0 */6 * * *`, i.e. 06:00 UTC = **2:00am ET**, every day including weekends. For as long as the writer only wrote `public/daily_brief.json`, a 2am Saturday run was invisible: it rewrote a file. On 2026-07-30 that same script was made the emailer (`BRIEF_SEND_EMAIL=true`) to fix a separate accuracy incident — and every one of those trigger paths silently became a *send* path. Nothing in the script knew what day it was or what time it was. The duplicate pair had a second cause: the only guard against re-generating was "is the committed brief already dated today?", which two concurrent runs both answer "no" before either has pushed — harmless when the result was a duplicate commit, two emails once the result was an email.

**Rule:** (a) **Promoting a job to a sender is a re-scoping of every trigger that fires it.** Before adding a side effect that reaches a human, enumerate every path that can fire the job — cron, `workflow_run`, dispatch, self-heal — and ask what that side effect does on the worst one. A trigger list is part of the blast radius. (b) **A time-of-day artifact must assert its own calendar and clock.** A pre-market brief may only be built on an NYSE trading day and inside the morning window; it does not inherit correctness from the schedule that was *supposed* to fire it. Gate it in the code, not the cron, because the cron is not the only caller. (c) **A "force" flag used by a safety net must not bypass the calendar** — the self-heal sets `BRIEF_FORCE_REBUILD` on every run, so the calendar escape hatch is a separate flag (`BRIEF_IGNORE_CALENDAR`) reserved for manual dispatch. (d) **Idempotency by reading shared state is not a mutex.** "Has someone already done this?" answered by reading a file two runners are racing to write is a check-then-act bug; when the act is irreversible (an email, an order, a payment) the claim must be atomic — here a `brief_email_log` table whose primary key is the date. (e) A deliberate skip must be **distinguishable from a failure** to every downstream step, or the weekend no-op becomes a red build and its own alert email. (f) A day-of-week label is a calendar fact — compute it; the 8/1 brief called Friday July 31 "Thu Jul 31".

**Applies to:** Lead Developer — the daily brief, and every scheduled job that emails, posts, trades, or otherwise reaches the outside world.

**2026-10-12 — same shape, the side effect was database load, not email (bug #1264).** Supabase warned twice in eight days that the Disk IO budget was running out. The largest single reader on the database was BREADTH-DAILY: it re-pulls 22 years of closes for ~600 names, and it is fired by every MASSIVE-DAILY completion — six runs on Saturday Oct 10 alone, each recomputing an unchanged panel. Rule (a) covers cost as well as messages: before chaining a heavy job onto `workflow_run`, count how often the upstream really completes, and make the job prove its input changed before doing the heavy work. BREADTH-DAILY now skips when the price panel's signature (latest date + rows on it) matches the one stored on the published series; manual dispatch always recomputes.

### 5.9 (2026-08-06) — A runner shortage has two shapes; the alert suppressor only knew one, so a GitHub outage emailed Joe "Workflow FAILED"

**What happened:** Joe got `[MacroTilt] Workflow FAILED: PAPER-PORTFOLIO-EOD-DAILY` (run 31116873789, 15:39Z). Nothing in MacroTilt was broken. GitHub was having a platform-wide Actions/Pages outage that afternoon, and dozens of our runs across eight different workflows died without ever executing a line of our code.

The 2026-05-06 suppressor was written for the shape we had seen: no runner is ever assigned, GitHub cancels the job, `conclusion=cancelled` — suppress. That afternoon produced a second shape: a runner IS assigned, `Set up job` hangs waiting for the image, and after ~3-5 minutes GitHub marks **that step** failed and ends the job with `conclusion=failure`. At the job level this is byte-identical to a genuine code failure, so `any(job.conclusion=='failure')` waved it straight through. Two of the day's runs took that path and both emailed. The runs that failed *inside the pre-open trading window* all succeeded — the three failures were 11:10, 11:39 and 11:59 ET, outside the 03:00-09:25 ET accept window, so there was never any trading impact. The alert did not say that, and could not: it reports the workflow name and a link, nothing about what actually broke.

**Rule:**

1. **A job-level conclusion is not a diagnosis.** `conclusion=failure` answers "did this job end badly," not "did our code fail." The discriminating fact is *which step* failed: if the only failed steps are GitHub's own scaffolding (`Set up job`, `Set up runner`, `Complete job`), the runner never came up and nothing of ours ran. A genuine failure always fails a step a MacroTilt author wrote. Classification lives in `.github/scripts/classify_run_failure.py` with real captured payloads as fixtures in `tests/test_classify_run_failure.py` — extend it there, not with another inline `python3 -c` one-liner in YAML.
2. **A suppression rule written against one observed failure shape will meet another.** When suppressing infra noise, enumerate the shapes the platform can actually produce (cancelled / setup-failed / timed-out / mixed) and classify on the invariant — "did an author-written step run and fail" — rather than on the symptom that happened to be in front of you. Anything the classifier cannot place returns `ambiguous` and still alerts: over-alerting is recoverable, a silenced real failure is not (0.1, 4.14).
3. **An alert whose payload cannot distinguish its own false positives will be ignored.** Joe learned in May to distrust these emails because they cried wolf; that is exactly how a real red goes unread for days (the bug this alert was built for). Any future change to this alert must state, in the email, *which step* failed — not just the workflow name and a link.
4. **An out-of-window no-op that dies on infra is not an incident.** Before escalating any alert on the paper-portfolio chain, check the ET clock against the phase's accept window. A failure at 11:39 ET on a workflow that only acts between 03:00 and 09:25 ET has zero blast radius, and saying so is most of the answer.

**Applies to:** Lead Developer — `WORKFLOW_FAILURE_ALERT.yml` and every watchdog that grades a third party's status field as if it were our own.

### 5.10 (2026-08-11) — When generation moves out of a pipeline, the pipeline's old generator becomes a daily false alarm; "the input hasn't arrived yet" is a schedule, not a failure

**What happened:** Joe: *"Why am I getting these emails every day now?! I get two emails saying the daily brief writer failed and then I get the daily brief email."* On 2026-08-06 brief generation moved off the metered Anthropic API and into the weekday morning scheduled Cowork session, which commits the brief to `main` around 06:10 ET. DAILY-BRIEF-WRITER kept its old job description: if the committed brief is not today's, call the API. The workflow fires 2–3 times every morning off its `workflow_run` piggybacks (05:31, 06:04, …) — every one of those runs happens BEFORE the session's commit lands, falls through to the dead API call, exits 1, and mails a `Workflow FAILED` alert. Then the real brief email arrives at 06:25 and proves nothing was wrong. Two red emails a day, every trading day, for a pipeline that was working.

**Rule:**

1. **When you move a capability out of a pipeline, remove the capability — do not leave it armed.** A code path kept "just in case" against a dependency that is deliberately switched off is not a fallback, it is a scheduled failure. Gate it behind an explicit opt-in env flag (`BRIEF_ALLOW_METERED_API`) that defaults to off.
2. **A consumer that runs before its producer is early, not broken.** Give it a deadline (`BRIEF_EXPECTED_BY_HOUR_ET`), exit green before it, red after it. "Not here yet" and "never came" are different events and must produce different colours.
3. **An alert that fires on a healthy day trains Joe to ignore the channel.** Any alarm that has fired on a day nothing was wrong is a bug in the alarm — fix the alarm the same day, do not filter the mail.

**Applies to:** Lead Developer, Data Steward — every workflow that consumes an artifact another process produces on a schedule.

### 5.11 (2026-08-11) — Redeploying an edge function resets its platform auth gate; a function that does its own auth must be redeployed with `verify_jwt: false`, every time

**What happened:** to give the Conviction book a backup dispatch path, I added two workflows to `trigger-workflow`'s allowlist and redeployed it. The deploy succeeded and returned `"verify_jwt": true` — the tool's default. That function authenticates its callers itself, with a `TRIAGE_WEBHOOK_TOKEN` bearer check, because its callers are pg_cron jobs sending an opaque token rather than a JWT. With the platform gate on, the Supabase gateway rejected the very next call with `401 UNAUTHORIZED_INVALID_JWT_FORMAT` before a line of the function ran. For roughly two minutes, every pg_cron backup that routes through it was disarmed at once — paper intraday, indicator refresh, universe snapshots, MASSIVE-DAILY, LSE-ARCHIVE-IV, the EDGAR insider ingest, and the two Conviction jobs I was in the middle of adding. Caught because I tested the path instead of trusting the deploy: `net._http_response` showed 401, and the three calls immediately before mine (20:35, 20:45, 20:50 UTC) showed 200, which dated the regression to my own deploy. Redeployed with `verify_jwt: false`; both paths verified 200 again.

**Rule:**

1. **`verify_jwt` is not remembered — it is re-declared on every deploy.** Any function whose callers are pg_cron, a webhook, or anything else without a Supabase JWT must be redeployed with `verify_jwt: false` explicitly. The safe default is wrong for this class of function, and it fails at the gateway where the function's own logs never see it.
2. **Say so in the function's header.** `trigger-workflow` now carries a DEPLOY WITH verify_jwt=false note at the top, because the next person to touch it will hit the same default.
3. **After deploying anything a cron calls, call it the way the cron calls it.** A 200 from the deploy API says the bundle uploaded, nothing about whether the caller can still reach it. One `net.http_post` and one read of `net._http_response` is the whole test.
4. **When you find a break, look at the rows just before yours.** The three 200s at 20:35/20:45/20:50 turned "something is wrong" into "I broke this ninety seconds ago" without guesswork.

**Applies to:** Lead Developer — every `deploy_edge_function` call on `trigger-workflow`, `gh-push`, `submit-bug-report`, or any other function with its own auth.

### 5.12 (2026-08-13) — A deadline set inside the producer's arrival spread manufactures a daily failure; and an alerter without a send-once claim turns one broken thing into an inbox full

**What happened:** Joe, on the fifth time of asking: *"Are you not capable of fixing this? … I have been getting them for a week now! Several emails daily. FIX IT PLEASE"* — daily `[MacroTilt] Workflow FAILED: BRIEF-FRESHNESS-SELFHEAL` emails, every weekday, at ~07:04 ET.

Two independent defects, both introduced by the fix for 4.25 and neither caught because that fix was verified against DAILY-BRIEF-WRITER only:

1. **The deadline was set on top of the producer's arrival spread, not after it.** 4.25 added `BRIEF_EXPECTED_BY_HOUR_ET = 7`: before 07:00 ET "the brief isn't committed yet" exits green, at/after 07:00 it exits 1. But the producer is the morning scheduled session, and its commit time is a *distribution*, not a point — 06:12 ET on 8/11, **07:20 ET on 8/12**. BRIEF-FRESHNESS-SELFHEAL's 11:03Z cron lands at 07:03 ET, i.e. reliably inside the gap. Every weekday it found no brief, hit the FATAL, and emailed Joe a failure for a brief that arrived healthy seventeen minutes later. Confirmed from run history, not inferred: 8/13 run 31693873038 and 8/12 run 31590138378 both failed at 07:03-07:04 ET on the step `Check live brief is current; regenerate + alert if stale`, and on 8/12 every run after the 11:20Z brief commit passed.
2. **The alerter had no send-once claim.** 4.12 mandated one email per type per ET day for *notification* emails, and the rule was never applied to WORKFLOW_FAILURE_ALERT itself. The self-heal fires every 30 minutes from 06:00-11:30 ET as deliberate scheduler redundancy; on a morning where the brief genuinely never lands, that is up to nine identical "Workflow FAILED" emails for one broken thing.

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:**

1. **A deadline grades a producer, so measure that producer's arrival spread before choosing it.** Pull the last N commit timestamps and put the deadline after the observed maximum with margin — never on the mean, and never on the time the producer is *supposed* to run. A threshold inside the spread is not a monitor, it is a scheduled false alarm. (Now 09:00 ET, env-overridable, one hour of margin before `EMAIL_UNTIL_HOUR_ET`.)
2. **One deadline constant, imported, never duplicated.** `brief_selfheal.py` had its own hardcoded `7` alongside the writer's. Two eyes on one deadline means two readers of one constant.
3. **Every alerter gets a send-once claim, keyed atomically.** 4.12 applies to alert emails, not just notification emails — an alerter is the *most* likely thing to be attached to a job that fires on a redundant timer. `public.workflow_alert_log`, PK `(workflow_name, ET date)`, 409 = already sent. Fail-open: a duplicate is an annoyance, a swallowed alert is how #1077 hid for three days.
4. **An alert may only describe what it actually did.** "Auto-fixed" is a claim about an action; assert it from the callee's return value, never from control flow reaching the next line. `bdb.main()` now returns its status and the self-heal alerts only on `"generated"`.
5. **When a fix targets a shared module, verify every caller of that module, not the one that prompted it.** 4.25 changed `build_daily_brief.main()` and was verified by dispatching DAILY-BRIEF-WRITER. BRIEF-FRESHNESS-SELFHEAL imports the same function, on a different schedule, and inherited the bug for two days. The blast radius of a shared-module change is its import graph.
6. **Joe asking the same question five times is the finding.** Four prior passes each fixed the workflow that was named in the email subject. Nobody asked "why is this arriving *every day at the same minute*" — a fixed-time recurrence is a schedule interacting with a threshold, essentially never a flaky job.

**Applies to:** Lead Developer — every freshness deadline, every alerting workflow, and every change to a script that more than one workflow imports.

### 5.13 (2026-08-13) — A publisher whose base branch moves under it needs a retry, not a report; and delete-then-recreate of a branch closes the PR you are about to merge

**What happened:** the 06:00 ET morning brief session composed Thursday's brief, passed `--prepare-file`, and POSTed it to `agent-write` with `merge: true`. GitHub rejected the squash-merge with `405 {"message":"Base branch was modified. Review and try the merge again."}`. `agent-write` had no retry: one 405 and the whole call returned `ok:false`, with the brief unpublished. The cause is not exotic and is not rare — `main` moves several times every weekday morning under the repo's own automation (`Indicator history auto-refresh`, `Index breadth (% > 50d/200d EMA) refresh`, both `[skip ci]`), and the publish window sits inside that spread. Two of those commits landed between the PR's merge-base and the merge call.

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:**

1. **A write path that races a moving base branch retries the merge; it does not report a race as a failure.** `agent-write` now loops up to 4 attempts, re-resolving `main`'s head on EVERY attempt (the point is that it moved), with short linear backoff. Retry only on failures a retry can clear — `Base branch was modified`, `not mergeable` / `mergeable state` (GitHub still computing), and 409. A genuine conflict or a permissions error must surface immediately, not spin.
2. **Never delete a ref to make branch creation idempotent.** Deleting closes open PRs on that ref and turns the retry into a different error. Create the ref, and on 422 (already exists) `PATCH` it to the new sha with `force: true`. The branch fast-forwards, the PR survives and re-points.
3. **Find-or-create, never create-and-hope, for any PR the caller may submit twice.** List `state=open&head=owner:branch` first, and treat a 422 on create as "list again" rather than as fatal.
4. **Grade a publisher against the arrival spread of the thing it writes into, not just its own runtime.** This is 4.28's lesson pointed the other way: 4.28 was about a *reader's* deadline landing inside the producer's spread; this is a *writer's* merge landing inside its own repo's automation spread. Both are a schedule interacting with another schedule, and neither is a flaky job.
5. **`ok:false` from a write helper is a claim about one attempt until the helper says otherwise.** The response now carries `attempts`, so a caller can tell "raced once, succeeded" from "never worked" without reading logs.
6. **Redeployed with `verify_jwt: false`** — 4.27 applies to `agent-write` too; it does its own `TRIAGE_WEBHOOK_TOKEN` bearer check and its caller sends an opaque token. The header of the function now says so.

**Open item, not fixed here:** `agent-write`'s source lives only in the deployed function — it is not in this repo, because the path allowlist (`src/`, `LESSONS.md`, `public/daily_brief.json`) deliberately cannot write `supabase/functions/`. That means the file just changed has no version-controlled copy and no review trail beyond this entry. Widening the allowlist is a permissions decision for Joe, not a cleanup to slip into a fix.

**Applies to:** Lead Developer — `agent-write`, `gh-push`, and every helper that commits-and-merges on a branch that automation also writes to.

### 5.14 (2026-08-13) — A calendar somebody has to re-type is wrong most months; and a homepage tile whose empty state is a full sentence hides its own outage

**What happened:** Joe: *"We have to improve our data (for example, PPI comes out today yet our upcoming data is blank)."* He was right, and the blank was two weeks old. The homepage "Upcoming data" tile read from `src/overhaul/lib/econCalendar.js` — a hand-typed `CURATED` array whose last entry was `2026-07-31`, plus a computed weekly jobless-claims generator. The tile deliberately skipped any date whose only event was jobless claims, so from **2026-08-01 onward it rendered "No scheduled releases coming up." on every single day** — through the August jobs report, through CPI on the 12th, and on the morning of the 13th while PPI was an hour from printing. Nothing alerted, nothing reddened, no chip existed: the tile had no feed behind it to be stale, so no freshness machinery could grade it. The June 2026 build spec had called the calendar "the genuinely new piece" and shipped the placeholder instead; the placeholder then aged out in six weeks.

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:**

1. **Anything dated that renders to a reader is a FEED, or it is a bug waiting for a date.** If a surface shows scheduled or time-varying content, it gets a producer script, a `data_manifest.json` entry, a `pipeline_health` row and a chip — on the day it ships, not when it breaks. A hardcoded array is acceptable only for values that are definitionally constant (release *times*, band thresholds), never for values that roll forward.
2. **The producer fails loudly rather than publishing an empty artifact.** `build_econ_calendar.py` exits 1 if fewer than three major releases land in a ten-week window: that is a broken fetch, not a quiet season, and the last good file keeps rendering. "Zero results" from a fetch is a hypothesis about the fetch first and the world second.
3. **An empty state names the reason, never just the absence.** "No major releases scheduled in the next ten weeks" (the data says so) and "The release calendar did not load" (the fetch says so) are different sentences, and the reader is entitled to know which one they are looking at. Companion to the 2026-07-30 empty-state rule: name the offending row, its value and the threshold.
4. **Do not derive a field the source does not carry.** The release calendar publishes the DATE a report lands, not the month it covers, and that lag is not uniform — the jobs report on the 4th covers last month, factory orders on the 2nd covers the month before that. The old tile printed "CPI (Jun)" by hand. The feed prints no reference period at all, because a derived one is wrong for a whole class of releases. Sourced-or-omitted (4.21a) applies to labels, not just to numbers.
5. **When one source bundles two reports, prove the split before shipping it.** FRED release 95 carries both the advance durable-goods report and factory orders, and 27 carries new residential construction twice. The pair rule (late-month entry, then early-next-month entry) was verified over 99 dates across 2023–2026 before it was applied, and where a date does not pair the honest release-family label is used instead of a coin flip. A clever heuristic that has not been run against history is a guess with better typography.

**Also shipped in the same change, and worth its own line:** `ops-code-commit` could write and replace files but never **delete** one, so a cloud session could retire a module and was then forced to leave the corpse in the tree. Dead source invites a future session to "fix" it. File entries now accept `{path, delete: true}` (`sha: null` against the base tree), governed by the same path allowlist — it widens what may be done to a path, never which paths. Redeployed with `verify_jwt: false` per 4.27.

**2026-10-13 — repeat, per-source this time (bug #1267):** existing home sales and NFIB were missing from the calendar on the day both printed. FRED's release calendar had stopped returning dates for release 291 (NAR) — an empty list, no error — and the window-wide "fewer than three majors" guard cannot see one release going dark. NFIB had never been carried. Fix: existing home sales is fetched from NAR's own rolling schedule page (stored 2026 copy used only on fetch failure, and that use is filed as a problem); NFIB is computed from its published rule (second Tuesday, 6:00 AM ET); and any monthly FRED release that returns zero dates in the window is now filed as a problem. Rule 2 applies per source, not only to the total.

**Applies to:** Lead Developer, Data Steward — every dated surface on the site, and every "we'll curate it by hand for now" shortcut.

### 5.15 (2026-08-18) — Two brief emails a day for twelve days, and I cleared the duplicate generator on a one-day sample

**What happened:** Joe: *"I got two daily brief emails today. Why?"* He had been getting two every weekday since ~2026-08-06. On 8/18 they arrived 09:50:41Z and 10:45:33Z; on 8/17, 09:52:32Z and 10:47:33Z. Identical subject (`Market Brief — YYYY-MM-DD`), different bodies, ~55 minutes apart.

Two generators, exactly the thing LESSONS 4.14 forbids:
- **10:45Z** — `build_daily_brief.py` via DAILY-BRIEF-WRITER. Branded HTML, `&#8227;` bullets, and a matching `brief_email_log` row every day (8/18 → run 32128325043 at 10:45:32.94Z, to the second). This is the hardened, version-controlled generator. **Keeper.**
- **09:50Z** — the legacy `Daily Market Brief` scheduled task (cron `45 9 * * 1-5`). Plain-text, `- ` bullets, **no `brief_email_log` row**. Its prompt is not in version control and it is the generator that shipped fabricated claims in LESSONS 4.21. **Must die.**

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:**

1. **Never clear a suspected duplicate sender from a single day's inbox.** Attribute across a window (here 3+ days), and attribute each message to a sender by evidence — a ledger row, a distinctive body marker, an arrival time matching a known cron — not by counting how many arrived. `brief_email_log.sent_by` identified the keeper to the second; the absence of a row identified the other.
2. **A day when the thing you are comparing against is broken is not a sample.** Before concluding "X sends nothing", confirm the *other* sender behaved normally that day. I had the evidence in hand — I fixed the workflow's crashed send myself an hour later — and did not connect it.
3. **Not deletable is not the same as not harmful.** The legacy task is `created_via: http_api`, so `delete_trigger` and `update_trigger` both refuse and its own session has no trigger tools. That made it inconvenient to kill, which is exactly why "it's harmless" was an attractive conclusion. Inconvenience must not colour the finding.
4. **State where the user has to go.** A routine invisible in the surface the user is looking at (it is absent from the desktop Cowork task list) needs a named alternative location, not "check your tasks".

**Applies to:** Lead Developer — every duplicate-notification investigation, and any claim that a component is inert.

### 5.16 (2026-08-18) — A bare `git push` in a repo that commits hourly is a scheduled failure

**What happened:** `macrotilt-engine-daily` failed 2026-08-17 (run 32063212545) at `Commit snapshot + history if changed`, and emailed Joe. Compute, contract check and history check were all green — the only thing that broke was `git push`, because another workflow landed a commit between our checkout and our push. This repo commits several times an hour from data pipelines, so the race is not an edge case, it is the expected condition.

Four workflows still had an unguarded bare `git push`: `macrotilt-engine-daily`, `BRIEF-FRESHNESS-SELFHEAL`, `CONVICTION-OPEN-DAILY`, `REPO-TREE-DUMP`. Others already carried `git pull --rebase origin main` before pushing — the pattern existed and had simply never been applied everywhere.

**Rule:** every workflow that pushes retries: rebase onto whatever landed, push, and repeat up to 5 times before calling it a real failure. `pull --rebase` alone is better than nothing but still races between the rebase and the push — the loop is the fix. When a defensive pattern already exists in the repo, applying it to ONE new site is half a fix; grep for every other site in the same change.

**Applies to:** Lead Developer — every workflow step that writes to the repo.

**2026-10-27 addendum (health sweep) — on a one-line file, a rebase does not race, it conflicts, and no loop fixes a conflict.** BREADTH-DAILY died at `commit` on two separate days (10-26 00:05Z, 10-27 08:40Z: `Could not apply … Index breadth refresh`) with the breadth computed and never published — Monday's read was missing from the site at the Tuesday pre-open under a green `pipeline_health` row. `public/indicator_history.json` is a single minified line, so when another producer commits it between checkout and push, `git pull --rebase` hits a textual conflict, not a push race; the 5.16 retry loop (`pull --rebase && push`, up to 5×) would have failed five times instead of once. Both collisions were with MARKET-INDICATORS-EOD, whose 08:40Z morning dispatch (added 10-23 for #1274) now lands in the same minute as this chain's post-panel fire — a fix on one producer changed the collision odds for another. Fix: the compute step writes its four keys to a sidecar; the commit step never rebases the file — it resets to `origin/main`, re-applies the keys onto whatever is there, commits and pushes, repeating only on a push race (idempotent, so a repeat is harmless). **Rule:** a producer that writes a few keys into a shared single-line file re-applies its keys onto the latest `main` at push time; it does not ask git to merge the line. The other writers of this file (INDICATOR-REFRESH, MARKET-INDICATORS-EOD, INDICATOR-DRILLS, TRADE-IDEA-SCORECARD, DATA-RECONCILER, REFRESH-ISM, PIPELINE-FRESHNESS-WATCHDOG) carry the same latent conflict and get the same treatment the day any of them lands on `workflow_failure_log` twice.

**2026-11-06 addendum (health sweep, bug #1278) — a retry loop whose last command is `sleep` reports success when it fails.** The trigger above ("the day any of them lands on `workflow_failure_log` twice") could never fire for INDICATOR-REFRESH or MARKET-INDICATORS-EOD: their `for _i in 1 2 3; do git pull --rebase … && git push && break || sleep 4; done` ends on a successful `sleep`, so a conflict exits 0 and the run is green. It happened twice in one evening: the 22:15Z pg_cron pass dispatches both jobs in the same second, EOD committed first, and INDICATOR-REFRESH's settled DXY close for 11-05 (101.58) was computed at 22:19Z and thrown away; the 01:07Z pair collided again. The tile sat on Wednesday all night under green runs; the sweep found it only from the tile-date check. Fix: both jobs now use the BREADTH pattern generalised — `scripts/json_key_merge.py BASE OURS TARGET` resets to `origin/main` and re-applies only the top-level keys this run CHANGED versus its own checkout (a key another producer updated since stays theirs; a carried-forward stale copy never reverts it), retries only on a push race, and `exit 1` with `::error::` if it still cannot land. **Rule:** every retry loop ends with an explicit failure exit; "the loop finished" is not "the push landed". The remaining writers of this file (BREADTH, REFRESH-ISM) already fail loudly.

### 5.17 (2026-08-18) — A watchlist matched on names nobody ever checked is a list, not coverage; and a failed step leaves evidence you can read without the log

**What happened:** the weekday sweep opened on MONITOR-RECONCILE red four runs in a row — 8/17 18:26Z, 8/18 00:44Z, 06:28Z, 12:27Z, nineteen hours — with **no `workflow_failure_log` row, no escalation and no email**. Nobody suppressed it. It was never being watched: MONITOR-RECONCILE is not on the `workflow_run` trigger in WORKFLOW_FAILURE_ALERT, and neither were 24 of the other 41 scheduled workflows. That trigger is not just the email path, it is the RECORDING path — a workflow absent from it fails into silence, which is the exact shape of #1077 (the freshness watchdog went down on a Friday night and we found out on Tuesday), still open across more than half the schedule fourteen weeks after the alerter was built to close it.

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:**

1. **A list of names is not coverage until something resolves the names.** `scripts/test_workflow_alert_watchlist.py` now asserts, in PR-CONTRACT-CHECK, that every watchlist entry resolves to a real workflow `name:` and that every scheduled workflow is either watched or in an explicit `UNWATCHED_BY_DESIGN` set with the reason it is switched off. It fails with 29 findings against the 8/18 state. Any configuration keyed on a string that lives somewhere else — a workflow name, a secret name, a column, a series key — is a silent no-op waiting to happen, and only a test that dereferences the string can tell coverage from theatre.
2. **On this trigger means RECORDED; VISIBLE means emailed. Never conflate them.** Adding the 24 missing workflows costs Joe nothing in his inbox — the tiering added on 2026-08-14 already routes background jobs to "recorded, escalate only after failures on 2+ separate days". "It would be noisy" is an argument for the right tier, never for no coverage at all.
3. **A guard is half a guard until its own failure is loud.** Ask of every new watchdog: what watches THIS? MONITOR-RECONCILE is the thing that keeps every freshness chip on the site honest; had it stayed down, the whole site could have gone stale-but-green with the header still reading "All feeds current".
4. **Before theorising about a failing step, look for what the step left behind.** A pushed branch, a written file, a table row, an uploaded artifact — each is a checkpoint that partitions the step into "before" and "after". Checking `git ls-remote` for the branch converted "the PR step is broken somehow" into "the push worked, `gh pr create` did not" in one command, with no log access at all. Read the artifact first; reach for the log second.
5. **A dated exemption outlives its date unless something deletes it.** `UNLISTED_UNTIL_UW_LAPSE` promised to empty at the 2026-08-12 Unusual Whales lapse and was still carrying the two dead UW rows six days later. The UW rows are now in `RETIRED_FEEDS` (retire a watcher of a vendor we no longer buy — never "fix" it), and the remainder is renamed `UNREGISTERED_LIVE_FEEDS`, which describes what it holds rather than a promise about when it will be empty.
6. **One clock, one reader — and that is not only about deadlines.** 4.28 rule 2 said a deadline constant is imported, never duplicated. The same applies to any rule two surfaces state in words: a market state, a threshold, a label. The second copy does not announce itself when it drifts; it just contradicts the first one somewhere the author is not looking.

**Applies to:** Lead Developer — every alert watchlist and cross-file name reference, every new feed's manifest entry, and every rule rendered in more than one place.

### 5.18 (2026-08-18) — A deadline on a feed that only refreshes when somebody looks is measuring quiet, not health

**What happened:** mid-sweep, the site header read **"1 feed stale · Live intraday price (1-minute bars)"** at 14:41 UTC — and read "All feeds current" sixteen minutes earlier and eleven minutes later. Nothing was broken at any point in that window.

`lse_intraday` is stamped by the `lse-live` edge function in `mode: "quotes"`, which runs **on view**: it fires when somebody loads a page that asks for quotes. So `last_good_at` recorded *when a human last looked*, not when a producer last ran — and it was graded against a **3-hour pull SLA**, with `market_hours_only` narrowing the gradeable window to 11:30-16:00 ET. Three quiet hours inside a trading session is not an outage; on a site with one reader it is a Tuesday. The stamps prove it: a pull at 10:42Z, nothing until 13:41Z, red in between.

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:**

1. **Before setting a freshness deadline, ask what actually refreshes the thing.** If the answer is "a visitor", there is no producer and a pull clock is measuring attention. Give it a scheduled heartbeat and grade THAT, or do not grade it on a pull clock at all.
2. **Derive the number from the heartbeat, then check both ends.** 21:50 UTC is 17:50 ET, so on a day with no visitors the pull is ~17.7h old when grading resumes at 11:30 ET and ~22.2h at the 16:00 ET close. 30h clears that worst gradeable moment with margin for a late heartbeat and for DST, and one MISSED heartbeat still crosses 41h by the next 11:30 ET. A deadline is only justified when you have shown it passes the quiet case AND fails the broken case — I verified seven scenarios against a frozen clock, and an earlier draft at 49h passed the first four and silently swallowed a five-day outage.
3. **A symptom that its own observation clears is a reproduction problem, not a small problem.** Freeze the clock, or inject the aged row, and make it fail on demand. "I could not reproduce it" and "it heals when I look" are the same sentence.
4. **Diff the deployed function against the repo before redeploying it.** `lse-live` v10 in production carried a v8 header comment this repo did not, so the version-controlled copy was not quite the source of record and a redeploy would have dropped it. It was only a comment this time. It was `agent-write`'s entire source in 4.29.

**Applies to:** Lead Developer, Data Steward — every on-demand / on-view feed, and every `market_hours_only` chip.

---

### 5.19 (2026-08-19) — A guard that outlives the formula it guards is a scheduled false alarm; and a gate scheduled against a producer's *believed* run time grades yesterday

**What happened:** the weekday health sweep found SCAN-INVARIANTS-DAILY red for 2026-08-18 on one row:

**The data was correct and the gate was wrong.** `check_scan_invariants.py` was written 2026-06-01 against the five-component score of that day. On 2026-07-07 the Conviction-Insider rebuild SHELVED dark-pool and options from the score as unvalidated — `run_screener.py` says so in a comment, `src/overhaul/lib/scoreWeights.js` (the single source of truth the drill-down renders from) says so in its header, and the score ceiling dropped from 10 to 5. The gate was never told. It kept passing for six weeks purely because `options_pts` and `dark_pool_pts` are 0 on a typical day; KURA was the first row where an *informational* column was non-zero, and a healthy pipeline went red. 4 + 1 − 2 = 3 = the score. Nothing was broken.

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:**

1. **A guard is a CONSUMER of the contract it guards. When the contract moves, the guard moves in the same PR or it becomes a scheduled false alarm.** This is 4.25 rule 1 ("do not leave a capability armed after you remove it") pointed at a *guard* rather than a producer, and 4.28 rule 5 (verify every consumer of a shared contract) applied to a file nobody thought of as a consumer. The 07-07 rebuild touched the scorer and the renderer and stopped there.
2. **If the producer stamps a version, the checker reads that version — it never hardcodes the formula.** `SCORING_MODELS` now maps `scoring_version` → (summed fields, cap). Both eras validate cleanly against real history: 2026-05-19..07-06 on five components, 07-07 onward on three.
3. **An UNKNOWN version is a hard, named failure — that is the whole point.** The gate now fails with "the scorer changed and this gate did not — add it to SCORING_MODELS", so the next rebuild cannot ship against a stale guard in silence. A guard that silently accepts what it does not understand is worse than no guard.
4. **Set a gate's schedule from the producer's MEASURED arrival spread, every time.** Pull the last N producer timestamps and put the gate after the observed maximum with margin. This is 4.28 rule 1, and it has now been violated twice in six days in two different files, so it is worth restating as a habit rather than an incident: *never write a cron comment asserting when a producer runs without querying when it actually ran.* Now `0 15 * * 1-5` — 11:00 ET (EDT) / 10:00 ET (EST), past the observed maximum in both.

**Also fixed in the same sweep, in `supabase/functions/ops-code-commit`:**

- **`run_log` added.** The function could report WHICH step failed and nothing more, so every sweep that hit a red had to reason from a step name. 4.28's "confirmed from run history, not inferred" is not reachable without the log text, and a guess that happens to be plausible is exactly how a false fix ships. The KURA diagnosis above took one call to the new verb and would otherwise have been guesswork. **Read-only observability is not a nice-to-have; it is the precondition for every rule in this file about not theorising.**
- **Deployed source had DRIFTED from committed source.** The live function carried `TRADE-IDEA-SCORECARD-DAILY.yml` in `DISPATCHABLE`; the committed copy did not, because 08-17 was hand-deployed and never committed. The next deploy from the repo would have silently removed it. **Deployed and committed source are one artifact — a hand-deploy is an open bug until it is committed.**
- **Delete-then-create of a branch ref removed.** 4.29 rule 2 was written on 08-13 for `agent-write`; `ops-code-commit` had the identical delete-then-create and was missed. Deleting a ref closes any open PR on it. Now: create, and on 422 force-PATCH.

**2026-09-04 (weekday health sweep) — violated a third time, one day after the checker shipped:** RENDERED-DOM-SMOKE's closed-session assertion trusted `event == schedule` to mean "pre-open". GitHub delivered the 2026-09-03 fire 3h48m late — 10:58 ET, market open — and the checker filed a false P0 (#1250) against tape tiles that were correctly stamped "live" on an open session. The event type says when a fire was *supposed* to happen; only the clock says when it did. The script now reads the actual ET clock at run time and skips the closed-session assertion when the fire lands inside regular hours (a weekday holiday can't be ruled out without a calendar — a monitor that cannot tell stays quiet, 5.7).

**2026-10-23 addendum (health sweep) — a consumer scheduled before its input lands measures yesterday, green.** The Paper cockpit's risk figures (10-day VaR, risk share, the market/style/specific split, shocks, alerts) are computed by QT-EOD-DAILY at ~23:57 UTC from `prices_eod`; the session's closes reach `prices_eod` with MASSIVE-DAILY's T+1 morning pass at ~08:15 UTC (read from `ingested_at`, every day since the cockpit shipped 10-21). So every row carried `as_of` = the previous session — `d` 10-22, `as_of` 10-21 — under a green `qt-risk-daily` stamp, and /paper rendered "10-day Value at Risk … as of Oct 21" beside "closing prices · Thu, Oct 22". The row was honest about its own date, which is why the rendered-page check is the one that caught it: two dates on one page that should match and do not. Fix: MASSIVE-DAILY re-measures the book after its price pass, guarded by the data (newest risk row's `as_of` < `d` AND `prices_eod` now holds SPY for `d`), so the five evening fires do nothing and the morning one runs once; the writer upserts on (`d`, account). Methodology's risk-cockpit paragraph says so. **Rule, restated:** a job that consumes another job's output is scheduled after that output's measured arrival, or re-runs when it arrives — and a stamp written before the input landed is a stamp about yesterday.

**2026-11-03 addendum (health sweep) — same shape, the Scorecard.** TRADE-IDEA-SCORECARD-DAILY marks single-name legs from `prices_eod`; its 21:15/23:00 UTC slots ran (GitHub-delayed) at 02:54/03:47 UTC, before Massive's T+1 panel landed at 05:00 UTC, and nothing re-ran until the next evening. On Nov 3 /scorecard read "As of November 2 close" and "25 days held to Nov 2" over XLE/FXY/UNG/WEAT returns marked at the Oct 30 close (XLE +7.3% shown vs +3.1% true); only SPY, which has a same-day source, was current. The sweep caught it by recomputing each row from `prices_eod`. Fix: the scorer also fires on MASSIVE-DAILY completion (`workflow_run`), the BREADTH-DAILY pattern; it commits only when a mark changed. **Check every run:** each open scorecard row's `mark_date` in trade_idea_scores.json equals the newest `prices_eod` date for its ticker.

**Applies to:** every guard, gate, smoke test and alarm — and to every change that moves a formula, a schema or a contract. The blast radius of such a change includes everything that *checks* it, not just everything that *reads* it.

### 5.20 (2026-08-20, merged 2026-09-01 from 4.51 and 4.52 — 4.51's root cause was disproved by 4.52 one day later and is archived) — Before writing "the evidence is unavailable", check whether you shipped the tool that provides it

**What happened:** the weekday sweep classified a daily scan's 8/17 failure as transient — green before, green after. It came back on 8/19. Pulling thirty runs instead of six turned a shrug into a signature: three of the four runs landing in one sixty-second slot had failed, and the other twenty-six runs, spread across eight other slots, had not. Six runs said flake; thirty said schedule.

I then stopped, wrote it up as an open item, and recorded a runner-concurrency collision as the unconfirmed suspect — on the stated grounds that *"cloud sessions cannot read Actions logs."* **That sentence was false when I wrote it.** The entry directly above it, shipped the day before, had added log reading for exactly this purpose, and said so in its own text. One call returned the answer: not runner concurrency at all — the database. The chained run lands while the price ingest is still writing the table the scan reads, and the query blows the database's statement timeout.

The real defect the log exposed was the retry: it backed off four seconds, then eight, against contention that lasts minutes. All three attempts fell inside one window. **Three attempts four seconds apart are not three chances; they are one chance taken three times.** Busy-class errors now back off 45s / 150s / 300s under a total budget so the job can never spin past its own timeout and sit on the concurrency group.

The same sweep found a second red: a feed's health row had been frozen for seven days at the value written when it was registered, and the site's header was telling every visitor "1 feed stale" while the content beside it rendered perfectly. The watchdog had no source mapping for the row, so it hit the anti-clobber guard — *"if this watchdog has no mapping, do not overwrite; another producer owns this."* **But no producer owned it.** Anti-clobber faithfully preserved a stamp nothing would ever refresh. It was the fourth row of that exact shape.

**Rule:**

1. **"Green before and after" earns a wider window, not a dismissal.** The transient/real call is only as good as the sample behind it. When a failure recurs at all, re-pull enough history to see whether the failures share a clock face before classifying it again.
2. **A fixed-time recurrence is two schedules interacting, never a flaky job** — and that includes chained triggers, not just clock schedules. Find the other schedule.
3. **Before writing "the evidence is unavailable", check whether you shipped the tool that provides it.** A capability added in one entry has to be used by the next one. The cost of not checking was a wrong root cause published as a suspect and a real defect left live for a day.
4. **Anti-clobber needs a named owner, or it is just rot.** "Some other producer stamps this" is a claim, and it is checkable: no fetch-log rows plus a last-good time equal to the row's creation time means *nobody* stamps it. **A health row with no writer is worse than no health row: it is an alarm that can only ever be wrong.** Registering a row without wiring its writer in the same change is forbidden.
5. **A retry has to outlast the thing that broke it.** Size backoff against the *measured* duration of the failure condition, never against a round number. Bound total patience explicitly whenever the job holds a concurrency group.
6. **An honest open item beats a confident fix** — but only after the available evidence is actually exhausted. Record the signature, the failing step, and exactly what is missing.
7. **Look at the page, not the row.** Every sweep before this one read the health table and stopped. Loading the site is what turned "one row is red" into "the site is telling every visitor it is stale."

**Applies to:** Lead Developer — every retry loop, every health row at the moment it is registered, every transient classification made from a short window, and every sweep that grades the database instead of the page.

### 5.21 (2026-08-27) — A safety net that grades the artifact cannot catch a failure of the delivery; and a backup that runs on the same scheduler as the thing it backs up is not a backup

**What happened:** the weekday sweep found that at 07:09 ET Joe had received **no** Market Brief email — `brief_email_log` had no row for 2026-08-27, `brief_email_failures` had none either, and Gmail returned zero. Nothing was broken. Every piece worked; the piece that *sends* simply never ran.

Read, not inferred. `DAILY-BRIEF-WRITER`'s six most recent runs were all `event: workflow_run` (00:05, 00:27, 03:01, 06:21, 06:47 UTC) — GitHub silently dropped today's `15 10 * * 1-5` schedule fire, the 4.13 / 4.17 pattern again. Those chained runs all succeeded and all correctly declined to send: `send_email` gates on `BUILD_FROM_HOUR_ET <= hour < EMAIL_UNTIL_HOUR_ET` (05:00–10:00 ET) and every one of them landed before 05:00 ET. The morning writer session committed a perfectly good brief at 10:19 UTC. So the artifact was current, the workflow was green, and the email did not exist.

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:**

1. **Grade the OUTCOME the reader experiences, not the artifact behind it.** The brief's outcome is an email in Joe's inbox. A guard on `daily_brief.json` proves a file was written and proves nothing about whether anyone was told. For every delivered surface, name the row that records delivery and watch *that*.
2. **A backup must not share a scheduler with its primary.** GitHub Actions cron is best-effort and drops fires; a GitHub-cron backup for a GitHub-cron job adds redundancy against the job and none against the scheduler. Backups live on `pg_cron` (or another independent trigger), always.
3. **A backup guards on the outcome row, not on a proxy for it.** `trigger-workflow`'s generic "did this workflow succeed in the last 90 minutes" dedupe is the wrong question here — this workflow succeeds several times a day without sending anything. `not exists (select 1 from brief_email_log where brief_date = today_et)` is the exact question, is idempotent, and composes with the send-once claim already inside the sender so a double fire still cannot double-mail.
4. **Both DST slots or neither.** UTC cron plus an ET business window means a backup pinned near the primary is correct for half the year. Pick times that stay inside the window under both offsets, or write two crons and say which is which.
5. **"Zero emails" is a diagnosis with three branches, and they are distinguishable without guessing** — the send failed (`brief_email_failures` has a row), the send was suppressed (`brief_email_log` has a row and no mail arrived), or the sender never ran (neither table has a row, and the workflow's run list has no `schedule` event for today). Check all three before touching anything; today it was the third and no amount of fixing the sender would have helped.

**Also in this pass:** `QT-FUNDAMENTALS-REFRESH.yml` added to `ops-code-commit`'s `DISPATCHABLE` set. Its 8/26 failure was fixed the same day (4.53), but the workflow is **monthly** — the fix could not have been exercised until 9/26, and `qt_fundamentals` would have sat at `filed <= 2026-08-12` straight through the 9/01 Quality Trend rebalance that scores off it. A monthly job that fails is repaired *and re-run* the day it fails; a fix that cannot be run is a hope with a commit sha.

**And one found by looking at a workflow with NO reds at all:** `QT-REBALANCE` has never run — zero runs in its entire history against a `0 13 1-4 * *` cron — because it landed mid-August, after its August window, and the live book was opened by hand through `QT-PLACE-ORDERS` on 8/14 and 8/17. Its first scheduled fire is **2026-09-01**, which is the new book's launch day, and 4.13 / 4.17 says GitHub silently skips a new workflow's first scheduled fires. A sweep that only reads red misses this entirely: an empty run list is not a green streak, it is an untested schedule. `QT-REBALANCE.yml` is now dispatchable (it scores only — writes `qt_target_book`, places no orders by design), so a skipped fire on 9/01 is one call rather than a launch-day re-implementation of the scorer.

**Applies to:** Lead Developer — every scheduled delivery, every safety net, every "the workflow is green" that has not been checked against the thing the reader actually receives, and every workflow whose run list is EMPTY.

### 5.22 (2026-08-28) — A retirement that stops at the decision leaves the machine running; and a book is the account that held something, not the newest account number

**What happened:** the weekday sweep loaded macrotilt.com and the header read **"1 feed stale"**, then loaded `/paper` and found it publishing, in the present tense, for a strategy Joe had retired two days earlier:

> PAPER PORTFOLIO · **LIVE** · marks sync every 10 min · **Since inception 0.00% · vs S&P 500 +0.76%** · Quality Trend — **live since Aug 17, 2026**

Every one of those numbers was false. Quality Trend's real record is **−6.45%** over Aug 17–25 on account `PA3G9FV5AN1G`, which Joe closed on 8/25; he retired the strategy outright on 8/26 (`paper_portfolio/TACTICAL_BOOK_SPEC.md`, whose own build order says *"Site: retire the Quality Trend framing on /paper — not optional"*). The public page was claiming a flat book and three quarters of a point of alpha that no account ever earned.

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:**

1. **A retirement is not done when the decision is recorded. It is done when nothing is left that can still act.** Before closing one, enumerate what the retired thing OWNS — workflows, pg_cron jobs, edge functions, `pipeline_health` rows, `data_manifest.json` entries, alert watchlists, dispatch allowlists, page copy — and delete all of it in the same change (0.10). A spec file that says "retired" while the cron still fires is documentation, not retirement. This one owned eleven things and the retiring commit touched one of them.
2. **Identify a book by what it HELD, never by which row is newest.** A funded-but-never-traded account produces flawless rows and is not a book. The selection is now data-keyed — newest epoch containing any row with `n_positions > 0` — so an account that never held a share can never become the record, whatever its number or date. Companion to 4.53 rule 4: date-keyed gates expire on their own, but only a data-keyed one survives the plan itself being cancelled.
3. **An inception date and a benchmark baseline belong to an epoch, so read them off it.** Hardcoding either survives the account it describes and then silently re-labels the next one. `bookRan` and every "since" figure now come from the rows being shown; the page has no book dates in it at all.
4. **A number stated by the rendered page is a claim you are making.** "0.00% since inception" and "+0.76% vs the S&P" were arithmetic on mismatched sources — right formula, two different books — and no test, health row or SQL query could see it, because every input was individually valid. Only loading the page catches this class (0.12), which is why the sweep loads it.
5. **When you write a lesson predicting a failure, close it in code the same day or file it as an open item with a date.** 4.53(b) predicted this in prose, the prose was correct, and prose does not select an account.

**Repeat, mirrored (2026-09-01):** rule 1 cuts BOTH ways — an un-retirement must also be reversed from the retirement's own footprint, item by item. The relaunch restored workflows, health rows, cron and manifest entries, but not the alert watchlist: `WORKFLOW_FAILURE_ALERT`'s trigger list and VISIBLE set still carried the 8/28 removals, so the relaunched book's first custody-check failure (Sep 1, 21:41 UTC — itself a false alarm from a backfilled snapshot's write-time timestamp) was neither emailed nor even recorded. Restored the four QT entries to trigger list, VISIBLE, and the plain-English copy map. Before declaring a restore done, diff the retiring commit and account for every file it touched.

**Applies to:** Lead Developer, Data Steward — every retirement, every page that renders one book out of several epochs, and every hardcoded inception, baseline or launch date.

### 5.23 (2026-08-28) — Every trigger on the "reliable path" fired, all five were green, and not one of them could ever have sent the email

**What happened:** the weekday sweep found **zero** brief emails for 2026-08-28 — no `brief_email_log` row, no `brief_email_failures` row, and `DAILY-BRIEF-WRITER` showing five consecutive **successful** runs that morning. Every surface a monitor could look at was green.

The five runs fired at 04:31, 05:06, 06:04, 08:13 and 08:38 UTC and every one printed `brief status: skipped_too_early`. `build_daily_brief.py` refuses to touch "today's" brief before **05:00 ET** (`BUILD_FROM_HOUR_ET`), and 08:38 UTC is 04:38 ET. The workflow's own `10:15 UTC` cron — the one path that lands inside the window — was dropped by GitHub again (4.13 / 4.17). So the brief was written to the site on time by the morning session (10:12 UTC) and nobody was told.

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:**

1. **A trigger has to land inside the window of the thing it triggers, and that is a fact you measure, not assume.** Before adding workflow B as a backup trigger for workflow A, compare B's observed *completion* times against A's own guards. Same clock, both numbers written down. "B is reliable" and "B is useful here" are different claims, and only the second one matters.
2. **A green run that did nothing is not evidence the path works.** `skipped_too_early` five times is a healthy exit five times and an untested channel. When a job's success is compatible with total inaction, exercising it proves nothing — grade it on the OUTCOME row (4.54 rule 1), which here is `brief_email_log`, not on the run's conclusion.
3. **A retired name in a redundancy list is worse than a short list, because it is counted.** `PAPER-PORTFOLIO-EOD-DAILY` sat there for two weeks after retirement, making a two-entry list look like three. Same shape as 4.41 (a watchlist matched on names nobody checked): a retirement deletes the name from every list that names it (0.10).
4. **The independent-scheduler backup is the one that actually held.** `pg_cron` at 12:20/13:20 UTC (4.54) was the only mechanism left standing today; a third, earlier slot at 11:40 UTC now restores the normal arrival time. Both sit after the producer's observed commit spread (10:12–11:20 UTC) and inside the 05:00–09:59 ET send window under both offsets. Chosen from measured history, per 4.28 rule 1.

**Applies to:** Lead Developer — every `workflow_run` backup trigger, every redundancy list, and every job whose "success" includes doing nothing.

### 5.24 (2026-08-31) — A column the query never asked for is a feature that never ran; and `cancelled` is where a genuine failure goes to hide

**What happened:** two independent silent failures, found on the weekday health sweep, neither of which had ever raised a red anywhere.

**(a) The deliberate-skip suppressor had never once suppressed anything.** At 07:00 ET Joe got two emails one second apart about the same row: *"Trade Idea notes has stopped updating"* (last updated 5 days ago) and *"Trade Idea notes still not updating after 8 days"*. Both were false. The Trade Idea writer had run that morning at 09:20Z, looked, and deliberately published nothing, recording a five-paragraph reason in `pipeline_health.last_skip_reason` — exactly the case the 2026-08-26 skip-awareness change was built to keep out of his inbox.

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:**

1. **A column list is code, and an explicit `.select()` is the only place a field's existence is decided.** Adding a column to a table, a type, and the logic is three quarters of a change. Every migration that adds a column ships with the read path that fetches it, and any PR touching a `select(...)` string re-reads the type beside it. A declared-but-unfetched field fails silently forever: `undefined` flows through every comparison as a plausible answer.
2. **Prove a new suppressor actually suppresses, on real data, before trusting it.** The 8/26 change had no test and no post-deploy check that a skipping row went quiet. One query — does the row the feature exists for still alert? — would have caught it that day instead of five days and four false emails later.
3. **Never measure the duration of a state with a timestamp written by something else.** `last_alerted_at` answers "when did we last email", not "when did this go red". A state that has a duration gets its own column, stamped on entry and cleared on exit (`red_since`), and NULL means "starts now" — a week's delay in an escalation is a cost; an invented one is a lie.
4. **A tuning change to a feature is a claim that the feature runs.** Before moving a threshold, confirm the code path reaches it. The 8/30 re-tune of `SKIP_ESCALATE_AFTER` looked like maintenance of a working system and was maintenance of a dead one.
5. **Every alerting threshold must be reachable.** The skip-aware subject line required `wasGreen && skips >= 7`, and a row that has skipped seven times has been red for weeks — the branch could never execute. When adding a condition to an alert, state the sequence of states that reaches it; if you cannot, it is dead code with a comment attached.
6. **The producer owns its own deadline; `timeout-minutes` is the runner's last resort, not a monitor.** A job killed by the runner ends `cancelled`, and this project suppresses cancelled by policy — so a job that relies on `timeout-minutes` to stop it fails invisibly by construction. Every scheduled script gets a wall-clock budget of its own, set well outside the observed spread of a healthy run and well inside the job timeout, that exits non-zero with a message naming the budget. That converts an invisible cancellation into an ordinary failure the existing alerting already handles.
7. **Run every scheduled python with `-u`.** A hang that prints nothing is a hang nobody can locate, and the difference between a diagnosable outage and a guess is two characters.
8. **Any `while True` that pages an API is an infinite loop with good manners.** Bound it, and raise naming the query when the bound is hit.

**Open item, deliberately not fixed here:** `WORKFLOW_FAILURE_ALERT` still discards every `cancelled` run. The right discriminator already exists in that file for the mirror-image case — *which step* ended badly: a runner shortage dies at GitHub's own scaffolding (`Set up job`), while a timeout kill cancels a step the workflow author wrote, after earlier author steps succeeded. Applying it needs care, because the tiering rule ("background jobs email only after failing on 2+ separate days") can never be satisfied by a weekly job, so a weekly producer would still go unreported. Changing alerting policy blind, on a sweep whose whole purpose is to keep Joe's inbox quiet, is how the 2026-08-13 inbox flood happened; it wants its own change with its own verification.

**Applies to:** Lead Developer — every edge-function `select`, every alert condition, every scheduled script, and every migration that adds a column.



### 5.25 (2026-09-01) — A reorganisation built on a stale base silently reverted two merged entries, and nothing noticed

**What happened:** two LESSONS entries were written, merged to `main` and reported as shipped on 2026-08-31 and 2026-09-01 — one recording a regression on 0.7, one recording the unswept bug queue. Neither is in the file. A later reorganisation of LESSONS.md renumbered the whole document from a base that predated both merges and wrote the result back wholesale, taking both entries out. No conflict was raised, because the reorg replaced the file rather than editing around them. It was found only because the next session went looking for its own entry by text and could not find it.

This is 0.3 — never commit a repo file from a stale copy — arriving through a path 0.3 does not obviously cover: not a stale local checkout, but a stale *in-memory* version of a file that several jobs and sessions append to every day. LESSONS.md is the highest-traffic append target in the repo, which makes it the likeliest file to be clobbered and the worst one to lose silently, since its whole function is to stop mistakes from repeating.

**Rule:**

1. **A whole-file rewrite of an append-heavy file re-reads `origin/main` immediately before the write and diffs its own base against it.** If anything landed in between, rebase onto it. LESSONS.md, `public/data_manifest.json` and the daily data files all qualify.
2. **A merge is not a delivery until it is verified on `main`.** Any change worth reporting to Joe is worth one `grep` of a freshly cloned `main` for a distinctive string from it, after the merge returns. "The API returned ok:true" is a claim about one request, not about the state of the branch (5.x, `ok:false` is a claim about one attempt — the same idea pointed the other way).
3. **Restore rather than rewrite.** Both lost entries were re-added under the current numbering with their cross-references corrected, not re-invented from memory.
4. **Renumbering a shared reference file breaks every citation in it.** The reorg left two headers for every section and stranded five HARD RULES (0.8–0.12) under a "TALKING TO JOE" heading, so a session told to "read all of section 0" would have stopped at 0.7 — the precise failure that produced the 2026-08-31 regression. The stray heading is fixed here. **Open item, deliberately not fixed in this pass:** every top-level section header from 1 through 9 still appears twice, and untangling two spliced numbering schemes is its own change with its own verification, not a side-effect of a sweep.

**2026-10-23 recurrence (health sweep) — twice more in two days, and found only by looking for a citation.** The 10-21 sweep's "Fourth pass" paragraph under 4.41 (merged in #1819) was gone from `main` by the next commit to touch LESSONS.md (#1823, Paper cockpit tooltips, four hours later); the 10-22 sweep's two addenda (#1835) were gone by #1836 (Trade Idea tile labels, fifty minutes later). Each later pull request wrote LESSONS.md whole from the copy it had cloned before the sweep merged, so the squash merge carried the older file forward without a conflict. The bug-queue note for #1274 cited "LESSONS 4.41 fourth pass" as shipped; the file did not contain it. All three paragraphs are restored here from git history, not rewritten (rule 3). What changed: a pull-request check, LESSONS-APPEND-GUARD, now fails any PR whose LESSONS.md is missing a `###` heading or a bold dated lead-in (`**… addendum`, `**… pass`, `**… recurrence`) that is present on the base branch — the signature of a stale-base rewrite — unless the PR body carries `LESSONS-REWRITE-OK` for a deliberate restructure. Under 0.18 a red check is fixed before publishing, so the stale copy is caught at the moment it is about to clobber. **Rule, added:** a report that says an entry "shipped" is verified by grepping `main` for the entry's own text (rule 2) — the sweep does this for the previous sweep's LESSONS lines on every run.

**Applies to:** every agent that appends to LESSONS.md, and every whole-file write to a shared, frequently-appended file.

### 5.26 (2026-09-08) — A mark writer is a session-claim maker; "read-only at the broker" does not exempt it from the trading calendar

**What happened:** QT-EOD-DAILY's 21:10 UTC weekday cron fired on Labor Day (Mon 2026-09-07) and `qt.eod.snapshot()` wrote a `qt_nav_daily` row for a session that never happened. Alpaca answers `/v2/account` and `/v2/positions` on a holiday, and `trades/latest` returns whatever printed last — so the row carried an "S&P close" of 770.19 on a day the index never traded (Friday's close was 769.78) and position prices that drifted from Friday's marks. /paper then rendered a full "Mon, Sep 7 session": DAY P&L −$317, "S&P +0.05% Mon, Sep 7 session", "marked Mon, Sep 7, 5:40 PM ET" — every number an artifact of quote drift on a closed market. Nothing objected: the workflow was green, the freshness chip was stamped green from the row itself, and RENDERED-DOM-SMOKE checks labels, not whether a claimed session existed. The job was exempted from 5.6's calendar rule on the theory that it is read-only at the broker — but the rule's real subject is jobs whose OUTPUT asserts a trading session, whichever direction their broker calls point.

**Rule:**

1. **Any job whose output claims a trading session — an order, a fill, OR a dated mark/NAV row — asks the exchange calendar first.** "One row per trading day" is a contract with the calendar; a `1-5` cron field is a weekday filter, never a market calendar (5.6). `qt.eod.snapshot()` now checks `/v2/calendar` for the ET date and quietly skips on a non-session; calendar unreachable → raise, because a red run beats a fabricated session.
2. **A quote fetched on a closed market is not a close.** `trades/latest` on a holiday hands back late/off-exchange prints that differ from the official close — the same trap as 4.32's "live" stamp, one table deeper: there it mislabeled a price, here it minted a whole session around one.
3. **Date the row in the market's timezone.** The row's `d` now comes from the ET clock, not the runner's UTC `date.today()` — a manual dispatch after 00:00 UTC would otherwise file the mark under a day that hasn't traded yet.
4. **Healing is delete-plus-writer, not delete alone (4.31 mirrored):** the fabricated 2026-09-07 row was deleted in the same change that shipped the calendar gate, so the page stops claiming the session AND the writer can never mint another one.

**Applies to:** Lead Developer — every job that writes dated marks, NAV rows, or per-session records; the weekday health sweep.

# 6 · QUANT METHODOLOGY & RESEARCH
### 6.1 (2026-05-13) — Splice continuity: percentile rules are NOT scale-invariant across distribution shifts

**What happened:** Splicing a derived proxy (1962–2002) onto the actual series (2002–2026) inside a trailing 5-year percentile rule produced 100% Risk-Off for 18 straight months — the rolling window straddling the splice experienced a step-function regime change in the data itself, despite nearly identical means in the overlap.

**Rule:** Before splicing two series, compute local distribution stats in adjacent 5-year windows on both sides of the splice. If means or standard deviations differ by more than ~5%, apply the distribution mapping `X_scaled = μ_after + (X_before − μ_before) / σ_before × σ_after`. After splicing, validate continuity: count rule-fires in 6-month windows on either side — smooth is expected, a step (50% → 100%) is a bug. Document the anchor parameters in the methodology for reproducibility.

**Applies to:** All series-splicing feeding any percentile or rolling-window rule.

### 6.2 (2026-05-13) — Don't confuse "available at source" with "in the on-disk file"

**What happened:** The deployed history file had MOVE starting 2006; the real series goes back to 2002 at the vendor. Building the splice against the deployed file left a 3-year hole that corrupted the rolling window for 18 months post-splice.

**Rule:** For any series used in analysis, check three things separately: the on-disk file's first observation, the original source's inception date, and the published methodology's window (the authoritative one). If the first two disagree, pull the missing window from source before building anything on top.

**Applies to:** All indicator analyses depending on a specific window.

### 6.3 (2026-05-13) — Sub-composites double-count; build panels from primitives

**What happened:** A retired composite weighted four indicators equally — but one of them is itself a ~105-input composite that already CONTAINS two of the others; overlap correlations ran 0.90–0.99. The apparent diversification was illusory.

**Rule:** When building any panel, audit whether members are PRIMITIVES (a price, a yield, a spread) or COMPOSITES (weighted averages of other indicators). Prefer primitives; if a composite is included, exclude its sub-components from separate weighting. Run Pearson and Spearman correlation matrices on the panel and flag any pair above 0.85 as a double-counting candidate.

**Applies to:** All composite/panel design.

### 6.4 (2026-05-13) — Test indicator subsets empirically, never by assumption

**What happened:** A 5-indicator panel shipped on its published methodology without testing predictive value. The eventual analysis showed the yield curve had no near-term predictive power for drawdowns at any horizon up to 12 months, one input was weak everywhere, and a single strong indicator alone beat the full panel's risk-adjusted return — the panel was diluted by its weakest members.

**Rule:** Before adopting any panel for production, run discrimination analysis (AUC) at multiple forward horizons (1w / 1m / 3m / 6m / 12m) for each indicator individually and for every subset, against forward drawdown probabilities (10/15/20%). Flag anything below 0.55 AUC at the relevant horizon. More indicators is not better — dilution is real.

**Applies to:** Senior Quant — any indicator-driven regime engine. Backtesting is non-negotiable.

### 6.5 (2026-05-13) — Inflationary vs deflationary stress require different defensive sleeves

**What happened:** The original defensive sleeve (50% cash + 25% long Treasuries + 25% gold) implicitly assumed deflationary crashes. 2022 broke it: rising yields drove equities AND long Treasuries down ~20% together — the Risk-Off signal fired correctly and the sleeve compounded the loss.

**Rule:** When the regime is Risk-Off, check yield direction (trailing 3-month change in the 10-year yield, percentile-ranked vs trailing 5 years) to type the stress: inflationary (yields rising fast, ≥70th percentile) → cash + gold + short-duration Treasuries, avoid duration; deflationary (≤30th percentile) → cash + gold + long Treasuries; neutral → balanced. This two-axis architecture (stress level, stress type) is the structural fix for the discount-rate-shock blind spot in trend/risk-parity defaults.

**Applies to:** All defensive-overlay design, especially anything defaulting to long Treasuries as the equity hedge.

### 6.6 (2026-05-11) — Negative position values have multiple meanings; dispatch on kind, not sign

**What happened:** The allocation rollup classified every negative-value position as margin debt; a sold short call (an open option obligation) got labeled borrowed cash. Joe has no margin debt.

**Rule:** Where the data model permits negative values for structurally different reasons (margin borrowing, short equity, short options, accrued obligations, manual adjustments), bucketing dispatches on the KIND of row — asset class + direction — before any default liability bucket. When touching any negative-value branch, audit every other negative-value path in the same file for the same conflation.

**Applies to:** All allocation/rollup/aggregation logic.

---

# 6 · CODE & RELEASE DISCIPLINE

### 6.7 (2026-06-02, binding design) — The paper-trading engine is SIGNAL-ONLY with end-of-day-only pricing

**What happened:** The original rebalancer pushed every holding back to a fixed dollar weight, so pure price drift generated trades, and it priced positions off the broker's live mark, which disagreed with the end-of-day feed the rest of the site uses. Joe: trades fire on SIGNALS ONLY, and every price comes from our existing end-of-day feeds.

**Rule:** The engine trades ONLY on signal entry (new name), signal exit (name dropped → sell whole position), and signal-driven resize (tier/weight change past the band). A held name is anchored to its COST BASIS, which changes only when we trade — price movement never triggers a trade. All pricing (targets, share sizing) comes from the end-of-day price table; the broker supplies ONLY held quantity and executed fill prices. Orders are market/day — never market-on-open, which rejects fractional shares (the book is dollar-sized, so every position is fractional). Tolerance band: max($500, 3% of the position's own target). Do not reintroduce market-value diffing or broker prices.

**Applies to:** Senior Quant + Lead Developer — any change to the paper engine, pricing, or order types.

---

### 6.8 (2026-07-29) — A regime gate with no entry confirmation sells the bottom; and any signal is judged by the history the user can SEE

**What happened:** Joe spot-checked the visible regime strip on the Macro engine card and found the engine went Risk Off on 4 April 2025 — the exact bottom of a 10% S&P drawdown — and back to Risk On on 18 April, after the rebound. His verdict: "the only history on this indicator visible to users proves to them that the indicator is garbage." Both halves of that were right. The gate fired off a single Friday above the 75th-percentile line, and the card showed only the trailing two years, which contained that whipsaw and none of the 2008 / 2020 / 2022 episodes the engine was built for.

**What the review found:** across 1986–2026 the unfiltered gate produced 69 de-risk episodes, 48 of them four weeks or shorter, and only 26 of 69 beat simply staying invested. Requiring the percentile to hold at or above the line for two consecutive Fridays before a de-risk STARTS (exit unchanged) cut that to 45 episodes and improved return, Sharpe and maximum drawdown together — 12.01%/yr, 0.606, −33.3% against 11.60%, 0.584, −34.9%. Two weeks beat one, three and four; it held in both halves of the sample and at every threshold pair tested.

**Rule:** (a) Any threshold-crossing regime signal that trades on a single observation is presumed to whipsaw until an entry-confirmation variant has been tested against it — test confirmation length as an interior optimum (k−1, k, k+1) and in both sample halves before adopting. Asymmetry is the point: confirm on the way in, exit immediately. (b) A signal's on-page history window is part of the signal's credibility. Never show a window so short that it contains the misses and none of the saves — if the full record is defensible, show the full record, and give the user a way to see it against what the market actually did.

**Also:** when re-deriving a locked backtest artifact, first reproduce the locked numbers exactly with the OLD rule as a control. Reverse-engineering the artifact's own conventions (years = weeks/52, Sharpe = (CAGR − 3.25%)/vol, state applied to the FOLLOWING week's return) caught a one-week lag error that would otherwise have silently shifted every published figure. `scripts/apply_gate_to_backtest.py` runs that control.

**Applies to:** the macro engine, the paper sleeves, the scanners, and any future rules-based signal with a threshold.

### 6.9 (2026-08-14) — A famous ratio is not an insight; and an idea without an unconditional baseline is an opinion with a hit rate attached

**What happened:** Joe on the first two published Trade Ideas — *"Making a call 10 years out is not helpful. I want more trades ideas... next several quarters. This bond idea is not profound at all. You could look at Buffet Indicator or CAPE alone and say 'stocks are expensive over long term historical context.' What about positioning, technical analysis across assets. You keep coming back to such basic crap anyone can see - not something someone with decades of trading and risk managing experience can see."*

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:**

1. **A trade idea is a next-several-quarters proposition. Eighteen months is the cap.** A multi-year valuation view is an asset-allocation opinion and belongs somewhere else.
2. **A famous ratio may support a note and may never drive it.** CAPE, the Buffett indicator, market cap to GDP, the equity risk premium, price to book — rejected in the title, the call and the edge summary; welcome as context in the thesis.
3. **The driver must be a measured edge**, declared as one of: positioning, cross-asset divergence, technicals, volatility structure, flows, relative value, calendar mechanics, credit, market structure.
4. **`edge.backtest` requires an UNCONDITIONAL BASELINE, and that field is the whole rule.** A 77% hit rate is meaningless until the unconditional rate is on the page beside it at 52%. Every backtest of a conditional signal must state what doing nothing produced over the same horizon, in the same sample.
5. **Run the backtest BEFORE writing prose, and be willing to lose the idea.** This earned its keep immediately. The intended note was an equity-index squeeze — Nasdaq speculative positioning at the 1st percentile of three years, Russell at the 2nd, commercials at the 100th on both. A genuinely non-obvious, exciting setup. Its own base rates killed it: forward Nasdaq returns after those extremes were −0.60% / +2.35% / +3.73% at one, three and six months against unconditional readings of +2.30% / +6.15% / +11.53%. Buying the extreme was worse than buying at random at every horizon. **Positioning at an extreme is not a signal by itself; it is a signal in the markets where the base rate says it is one** — and that turned out to be the currencies, not the equity indices.
6. **Report the number of INDEPENDENT episodes, not the number of weeks.** Twenty-two weekly observations of dollar positioning at the 85th percentile collapse to four episodes, of which three had completed. "n=22" would have been true and misleading; "three completed episodes, all three down 4–6%" is the honest claim, and it is small enough to change the sizing.
7. **`variant` is required: what does consensus believe, and where does this differ?** If the honest answer is "nothing", there is no note. This is the field that would have blocked the CAPE piece on its own.

**Applies to:** every Trade Idea, and any surface that publishes a view rather than a fact.

### 6.10 (2026-08-14) — Better data does not create an edge; the fast-money-vs-real-money split answered the question honestly, and the answer was no

**What happened:** Joe: *"I really think positioning is a huge market tell... Weekly COT positioning on S&P Futures, NASDAQ, etc. Coupled with Goldman Sachs Prime Brokerage positioning data."* Goldman's Prime Services positioning work is distributed to their prime brokerage clients under contract — no API, not licensable, and nothing should be dressed up as a substitute for it. The public instrument that answers the same question is the CFTC's **Traders in Financial Futures** report, and it turned out to be a genuine upgrade on what the site already had: the legacy Commitments of Traders "non-commercial" bucket mixes hedge funds in with pensions, insurers and index managers, so a large real-money long and a large fast-money short cancel into a number that looks like nothing.

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:**

1. **Build the better instrument anyway, then let it answer.** The feed shipped because it is materially more truthful about who owns what — and its first honest output was "this does not predict what you hoped". Both halves are the job. A data source is not validated by producing a tradeable signal.
2. **A null result on a signal everyone quotes is worth more than a marginal idea.** "Hedge funds are at a record short, therefore squeeze" is published constantly. It is not supported. That finding stops real risk being spent, and it is now written into the playbook as a do-not-republish table with the numbers attached, so no future session rediscovers it and ships it.
3. **If a result appears only in a short window, the window IS the finding.** The standoff looked excellent over five years — +3.47% at one month with 89% positive against +1.84% / 63% unconditional — and evaporated over sixteen. The five-year sample happened to cover a period of near-continuous equity strength. Always run the longest sample the data allows, and if the short and long samples disagree, believe the long one.
4. **Test each market separately; "positioning works" is not a fact about markets.** The same discipline that found nothing in equity indices found a real effect in the currencies. Generalising either way would have been wrong.
5. **Never substitute for a proprietary source without saying so.** The manifest entry states plainly that Goldman's work is not and will not be a source here, and what TFF is instead. A silent proxy invites a future reader to believe the site carries something it does not.

**Applies to:** every new data source, and every signal that arrives with a reputation attached.

### 6.11 (2026-08-14) — "Positioning works" is a fact about particular markets, not about markets; and the honest output of a sweep is often "no trade today"

**What happened:** Joe: *"Neither - I want more equity focused analysis. You keep doing rates. What about commodities? And please dont force it. We need to be real x-asset analysts."*

So the same test was run identically across every asset class the site carries — rank the fast-money net position as a share of open interest against its full history, take the extremes, compare forward returns to the unconditional return in the same sample. The result is a map, and the map is the deliverable:

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:**

1. **Never carry a signal's verdict across an asset class.** The same test that is dead in equity index futures produces a three-to-four-times base-rate effect in grains. The plausible mechanism — commodity hedgers have real physical exposure and therefore real information, while index futures are mostly financial — is a *reason*, not evidence. Re-run it in each market.
2. **Direction is not symmetric and not universal.** An extreme managed-money long is a reliable fade in wheat, corn, soybeans and silver, and the OPPOSITE in gold, where extreme longs have been followed by more upside at every horizon. A house rule of "extreme means fade" would be systematically wrong in one of the most-traded commodities on the site.
3. **Count episodes, not weeks, and set a floor.** Copper and WTI both look tradeable and are not: their samples begin in 2022 and 2019 and contain three independent episodes each. Below roughly ten episodes there is nothing to lean on, however good the median looks.
4. **"No trade today" is a complete answer and must be given.** On the 2026-08-04 report nothing sat at an extreme in a market where the signal is both live and well-populated — gold 82nd percentile, copper 96th (too thin), wheat 58th, corn 51st, soybeans 48th, silver 30th. The temptation is to reach for the nearest reading and dress it up. Joe pre-empted it — *"please dont force it"* — and the map is worth more than a forced note anyway, because it makes every future note faster and better founded.
5. **When a whole level of analysis comes back dead, say where the edge actually is instead.** Index-level equity signals are empty here, twice over. The equity work that HAS been validated in this system is at the single-name level — insider conviction, Power Trend, RSI divergences, short interest — and that is where an equity note should start, rather than from an index chart.

**Applies to:** every signal, every asset class, and every sweep that comes back empty.

### 6.12 (2026-08-17) — When a whole level of analysis is dead, change the instrument you measure with, not the asset you measure; and a percentile is only as honest as the series under it

**What happened:** Joe asked for equity-focused, genuinely cross-asset work. Index positioning was already dead (4.34) and breadth came back dead too (+3.83% against a +3.92% baseline). Rather than descend to single names, the move that worked was to keep the asset — the S&P — and change the *instrument*: read the equity market off the **shape of its own volatility curve** instead of off its price or its futures positioning.

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:**

1. **A dead level of analysis is not a dead asset.** Positioning and breadth both failed on the S&P. The same asset, read through its options surface, produced a stable, symmetric, sub-period-robust signal. Before abandoning a market, exhaust the *instruments* that observe it — price, futures positioning, breadth, credit, the volatility surface, the term structure of that surface. They are not the same measurement and they do not fail together.
2. **Report the shape of the effect, not just its sign.** The reflex reading of steep contango is *complacency → danger*, and that is wrong here in a way that matters: P(≥10% drawdown in six months) is 22% conditional against 19% unconditional, and at three months the conditional number is the LOWER one. Return compresses; risk does not rise. "You are paid less for the same risk" is a portfolio-construction finding with a rotation as its answer, whereas "danger" would have produced a hedging note and a wrong one. **Always test the second moment, not only the mean — the difference between the two is the difference between the right trade and the opposite one.**
3. **Symmetry is the cheapest overfitting check there is.** A threshold that only works at one tail is a candidate for a fluke; one that reverses cleanly at the other tail is much harder to have fitted by accident. Run both tails before believing either.
4. **A percentile inherits every artifact of the series beneath it.** `hy_ig_etf` printed at the 0.1st percentile of five years, which reads instantly as maximum credit stress. It is the **LQD ÷ HYG price ratio** — so a low reading means high yield is *out*performing (risk-ON, the opposite), and a price ratio of two funds with different distribution yields drifts mechanically whatever spreads do. The spread series said HY OAS was at 271bp, the 10th percentile of tightness. **Read `indicatorRegistry.js` for what a ratio actually divides by before writing a sentence about its direction, and prefer a spread series to an ETF price ratio every time one exists.**
5. **Verify a vendor feed's continuity, not just its last value.** Yahoo's `^VIX3M` returned 5,033 daily bars ending at a correct-looking live quote — with a month-long hole from 2026-07-17 that only surfaced because a date-intersection across series silently truncated a backtest to 2026-07-17 and produced a completely different "today" reading (0.9138, 64.7th percentile) than the truth (0.7719, 0.6th). FRED's VXVCLS had every session. Both are the identical CBOE index — 4,683 overlapping days, mean absolute difference 0.0005 — so FRED is now the spine and Yahoo only splices the pre-2008 head. **A feed that ends on the right date can still be missing the middle. When an aligned backtest ends earlier than its shortest input, that is a data defect, not a rounding detail.**
6. **Correcting a published figure has to be one command or it will not happen.** Re-running `--prepare-file` on an already-published note failed the instrument-novelty gate against its own earlier copy, because ids were assigned in `normalise()` — which runs *after* `validate()`. Split out as `derive_id()` and used by the gate. Any pipeline that makes fixing a wrong number harder than publishing it will accumulate wrong numbers.

**Applies to:** every indicator added, every percentile printed, and every backtest that aligns more than one series.

### 6.13 (2026-08-17) — A track record has to be designed before the first call is scored, not after; and a page that needs another page's stylesheet will look wrong in a way no assertion catches

**What happened:** Joe: *"Can we somehow track our trade ideas and how they performed? I'd like to start collecting historical data on our calls."*

The hard part was not arithmetic. It was that a note says *"US bank equities — the KBW-style bank complex, held outright"*, which is a good sentence and a useless instruction to a scorer. So `scorecard` became a required contract field: legs, side, measure, horizon, and the invalidation level as a NUMBER — written at publication, when it can still be written honestly.

**Rule:**

1. **Design the scoring before the first result exists.** Every rule that makes a record trustworthy is one nobody wants to adopt after seeing an outcome: entry at the first close on or after publication (not the level quoted in the prose); the stop honoured, so a call that craters through it and later rallies is marked at the stop; the horizon closing the call, so a post-horizon spike is not counted; every note scored, including the ones that cannot be, listed with the reason. Each of these costs nothing today and is unarguable later. Adopted after a bad call, every one of them looks like special pleading.
2. **"Nothing happened yet" is not "something is broken."** The first run reported all three live notes as `unscoreable` — they had simply been published before the next close printed. Conflating the two made a healthy pipeline look broken on the day it shipped, and worse, it would have trained us to ignore the word. `pending_entry` and `unscoreable` are now different states with different reasons.
3. **Withhold the statistic until the sample can carry it — and note that this is what lets the page be public.** Below ten closed calls the marker refuses to compute a hit rate and prints why. At n=3 a single outcome moves the headline by more than thirty points, so the number would mislead more than it informs — and the note contract already bans claiming a record we do not have. The individual calls are all listed regardless; it is the aggregate that is withheld. The page was gated for exactly one commit on the theory that a three-call record should not be visible, and Joe then made it public the same day. He was right, and the reason is worth keeping: **the honesty belongs in the marker, not in the door.** If the rules are sound — stop honoured, losers listed, aggregate withheld until it means something — the page can be public from call one, and gating it would only have hidden work that was already trustworthy. If the rules were not sound, a login would not have fixed them.
4. **Test the logic that has not fired yet.** Every live note was awaiting entry, so running the scorer against real data proved nothing about the stop, the horizon or the excursions. `scripts/test_score_trade_ideas.py` covers all of it on synthetic history — 21 cases, including the one that matters most: price craters through the stop and then rallies to +30%, and the call is marked at −20%. A scorer first exercised months later, by the first call that goes wrong, is a scorer nobody should trust.
5. **A page that needs another page's stylesheet must say so in code, not in a comment.** `cream-system.css` declares the palette on `.home-v12`, not `:root`. The scorecard imported it but did not carry the class, so every token fell back and the "no hit rate" callout rendered with a blue accent that appears nowhere on the site — inherited from an unrelated page's scope. The build passed, no assertion failed, and only looking at the render caught it. Scope tokens in the page's own stylesheet, put the required class on the root element, and **assert the computed colour** in the render check rather than trusting that it looks fine.
6. **When a gate moves, the copy describing the gate moves in the same commit.** The sign-in screen still read *"Only the Portfolio & Insights tab requires sign-in"* — stale twice over. It now names what is actually gated, with a comment pointing at `RequireAuth` so the next change catches it. *Dated 2026-12-14 — a third time:* the Watchlist went behind sign-in on 2026-11-11 and the sentence read "Only the Bugs board requires sign-in" for a month, until the weekly check read it. The comment did not catch it; the reader did. Same weekly check: SPY's own page printed a blank S&P column (the yardstick has nothing to be compared with — the columns are now left out), and the Trade Idea / Macro Scorecard retirement of 2026-12-08 had never been written to `killed_elements.json`, so the check reported the missing page as a fault.

7. **A record has to resurface the CALL, not just the outcome.** Joe, looking at the finished page: *"I can't see what your call was on 8/14 — 'The most one-sided trade in the market is not on any chart'? What was our call?"* The row had a title, a status and a mark, and every one of those is about the note without being the note. A title is a hook; a mark is an outcome; neither tells you what was claimed. The fix was not to write a scorecard-flavoured summary — a paraphrase authored for the grading page is a second version of the note that can drift from the published one, which is precisely how a record stops being a record. The Home tile's note reader moved to `components/TradeIdeaNote.jsx` and BOTH surfaces import it, so the call, the trade, the measured edge and the charts read identically whether you arrive from the tile or from the ledger. **Whenever you build a page that grades earlier work, the first thing on it must be that work, in its own words.**

**Applies to:** the scorecard, and any future surface that reports our own results back to us.

### 6.14 (2026-08-18) — A conservative rule can be wrong in the same way a sloppy one is; if the record disagrees with what the note showed the reader, the record is wrong

**What happened:** Joe, the morning after the scorecard went live: *"How are we showing no performance for our calls? It's 8/18, we've made calls 8/14, 8/16, and 8/17 - all made before Monday's market open and we have no performance tracked. This doesn't make sense."*

It didn't. The entry rule was "the first close ON OR AFTER the publication date", written to stop a later session from picking a flattering fill. But every note so far published while its market was shut or mid-session — the FX note at 2:17 PM ET Friday, the rates note at 7:28 PM ET Sunday, the equity note at 11:01 AM ET Monday. Under that rule each entered at the NEXT close, which silently discarded the first full session of the call. Three live calls, four days in, all reading exactly 0.00%.

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:**

1. **"Conservative" is not the same as "correct", and it is not a defence.** The old rule was chosen because it could not flatter a result. It could not — it could only understate one, systematically, for every note published outside market hours, which is most of them. A bias that always runs one way is still a bias. Ask what a rule does to the TYPICAL case, not only to the adversarial one.
2. **Cross-check a computed record against what the note told the reader.** The notes quoted their own levels in prose. Had I compared the scorer's entry to the printed spot on day one, the gap would have been obvious immediately — instead the check that caught it was Joe reading the page. **Any figure a system computes about a document should be reconciled against that document at least once.**
3. **Keep the anti-cherry-pick property while fixing the timing.** Entry is still never read from the prose. It is looked up by walking BACKWARDS from an immutable `published_at` stamp, so it is computable but not choosable, and a note cannot be entered at a price that did not exist when it was written. A close is treated as available from 21:00 UTC (5 PM ET, after the 17:05 futures/FX settle), so a note published at 4:30 PM ET takes the previous close rather than claiming a settle minutes old.
4. **When a metric reads as a flat zero across every row, suspect the metric.** Three independent calls in three different asset classes returning exactly 0.00% is not a market observation, it is a signature. Treat an implausibly clean result as a defect until proven otherwise.

**Applies to:** the scorecard, and every backtest or attribution that has to decide when a position started.

### 6.15 (2026-08-18) — A relative-value call scored on a pre-computed ratio is not a scored call; and a number without a size is not a result

**What happened:** Joe read the Scorecard: *"Buy KBW vs. NASDAQ 100 recommendation is showing −0.33%, but then Buy 10y TIPs vs. 10y UST is showing +0.01pp, then we have EUR vs. USD +0.34%."* Four defects, all in one column of three numbers.

1. **We graded a trade we did not recommend.** The bank note says buy the KBW complex, *funded by trimming the Nasdaq-100-weighted leadership*. Its scorecard scored one leg on `bkx_spx` — banks divided by the **S&P 500**. Same species as the KLIC bug a few hours earlier: the label and the number described different things, and nothing in the contract compared the two.
2. **The unit was not one unit.** The equity call was a % change in a ratio, the rates call a **pp** change in a breakeven — a spread that had widened one basis point — and the FX call a % change in spot. `+0.01pp` and `−0.33%` were printed in the same column, adjacent, as if a reader could compare them.
3. **No sizing existed.** Every leg was `weight: 1.0`. A 1bp breakeven move and a 33bp equity-ratio move were the same size of bet on the page. Measured properly the two spreads run at 2.3% and 23.0% annualised volatility — a factor of ten.
4. **No benchmark existed.** `benchmark: null` on all three, on an engine that had supported the field since the day it was written. Nothing populated it, so nothing surfaced it, so nobody noticed.

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:**

1. **Score the trade you recommended, not a proxy for it.** If the note names a sell, a short or a funding leg, the scorecard carries a short leg for it. The contract now refuses the note otherwise. The one legitimate exception — the funding side already inside the instrument, as the dollar is inside EUR/USD — must be *claimed in a field*, never inferred from prose. A rule you can satisfy by wording is not a rule.
2. **A raw level change is not a return.** It cannot be netted, sized or benchmarked. `level_change` is retired as a leg measure and now fails loudly with the fix in the message, rather than quietly printing pp beside per cent.
3. **Never publish two numbers in one column that are not the same kind of number.** The unit is the smallest part of that; the size is the larger part. Two returns in the same unit at wildly different volatilities are still not comparable.
4. **Any number that defines history is computed once and frozen.** Position size is derived from data available at entry and stored. If it were recomputed each run, every past mark would move whenever the vol window rolled, and a record that changes retroactively is not a record.
5. **One definition of "the series we carry".** The contract rejected a leg the marker scored perfectly well, because the marker derived a series the contract had never heard of. The derivation is now defined once in the marker and imported by the contract, and the loader applies it — so no caller can forget it. A second copy of a catalogue is a second source of truth.
6. **A supported field that nothing populates is not a feature.** The benchmark slot existed for a day and stayed null on every row. If a field is optional and nobody fills it, either default it or delete it — an unfilled field looks identical to an absent one, and it hides the same gap for longer.

**Applies to:** Senior Quant (owns the return, duration and sizing conventions) + Lead Developer — every published call, every scorecard, every performance surface.

---

### 6.16 (2026-08-28) — The morning research sweep is a GATE on the publish decision, not background reading; a run that only sweeps its own feeds decides blind

**What happened:** the daily Trade Idea run swept all 73 indicators and 25 positioning markets, correctly concluded nothing cleared the bar, recorded the skip — and never ran the external morning research sweep the playbook already mandated. Joe caught it with one question ("You are only looking at indicators and positioning signals?"). Run late, the sweep changed the entire complexion of the morning: Fed Chair Warsh's first Jackson Hole keynote was THAT DAY at 10:00 ET, the annual payrolls benchmark revision — expected positive for the first time in three years, and direct event risk to the live long-Treasury call — landed in the same hour, and the site's own release calendar carried neither. The skip verdict happened to survive, but by luck: the run had decided "nothing worth publishing today" without knowing what today was. A prose sentence in step 0 ("runs every day whether or not anything publishes") was a hope, not a gate — the same failure shape as 4.31 rule 2: an instruction in a prompt is a request; only a checked step is a guarantee.

**Rule:**

1. **The external sweep completes BEFORE the publish/skip decision, every run, no exceptions.** Overnight international sessions, major wires, policymaker calendars and statements, and today's scheduled releases — dated pages only. A publish/skip decision reached without it is invalid even when it happens to be right, because the thing being decided is "is this the best idea of the week", and the week includes today's events.
2. **The skip reason must prove the sweep ran.** `pipeline_health.last_skip_reason` names the day's dominant scheduled event (or states plainly that there is none), so a skip that skipped the sweep is distinguishable in the record from a diligent one. A reason built only from indicator percentiles is the tell.
3. **An event the external sweep finds that the site's own calendar missed is a data ticket filed the same run** (4.30: anything dated that renders is a feed). Today's gap: the annual payrolls benchmark revision — a market mover for a live call, absent from the release calendar feed.
   *2026-09-10:* second ticket of this class (#1254): the calendar was US-only, so the ECB decision that day — direct event risk to the live EUR/USD call — was absent. Fixed same day (PR #1658): the calendar now carries ECB / BoE / BoJ decision dates from each bank's own published schedule, tier 1, same authority pattern as the FOMC block. The rule worked: the sweep filed it, the sweep fixed it.

**Applies to:** the Trade Idea scheduled run, and every recurring publishing run that can conclude "nothing today."

### 6.17 (2026-08-30) — "X is at an extreme" is a reading, not analysis; every signal owes its WHY, its transmission path, and its consequence for the live book

**What happened:** Joe, on the morning skip summary: "Your analysis sucks. You just look at fucking signals on MacroTilt and tell me 'grains at extremes' — a toddler could do this. You are incapable of doing any analysis into why, incapable of looking at real cross asset correlations, incapable of really understanding markets." He is right about what was delivered: percentile readings recited as if they were findings. Run the same morning with actual analysis, the grain extreme became: cause (Black Sea war premium — Russian export cuts, suspended port service — plus a US corn yield shortfall), a measured transmission (top-decile 3-month grain rallies, 19 episodes since 2006, were followed by 10y breakevens +8bp vs +2bp unconditional at 3m, 74% hit rate vs 53%, and a dollar −2.6% vs +0.1% at 6m, while nominal 10y yields stayed flat), and consequence for the live book (strengthens the breakevens and EUR/USD calls, does not threaten the duration call). That is what a note reader is paying for.

**Rule:** No signal may be reported — in a note, a skip reason, or a summary to Joe — as a bare percentile or extreme. Each one carries: (1) WHY, from dated external sources, the thing is where it is; (2) the measured cross-asset transmission — run the conditional-vs-unconditional test against the assets it should move, from indicator history, that run; (3) what it means for each live call in the book. A signal whose why and transmission were not established is background, not content.

**Applies to:** All agents — Trade Idea runs, skip reasons, briefs, and every market statement addressed to Joe or a reader.

### 6.18 (2026-09-09) — The scorecard grades the vehicle the reader is told to trade; and a correction must never move the entry

**What happened:** The retail-expression change rewrote the wheat note's `the_trade` to WEAT while the scorecard still marked front-month wheat — grading a different instrument than the note recommends (6.14/6.15's exact failure, re-made). The republish also re-stamped `published_at`, the scorer's entry anchor, silently moving the short's entry from the Sep 4 close to the Sep 8 close. And the first real `ticker:` leg exposed two dormant gaps in the 8/31 ticker support: the scorecard workflow had no Supabase env (the fetch would fail and `--check` would red the run at 21:15 UTC), and the self-test never attached ticker series at all, so it failed on any published ticker leg regardless of credentials. Joe caught the misalignment on the live site.

**Rule:** (a) Scorecard legs name the instrument `the_trade` names; when the vehicle changes, the leg changes in the same edit, with a `scorecard.note` stating what changed and why — entry stays at the last close before the ORIGINAL publication. (b) A correction re-publish keeps the earliest `published_at` ever recorded for its id (`build_trade_idea.py` now takes the min; an entry can never move later). (c) When a contract gains a new leg TYPE, exercise the whole marking chain before its first real use: scorer env in the workflow, self-test attach path, and one local end-to-end score against real rows. (d) The blast radius of a note edit is every consumer of the edited field — the scorer, its workflow, its tests, and the site pages — checked before shipping, not after Joe loads the page.

**Applies to:** Lead Developer + Senior Quant — every note correction and every scorecard-affecting change.

**Same-day repeat (2026-09-09, hours later):** rule (d) was violated the same morning it was written — the fix verified `trade_ideas.json` but not `public/trade_idea_scores.json`, the file the Scorecard PAGE actually renders, so Joe loaded the page and still saw "Short CBOT wheat (front month)" until 21:15 UTC would have refreshed it. The consumer list for a scorecard field is at minimum: the scores file, the Scorecard page, the scorer, its workflow, its tests. Enumerate them by grepping for the FILE names, not by memory — and when a fix lands mid-day, regenerate any derived file a reader sees now rather than waiting for its schedule.

**2026-10-29 addendum (bug #1277, Joe: sold his puts at about a 50% loss while the row read +0.2%) — "not machine-checkable" is a claim, and it was false.** The Oct 22 note told the reader to buy SPY at-the-money puts expiring Nov 13 and its scorecard marked the S&P 500 index, short, with a note saying the put premium "is not machine-checkable; the index stop is". So the Scorecard graded a trade nobody was told to make: the index was down 0.2% on Oct 28 while a put bought at the Oct 21 close was down 11% (and 30–40% for anyone who bought at the Oct 22 open, after the note went out, because the Oct 23 spike in implied vol had already been paid for). Rule (a) was violated at publication, not by a later edit — the vehicle and the leg disagreed from the first day, and the contract let it through because an option named in prose had no field the contract could see. Fixed: (1) `score_trade_ideas.score_option` — a third leg type beside the price leg and the event spread; the option is valued every session with Black-Scholes from the underlying's close, the named implied-volatility series (VIX for SPY) and the named rate series (2-year yield), intrinsic at expiry; the premium is the note's stated price or the same model at the entry close, and the row says which (`premium_basis`); return on the premium; the underlying's exit level still closes it. (2) `build_trade_idea._validate_option_vehicle` — from 2026-10-29 a note whose trade names a put, call or option states `the_trade.option{underlying, structure, strike, expiry, premium?}` or claims shares as the vehicle in `the_trade.shares_primary`; the scorecard leg is DERIVED (ticker of the underlying, short for a put), `expected_return.pct` / `loss_at_stop_pct` are on the premium, and `expected_return.underlying_pct` carries the underlying move for the book test (a +109% premium return over three weeks is a 1,900%-a-year pace that would otherwise swamp every later note's book test). (3) The Oct 22 note re-stated on the put through `--prepare-file` (entry Oct 21 unchanged, `corrected_at` stamped), `trade_idea_scores.json` regenerated the same run; the page, Methodology, the weekly review and the playbook all carry the option. Honest numbers on the put: expected +109% if the index falls the median 3.2% by Nov 11, −26% to −88% at the stop depending on the day it prints (−57% mid-hold) — a trade that would NOT have cleared the two-to-one rule on its real vehicle; it is published as a dated, grandfathered warning, not hidden. **Rule (e): a field that says a number cannot be computed is a claim to be tested like any other — if the inputs are series we carry, it can be, and the contract must be able to SEE the vehicle (a field, never prose) before it can grade it.**

**2026-11-02 addendum (weekly thesis review, the Monday after #1277) — a correction that changes the vehicle also changes the units the review grades in.** The Oct 26 review froze the Oct 22 call's called-for return at +3.2%, on the index, because that is what the row marked that day. The Oct 29 correction moved the row onto the put, with the note's expected return restated at +109% on the premium. The review's validator then had two rules that could not both pass: the figure must equal the note's stated expected return, and it can never change after the first review. Settled: the frozen figure follows the NOTE, and only the note — when a note carries a dated correction later than the day the figure was frozen, and the submitted figure is exactly the note's restated expected return, the validator accepts it once and writes the prior figure, the day it was frozen and the correction date beside it (`called_for_restated`). Any other change is still refused. **Rule (f): when a correction changes a row's vehicle, every record graded in the old units (the weekly review's called-for figure, any "still needed" line) is re-based to the new units in the same correction, with the old figure kept on the record — never left to collide with the validator on the next Monday.** Applies to: Lead Developer + Senior Quant, every note correction.

### 6.19 (2026-09-10) — A release's "market impact" is an event study, and an event study has to attribute a session before it grades it

**What happened:** Joe asked for a Macro Ops-style market-impact mark on the release calendar. The first pass — mean absolute release-day move in the S&P, the 10-year and the dollar against an ordinary session — graded **Construction spending HIGH (1.6×)**. It lands at 10:00 on the first business day, the same session as ISM Manufacturing; the grade was ISM's. With attribution fixed, **Wholesale inventories graded HIGH** on 14 sessions (S&P 1.8×) — a report that does not move stocks, on sessions that happened to move.

**Rule:**

1. **Attribute the session first.** A release is measured only on sessions where nothing of a strictly higher tier landed. With fewer than 8 such sessions it is not graded; it is reported as *sharing its days with X*, which is what the data can actually say.
2. **A ratio needs a z.** A market counts toward the grade only when its release-day excess clears a one-sided z of 1.5 against the window's ordinary session; the ratio is still published, marked *not distinguishable*.
3. **A HIGH needs a sample.** Fewer than 20 clean sessions caps the grade at medium (ECI: 1.41× on 12 sessions, z 1.56).
4. **Publish the numbers with the mark.** Every grade on the site carries n, the per-market ratios and the window in its tooltip and panel — a mark that asks to be trusted is opinion with a glyph.
5. **Direction is a definition, never a forecast.** The transmission sentence is the textbook one for the release's category (hot inflation → yields and dollar up, stocks down; higher claims the reverse; the FOMC's direction is the outcome's). No nowcast of which way the print will go.

**Applies to:** Senior Quant (method), Lead Developer (the builder), UX Designer (the mark never renders without its numbers reachable).

### 6.19 (2026-09-10) — A rule lifted from another book is untested on this one; the backtest lives in the repo or it did not happen; VIX gates lose, MOVE gates win

**What happened:** The Paper book's crash brake (VIX + high-yield composite, sell half above 0.80, restore below 0.65) shipped on 2026-08-31 lifted verbatim from the cross-asset engine's overlay, which had been tested on 14 ETFs. It was never run on the Quality Trend book. Joe asked what the trigger was and whether MOVE had not tested better; the Methodology page could not answer and I offered him "keep / pause / raise — your call". Joe: *"run the fucking test. Why are you pausing!!!! FIND THE BEST SOLUTION AND IMPLEMENT IT."* The published Quality Trend backtest could not help: its code was never committed and its daily series was saved nowhere. Rebuilt from the production scorer's rules (reconciles to the published figures on a monthly series; the published −19% drawdown was month-end, the daily worst was −33%), the shipped brake COST 3.5 pts/yr (Sharpe 0.72 vs 0.75 no-brake) and fired ~twice a year. Every VIX-based variant of ~400 lost to no brake; every MOVE-based variant beat it. Also found: the monthly rebalance ignored the brake's state and would have bought the book straight back to full size mid-panic.

**Rule:**

1. **No rule trades a book it was not tested on.** Lifting an overlay across books is a hypothesis, not evidence. Test on the destination book, both halves, at a one-day data lag, before it ships — 3.4's hand-computed paper check is necessary, not sufficient.
2. **The backtest code and its daily series are committed with the strategy**, in `paper_portfolio/qt/research/<study>/`, or the number on the Methodology page is unverifiable. The Quality Trend rebuild is `qt/research/brake_study_2026-09-10/qt_backtest.py`; re-use it.
3. **Declare the selection criterion before running the grid** and report the whole grid, not the winning cell. Ship the cell inside the robust region; say how many episodes carry the result.
4. **Quote drawdowns on daily marks.** Month-end drawdowns understate a crash by a factor of ~2.
5. **When a question can be settled by a backtest, run it in that turn and ship the answer.** Never hand Joe an empirical choice as a product call (see 0.1 / feedback 09-10).
6. Every job that sizes the book reads the brake's state (`rebalance.py: brake_is_on()`); a brake that only acts on a state flip is undone by the next job that does not know it exists.

**Result (live 2026-09-10):** MOVE Index percentile vs trailing 5y; > 0.95 two days running → all to cash; < 0.80 → all back in. 20-name book, 5bp, Feb 2017–Sep 2026: CAGR 23.7% vs 19.8%, Sharpe 1.00 vs 0.75, worst year 0.0% vs −6.5%, both halves, one-day lag, 40-name variant. Three episodes; thin sample, stated on the page.

**Applies to:** Senior Quant (no untested rule ships; criterion first), Lead Developer (research directory is part of the change; sizing jobs read the brake), UX Designer (the brake's reading and state are on the Paper page, not only in a table).

### 6.20 (2026-09-30) — A stop is not a thesis check; the review re-measures the driver against conditions written at publication, the verdict must follow from the checks, and a probability shown to Joe is calibrated on the record first

**What happened:** Joe, reading the Scorecard: *"Do we have a process where we analyze intramonth and not wait until the target date to ensure the thesis is still intact?"* We did not. The daily scorer asked one question every evening — did price cross the stop — and the only thesis re-read happened when a NEW note published. The bank-versus-Nasdaq call had sat ten points under water for six weeks with the volatility-curve reading it was built on back at mid-range and nobody had said so; the TIPS-versus-Treasuries call had earned three-quarters of the widening it called for and the gap it was built on had closed, and it was still carrying a duration mismatch through a 10-year at 5.29%. Both were closed on the first review. Joe then asked for it weekly, by email, with *"range or probability analysis for how the trade is doing vs. expected return and how the future expected return has changed."*

Two things went wrong on the way to shipping it that are worth keeping. (1) The first stop-probability model was the textbook one — reflection principle on trailing volatility — and it was off by a factor of two on the vol ratio, wheat and gas, because those series are skewed and mean-reverting; the declared criterion caught it before the number reached an email. (2) The contract rejected the day's own review the second time it was prepared, because the scorer had already closed the two broken calls and "only open calls are reviewed" was written without thinking about re-running the same week.

**Rule:**

1. **Price against the stop is one check; the reason for the call is another, and the second runs weekly.** Every open call is reviewed every Monday before the open (`scripts/thesis_review_playbook.md`), each claim the note relied on re-measured with a dated source, and given a verdict: intact, weakened, broken. Broken closes the call on the Scorecard from the review date (`closed_thesis`), whether it is in profit or in a hole — an intact thesis is held under water and a broken one is closed in profit; that asymmetry is the point.
2. **The conditions are written at publication, not on the day.** New notes carry `review_conditions[]` with a measure and a `holds_while` test (contract-enforced from 2026-10-01); older notes are reviewed from their thesis prose. A check the reviewer invents on the day is a vibe with a source attached.
3. **The verdict must follow from the checks, mechanically.** Intact with a failed check, broken without a failed CRITICAL check, close without broken — all rejected by `scripts/thesis_review.py --prepare-file`. The return a note called for is written once on the first review and can never change (same rule as the scorecard block, 6.13).
4. **A probability shown to Joe is calibrated on the record before it ships, with the criterion declared first and the whole grid published** (`scripts/research/thesis_review_calibration/`). The driftless range passed (78–84% inside its 10–90 band on every live series); the reflection-principle stop formula failed and was replaced by a base rate read from the stop series' own history, tested causally. Where the base rate still over-predicts (two-sigma moves on rates and FX), it is stated, and it errs toward warning.
5. **The email is rendered from the committed file by a workflow, never sent by the session** — the morning-brief rule (4.14 / 4.29), so the Scorecard and the inbox cannot disagree. A Monday with no review fails `THESIS-REVIEW-WEEKLY.yml` and alerts; a quiet week must never look like a skipped one.
6. **A contract that gates on state the pipeline itself changes must allow its own re-run.** "Reviewable" means open OR already closed by this same review date.

**Applies to:** Senior Quant (verdicts, called-for and expected numbers, calibration), Lead Developer (the Monday session, the scorer close, the email workflow), Data Steward (`thesis_reviews` manifest row and health stamp), UX (the Last review column and the review block in the note).

### 6.21 (2026-10-02) — An edge measured on a short window with in-sample percentiles is a description of that window; positioning edges are tested on the full record, expanding ranks, independent episodes, split by trend

**What happened:** Reading a trend-following shop's research raised a question about our own book: most of our calls bet on something stretched coming back, and two of our three losers were entered against the 200-day trend. Re-testing our positioning fades honestly — each week ranked only against history available that week, independent episodes 13 weeks apart, full CFTC record — split them cleanly. Wheat held (11 episodes, +7.8% mean for the short, 73% won, and it worked with price above its 200-day every time). Corn did not (6 episodes, 50%; −10.1% across the five in an uptrend). The euro edge behind the open Aug 14 call was never there: its "+3.18% in three months, 77% positive" was 26 weekly reports inside one 156-week window; since 2004 the same signal is followed by −1.62% against +0.09%, and nine honest episodes won a third of the time. The reading we called "the most one-sided trade in the market" was the 30th percentile of its own history. The playbook already said "if a result only appears in a short window, the window is the finding" and "episode count, not week count" — in prose, the same week, and the note passed the contract anyway with n=26.

**Rule:**

1. A positioning edge is measured on at least 10 years, with percentiles on an expanding window, counted in independent episodes (at least 10), against the unconditional baseline, and split by price above and below its 200-day average. `scripts/build_trade_idea.py` refuses a positioning note that does not state all four (from 2026-10-03). The reference implementation is `scripts/research/outside_research_challenge/trend_vs_positioning.py`.
2. The 3-year percentile shown on the site and quoted in the brief is a description of the recent range. It is never the tested signal, and the brief implies a reversal only where the fade has passed rule 1.
3. A fade that works in one market is not a fact about its neighbours (6.11): wheat, corn and soybeans gave three different answers to one test.
4. A rule written in a playbook and not in the contract will be broken by the next note (7.15). When a research standard is written down, the same change enforces it.

**Applies to:** Senior Quant, the Trade Idea session, the Morning Brief session, the weekly thesis review.

**Amended 2026-10-21 (6.26, Decision 2).** The ten-year floor permanently barred any instrument that has existed at scale for less than ten years (the volatility-ETF issuers' VIX short is a 2020-on phenomenon; all 14 episodes at the Oct 13 extreme are 2020 or later). Rule 1's ten-year minimum is now satisfied by ten years of data OR the instrument's full history from the first CFTC report, when the contract or trader category is younger than ten years, PROVIDED the signal passes a threshold-stability check the contract runs: the edge (average minus baseline) keeps its sign at every threshold from the published percentile to twice it, at the published hold (`edge.backtest.threshold_scan[]`). One sign flip and the note is refused. Long volatility on Oct 21 failed exactly here (+10.6 at the 2nd, +7.7 at the 3rd, −0.8 at the 4th) — a better reason than the calendar. Everything else in this rule stands.

### 6.22 (2026-10-07) — A return hurdle that ignores time is wrong at both ends; the bar is a pace, and a call must add to the BOOK, not just clear a number

**What happened:** The contract required 15% over the note's horizon, whatever the horizon. It refused a trade expected to make 14% in a week and passed one making 15% over 18 months — about 10% a year, the index return Joe had said he did not want. The Trade Idea run then skipped an insider-buy candidate because its one-month edge was "only" about 1% a month without asking what that is per year, and it called a duration idea "already in the book" because the contract counted the stopped Aug 24 ten-year call as live by its original horizon. Joe: *"I am looking to beat the market by a healthy margin with lower overall portfolio vol than the market... take into account the current calls that are on the books and see if this is incremental alpha."*

**Rule:**

1. A return bar is a rate. From 2026-10-07 a note's `expected_return.pct` must clear 20% a year (S&P 10% + 10-point margin, Joe's number) pro-rated to its horizon; sub-quarter trades state `horizon_weeks`.
2. The book is the calls the scorer marks OPEN, not the calls whose horizon has not run out.
3. A call publishes only if adding it raises the open book's expected excess return per unit of risk AND keeps the book's volatility at or below the S&P's over the same sessions. The prepare step enforces both and prints the before-and-after.
4. When a rule kills every candidate for days, test the rule against the objective it serves before testing more candidates.

**Applies to:** the Trade Idea session, Senior Quant, the weekly thesis review.

**Amended 2026-10-21 (6.26, Decision 5).** Rule 3's book test treated the open calls as equal-weight because the book had no capital number. The book is now a notional 100 and every note carries `sizing.weight` (10 standard, 5 under the 6.23 fallback, 1–2 of premium for an event idea), fixed at publication; the incremental test uses the REAL weights and the candidate at its proposed weight. An event idea enters as a position worth its premium with the payoff distribution the note states; because a binary payoff is dispersed by construction, for an event idea the ratio is reported rather than enforced and the binding tests are positive expected value at the note's odds, the premium band and the correlation cap on the underlying. Event notes are exempt from the pace bar (rule 1) — a premium trade is −100% or several hundred per cent, and a pace has no meaning for it.

### 6.23 (2026-10-07) — A backtest must cover the regime of the factor the note itself names as the cause of the move; and a call in the same direction as one just closed for a broken thesis is the same bet re-expressed

**What happened:** The Trade Idea session published a long-banks note (KBE) on the banks-to-S&P ratio sitting at the 0.5th percentile of twenty years: 19 prior episodes, KBE higher six months later 17 times, median +17.6% against +3.4% unconditional. The note's own prose said the selloff was driven by the 10-year at 5.27%, a 20-year high, and the "other side" admitted no episode in the sample had yields there — and it published anyway. Joe, within the hour: *"Are you taking into account where interest rates are or other macro factors? or simply just looking at KBW relative to S&P? This is terrible analysis."* The conditioning test he asked for took five minutes: 18 of the 19 episodes entered with the 10-year flat or falling over the prior quarter; today's followed a 71bp rise. Unconditionally, banks six months after a +50bp quarter in the 10-year are a coin flip (21 episodes, median +1.3%, 13 up). Inside the sample, bank returns ran at +0.73 correlation with the forward yield change — the episodes were reflation recoveries, the opposite mechanism to a long-end selloff on supply and inflation. The edge was real and irrelevant: measured in a regime that does not contain today. The note was withdrawn the same morning. A week earlier the Aug 17 long-banks call had been closed as thesis-broken at −12%; the new note was a different signal but the same direction, and a reader cannot tell the difference.

**Rule:**

1. **Name the cause, then count the episodes that share it.** Every note states, in `edge.backtest.regime_match`, what factor it says caused the move it is fading or riding, how many backtest episodes share today's state on that factor, and the result in those episodes alone. Fewer than five such episodes, or a result that does not clear the baseline on its own, means the edge is out of sample for the one thing that matters, and there is no note. An "other side" paragraph that concedes this is not a mitigation; it is the rejection, written down and ignored.
2. **The sample's mechanism must match today's.** If the forward return in the sample correlates with the very factor the note calls the risk (banks rose WITH yields in the sample; the note fears yields rising), the backtest is measuring a different world. Say which world the sample is from.
3. **Direction counts as the same bet.** A call in the same direction as one closed for a broken thesis inside the last 30 days needs an explicit `reconciles` paragraph saying what is different about the entry and why the broken thesis does not break this one. A different signal is not a defence.
4. **Withdraw the same session.** A published call its author no longer stands behind comes down that morning with the reason logged here and in the skip record; it does not wait for Monday's review.

**Applies to:** the Trade Idea session, Senior Quant, the weekly thesis review. Contract: `scripts/build_trade_idea.py` (regime_match required from 2026-10-08).

**Amended 2026-10-21 (6.26, Decision 1).** Rule 1's "fewer than five such episodes means no note" failed nearly everything by construction once today's state (a Fed raising into an oil shock, the 10-year above 5%, record-tight spreads) had at most one or two matches in twenty years for almost any factor — platinum had one of six; refiners, the insider stock and consumer discretionary died the same way. From 2026-10-21 `regime_match` is three fields — `factor`, `matching_cases`, and `dependence` — and with fewer than five matching cases the idea may still publish if the correlation across ALL cases between each case's forward return and the factor's change over the hold is under 0.30 in absolute value (the history did not ride the factor), AND the note says plainly in `other_side` and `edge.summary` that no (or only N) past cases had today's condition, with the stop at most one third of the expected return (two thirds for notes dated from 2026-11-25, see 10.13) and `sizing.weight` 5. The banks note would still have died (+0.73). Rule 2 is unchanged and is now what the dependence number measures.

### 6.24 (2026-10-08) — Two series compared "over the same days" rarely end on the same day

**What happened:** Joe: *"how come my long Natgas trade shows - in the vs. S&P500 column?"* The natural gas leg had a print for 10-08; the S&P's last close was 10-07. The scorer asked for the S&P "on or after" the call's mark date, found nothing, and silently dropped the whole comparison — a blank in a column whose rule is "one yardstick on every row". The same blank hit the EUR/USD row. No error, no log line; the summary tiles also quietly averaged over fewer calls.

**Rule:** a yardstick is read on or BEFORE the date it is compared at, never on or after, and its own date is recorded beside it (`benchmark.as_of`). A lag longer than a long weekend (`BENCHMARK_MAX_LAG_DAYS`) is a stale yardstick: blank, on purpose. Any "first on or after" lookup at the END of a window is a bug until proven otherwise — it is right only for choosing a start. Tests: `test_benchmark_uses_the_index_last_close_when_the_call_is_marked_later`, `test_benchmark_stays_blank_when_the_index_is_stale`.

**Applies to:** Senior Quant, Lead Developer — every comparison between two series with different publication clocks.

### 6.25 (2026-10-14) — The book test is risk-adjusted return, not a volatility cap; and the Trade Idea and the X Chart are one piece of research with two outputs, both behind Joe's approval

**What happened:** Two things on the same morning. (1) The 2026-10-07 book rule had two halves — raise the book's excess return per unit of risk AND keep the book's volatility at or below the S&P's. The second half deadlocked on 2026-10-09 (the open book already ran hotter than the index, so no addition could pass) and Joe corrected the objective: *"the book doesn't need to be calmer, per se. So long as RISK ADJUSTED EXPECTED RETURN IS HIGHER it's OK."* (2) Joe asked what was spending his cloud-session credit; the answer was two scheduled tasks doing the same market sweep twice a morning without talking to each other — the Trade Idea note publishing straight to the site with no approval and no chart, and the X Chart inventing a second idea from scratch in a 42-minute run. He wants one research engine, sub-agents reading widely (other analysts' research, positioning, flows, filings, single names), one original idea, and the note AND the chart reviewed by email before either goes anywhere.

**Rule:**

1. The only book-level test is that adding the call raises the book's expected return over the S&P per unit of volatility (`build_trade_idea.py` rule 3i). Book volatility above the S&P's is reported, never rejected.
2. One scheduled task produces the Trade Idea and its X chart. The chart depicts the note's idea; it never carries an idea of its own. The research fan-out (parallel sub-agents by domain, the newsletter read, the street's consensus) runs before the sweep, every run.
3. Nothing publishes without Joe's tap. The approval row (`x_pending_posts`) carries the prepared note; Approve commits the note to the site (the scorer and the Scorecard follow from that automatically) and posts the chart to X. Request-changes feeds the next run. The X monthly cap (10) is X's own limit on automated posts and stays; the note's 2-per-7-days contract keeps the task under it.
4. The weekly thesis review is unchanged and reads the same `review_conditions[]`.

**Applies to:** the Trade Idea + X Chart session, Senior Quant, Lead Developer, the weekly thesis review.

### 6.26 (2026-10-21) — Contract v2: a rule that kills every candidate in a regime the data has never seen is measuring the regime, not the ideas; and a premium-paid bet on a binary event is a kind of note a backtest cannot write

**What happened:** No note had published since Oct 9. Five straight sweeps ended in a skip, and the 20%-a-year bar killed almost nothing on its own: soybeans, long volatility, platinum and refiners all cleared it at the hold we would have published. What killed them was two other tests applied in a market that looks like nothing in the data — the "today's conditions" test (6.23) failed nearly everything by construction (platinum: one matching case of six), and the ten-years rule (6.21) permanently barred the volatility-ETF short in VIX futures, a six-year phenomenon. The same review found: shorts had been confined to pairs when Joe only wanted a retail expression; a lagging asset had been treated as a falling one (every measured short edge is relative and pays only as a pair, 8–12% a year); the book had no capital number, so a 6-point pair looked the same size as a 30% commodity call and "add 2% of the book in premium" meant nothing; Joe wanted a defined-risk, premium-paid bet on a regime change (a Hormuz deal that drops oil $20 and reverses the hike odds, the 10-year, the dollar, gold and the yen together) and the contract could not express one; and the reply he read opened with an internal checklist label. The spec is `Trade Idea Contract v2 — Spec` (Joe's doc, Oct 21); the contract is canonical where the two disagree.

**Rule — seven decisions, all built into `build_trade_idea.py`, `score_trade_ideas.py`, the Scorecard page, `thesis_review.py` and the playbook in one change (2026-10-21):**

1. **The conditions test has a fallback** (6.23 amended): fewer than five matching cases publishes only if |correlation(case return, factor change)| < 0.30, disclosed in plain words, at a one-third stop (two-thirds from 2026-11-25, see 10.13) and weight 5.
2. **Ten years OR full instrument history plus a threshold scan** (6.21 amended): the edge keeps its sign from the published percentile to twice it, or the note is refused. A volatility note names its fund and the roll cost; the Scorecard marks the fund.
3. **Shorts are not restricted; lagging is not falling** (10.4 amended): an outright short carries the absolute test and is refused on a positive median; a pair carries the relative test; inverse funds four weeks at most; both tests shown in the skip table.
4. **Event notes** (`kind: event`): one named event with a resolve date within six months, the market's implied odds, a measured transmission, a defined spread on a listed underlying with the premium as the maximum loss; our odds at least 1.5× the breakeven the premium implies (Joe's number); exempt from the pace bar and the 2×-stop rule; scored at expiry from the underlying's close against the strikes, "open — resolves <date>" before it, closed early only on a broken critical review condition at intrinsic value. If the case would survive the event not happening it is a standard note.
5. **The book is a notional 100** (6.22 amended): `sizing.weight` on every note — 10 standard, 5 fallback, 1–2 of premium for an event idea (Joe's numbers) — fixed at publication; contribution = return × weight / 100; the Scorecard shows weight and contribution per call, realized by year, and the book against the S&P at the same total weight; earlier notes backfilled to 10 with a line saying so.
6. **Joe reads two plain-English tables** (1.6 amended): Idea + Backdrop / Thesis; the five tests with visible pass/fail and gaps; no internal labels; three sentences under.
7. **A named reading list, read every run:** `scripts/research/reading_list.json` (Praetorian, Greenhaven Road, Macro Ops, The Daily Upside, and whoever Joe names) searched by sender over 14 days, letters read in full (direct PDF where the email link is a tracking redirect), logged in `letters_read.json`, fed to the fact base and the challenge log, never named in anything published.

Settled in the script where the spec was wrong: an event idea cannot raise the book's excess-return-per-unit-of-volatility (a 3.5-to-1 binary payoff is dispersed by construction), so for an event idea that ratio is reported and the binding tests are positive expected value, the premium band and the correlation cap. Tests: `scripts/test_build_trade_idea.py`, `scripts/test_score_trade_ideas.py` (event fixtures, contribution arithmetic).

**Applies to:** the Trade Idea + X Chart session, Senior Quant, Lead Developer, the weekly thesis review, the Scorecard.

### 6.27 (2026-10-29) — A stress figure for the book must include the book's own risk controls

**What happened:** The Paper Portfolio cockpit's "if it happened again" table printed the S&P 500's fall in 2008, 2000–02, 2020 and 2022 multiplied by the book's one-year beta (1.03): −58.1%, −50.5%, −35.1%, −26.1%. Joe read it at once for what it was — "it looks like it's basically mirroring the index" — and asked why the brake that takes the book to cash when the MOVE Index spikes was not in it. It was not: the figure described a passive index holder with 3% more beta, not this book. Replaying the live brake rule day by day through each episode (same MOVE series the brake reads, cash earning nothing, state at close t governing day t+1) gives −34.5% for 2008 (three on/off cycles; it caught Lehman but re-entered on 13 Jan 2009, before the final leg), −13.1% for 2020 (on after the 28 Feb close, sat out the rest) and 0.0% for 2022 (already in cash since November 2021). 2000–02 cannot be replayed: the site's MOVE history starts November 2002.

**Rule:** Any published stress, scenario or drawdown figure for a book is computed with the book's own rules applied — the brake, the exit band, the sizing — and the table shows both the figure without them and the figure with them, so a reader can see what the control is worth and where it failed. A beta-scaled index number alone is a figure for the index and is labelled as such, never as "the book". The replay reads the same data the live control reads, acts with the live lag, assumes nothing on cash the account does not earn, and says plainly which episodes the data cannot cover instead of leaving a blank. The replay is a test in the repository (`paper_portfolio/qt/test_risk_shocks.py`) pinned to the numbers above; the study is `paper_portfolio/qt/research/risk_cockpit_2026-10-20/shock_brake_replay.py`.

**Applies to:** Senior Quant (owns the figures), Lead Developer (the risk job and the cockpit), UX Designer (both columns always shown).

### 6.28 (2026-10-30) — A note must stay factual while it is live: re-measure the reason every evening, and trip on a give-back, not only on a line

**What happened:** The Oct 22 note — "Credit spreads widening, S&P 500 likely to close the gap" — sat on the tile and the Scorecard for a week after the move it described had turned. High-yield spreads were 333bp at publication, peaked at 340bp on Oct 22, and read 314bp on Oct 28: 26bp off the peak and 19bp tighter than at publication. Joe: *"I think we need a check that proves the posted idea is still factual."* Two failures. (1) The only thesis check ran on Mondays. (2) The critical condition was "at or above 300bp" — a line halfway back through the 66bp widening the note was built on — so credit could undo half of the reason for the trade and the review would still have read "intact". A third, in the headline: a present-tense trend ("widening") is true the day it is written and goes stale on the tile.

**Rule:** (a) `scripts/daily_thesis_check.py` runs in TRADE-IDEA-SCORECARD-DAILY after the marks, every weekday, in code: it re-measures each open call's conditions (`check`) and the move the call rests on (`driver`), writes `public/thesis_checks.json`, and a call trips when a critical condition breaks OR more than a third of the move (from `move_start` to its best reading since publication) is handed back. `send_thesis_check_alert.py` emails Joe once per (call, reason) after the 7 PM ET mark — `thesis_check_alerts` is the mutex — and nothing on quiet days. (b) A trip is an alert, not a close; the morning Trade Idea run reports every tripped call in its reply, and the Monday review may not call a tripped call intact without a dated number explaining why. (c) From notes dated 2026-10-31 the contract requires `check` and `driver` on every critical condition and refuses a present-tense trend in the title or dek — state the move with its size and window. (d) Older open notes take their machine form from `scripts/thesis_checks.json`, copied from their own `holds_while` and `evidence[]` once; never edited to make a call pass. On first run both the Oct 22 credit call (36% given back) and the Oct 9 energy call (the 10-year has handed back 38% of its jump) tripped.

**Applies to:** Senior Quant (writes check and driver at publication), Lead Developer (the workflow, the alert), Trade Idea and Thesis Review sessions (answer every trip).

# 7 · CODE & RELEASE DISCIPLINE
### 6.29 (2026-11-02) — Every flag-word pair is read against the indicator's definition before it ships; the first word is the LOW tail

**What happened:** The Credit panel showed HY OAS and HY Yield at the 87th and 94th percentile flagged CHEAP, while the HY vs IG Ratio at the 12th percentile flagged RISK-OFF. Joe asked how both could be true. The ratio is the investment-grade fund price divided by the high-yield fund price, so a LOW reading means junk has outperformed quality — risk-on. Its word pair had been entered as [risk-off, risk-on], the two tails swapped, and the row had contradicted its own description since it was registered.

**Rule:** A flag-word pair lists the low-tail word first and the high-tail word second. Before registering or changing one, write the sentence "a LOW reading of <indicator> means <word>" from the indicator's own definition and check it against the pair; for any ratio, derive it from the numerator and denominator, never from the name. Sibling rows in one panel must tell one story at one moment — if two say cheap and one says risk-off, the registry is wrong, not the market.

**Applies to:** Senior Quant, Data Steward — the indicator registry and any new flag word.

### 7.1 (2026-05-18) — Never call React hooks inside an inline IIFE in JSX; lift into a real component

**What happened:** An inline immediately-invoked block with state/effect hooks inside the Home render path executed only on the Home route, so the parent's hook count varied across renders — React tore down the whole tree on every other route (error #300).

**Rule:** Never call any hook inside an inline IIFE in JSX. If a render block needs local state or effects, declare a real function component at module scope and render it. Hooks must run the same number of times on every render. Before merging any render-heavy file, scan the diff for arrow-IIFE openings within ~20 lines of hook calls.

**Applies to:** Lead Developer + UX Designer — every PR adding or modifying JSX.

### 7.2 (2026-05-13) — Parse-check JSX after any structural rewrite before pushing

**What happened:** Two regex-based scripts that lifted components out of wrappers introduced unbalanced fragments; neither was caught locally; both cost revert + re-push cycles and a wasted build.

**Rule:** After any scripted/regex edit that adds or removes JSX elements (fragments, IIFE returns, wrappers), run a parser check on every modified file before committing: `node -e "require('@babel/parser').parse(require('fs').readFileSync('FILE','utf8'),{sourceType:'module',plugins:['jsx']})"`. If it errors, fix structure first. Never push JSX surgery without it.

**Applies to:** Lead Developer.

### 7.3 (2026-05-10 c + d) — Every class name referenced in JSX needs an actually-loaded CSS rule; style-string constants must actually be used

**What happened:** Two flavors of the same silent visual bug. A drawer component rendered class names with ZERO matching CSS rules anywhere — the browser's defaults left the inactive drawer's close "×" rendered as plain text above every page's footer. Separately, a page defined a 180-line CSS string constant that was never referenced after declaration (dead code), and the wrapper class its selectors were scoped to wasn't applied — the whole builder rendered unstyled. Both shipped because "the bundle contains the strings" passed.

**Rule:** When a component renders class names, confirm rules targeting them are actually loaded BEFORE shipping — mandatory for anything controlling visibility/position (drawer, modal, scrim, popover): `grep -n ".classname" src/theme.css` returning nothing means the component ships naked. When a file declares a CSS-as-string constant, grep for its second usage — declaration-only means unreachable styles; also confirm the scoping wrapper class is applied. Two greps, five seconds, catches both.

**Applies to:** All UX Designer and Lead Dev work introducing or relying on class names or style-string constants.

### 7.4 (2026-05-13) — CSS color/surface tokens must be theme-aware; never hide an undefined variable behind a hex fallback

**What happened:** Hundreds of call sites referenced token names that were never defined, each with a hardcoded hex fallback — so the fallback fired in BOTH themes and dark mode rendered dark-on-dark invisible text. Landed silently across 16 files before Joe screenshot-flagged it.

**Rule:** Use only the canonical tokens defined in BOTH the root and dark-theme blocks of theme.css (`--text`, `--text-2`, `--text-muted`, `--text-dim`, `--bg`, `--surface`, `--surface-2`, `--surface-3`, `--border`, `--border-faint`, `--border-strong`, `--accent`, `--accent-soft`, `--green`, `--red`, `--green-text`, `--red-text`, `--yellow`). Never write `var(--foo, #hex)` where `--foo` isn't defined — search theme.css first. A genuinely new semantic token gets defined in all three theme blocks before use. After any new color rule, load the page in both themes (see 3.1).

**Applies to:** UX Designer + Lead Developer — all CSS in files, inline styles, or style blocks.

### 7.5 (2026-05-13) — Never put the comment-closing pair `*/` inside a CSS comment body

**What happened:** A CSS comment describing token names with glob-style asterisks contained the literal closing pair mid-sentence — the comment closed early, everything after parsed as invalid CSS, and the build pipeline broke for unrelated work.

**Rule:** CSS comment bodies never contain the literal closing pair: spell out glob patterns ("the ink, bg, and line tokens"), break math/path fragments with spaces. Before committing any CSS change, check the diff for the pair and confirm every occurrence is an intended comment close.

**Applies to:** Anyone touching stylesheets, inline style blocks, or template strings emitting CSS.

### 7.6 (2026-05-10 e) — An array indexed by a string returns undefined; build a lookup or use .find

**What happened:** A page crashed the React tree on click: an array of factor objects was indexed with a string ID, returning undefined, then a missing-property read crashed — compounded by the property name itself having been renamed.

**Rule:** `SOME_ARRAY[stringKey]` is almost always a bug: either build a by-ID map once (`Object.fromEntries(arr.map(x => [x.id, x]))`) or use `.find` with a defensive null-guard. Any time the shape of a shared data structure changes (array ↔ map, field rename), grep all consumers before merging.

**Applies to:** All work touching shared data structures.

### 7.7 (2026-05-04 c) — Every file deletion greps the WHOLE repo first, including entry points and workflows

**What happened:** A file was deleted with the claim "0 imports" — the grep missed the main entry point, which imported it. Every scheduled scan crashed at import for days, and the failure was masked as a "skipped (out-of-window)" run, so no alert fired.

**Rule:** Before deleting any file, grep the whole repo for the basename with AND without extension, including main entry scripts, workflow files, and edge functions. Paste the actual grep output into the PR description. Separately: a "successful" run that took the no-op exit path (gated/skipped/weekend) must be visually distinct from a successful run that did work — otherwise a regression that turns every run into a no-op looks like a healthy quiet day.

**Applies to:** Lead Developer — every deletion.

### 7.8 (2026-05-10) — Rewriting one side of a producer/consumer contract requires auditing the unchanged side, key by key

**What happened:** A page rewrite read nested keys the producer never emitted (the producer's names were different); the build passed (bundlers don't type-check JSON blobs), the contract validator had no entry for those paths, and the live funnel rendered zeros after cutover.

**Rule:** When rewriting one side of a producer→consumer pair (script writing JSON read by the UI, or vice versa — the rule is symmetric), open the OTHER side and confirm every key the rewrite reads is actually emitted, including nested paths. If they diverge, decide before merging: rename producer (and backfill), rename consumer, or add a normalize adapter at the hydration boundary. Add the specific key paths to the contract checker so the next rename trips the check before merge. A passing build is not a passing contract.

**Applies to:** Every PR touching one side of a data contract.

### 7.9 (2026-05-07) — Never stack new fixes on a feature branch carrying unresolved regressions on other surfaces

**What happened:** Five fixes were built on an existing design branch that already carried a visual regression on another page; Joe loaded the preview to test a one-line fix and found a broken Macro Overview bundled into the same merge unit.

**Rule:** Before stacking commits onto an existing branch, load that branch's preview and audit the surfaces you're NOT touching. Any regression found — even one — means fork to a fresh branch off main and open a separate PR. A PR's merge gate is the WHOLE branch; if any other commit on it isn't ready, your commits aren't ready. Especially binding when the branch has 5+ commits or is a broad theme/redesign branch.

**Applies to:** All.

### 7.10 (2026-05-13) — Every new public table in a migration includes explicit access grants

**What happened:** Supabase announced that new tables in the public schema stop being auto-exposed to the Data API (existing projects cut over October 30, 2026). The site reads via the Data API, so any future table added without an explicit grant silently returns a permission error and its tiles render as em-dashes.

**Rule:** Every migration creating a public table includes the grant block (template lives at `supabase/migrations/000_TEMPLATE.sql`), scoped to actual access: read for anonymous if a tile reads it directly; service-role only for ingestion-only tables; row-level security enabled with a named policy. Data Steward sign-off on every table-creating PR must name which roles got which privileges and why.

**Applies to:** Lead Developer + Data Steward — every migration.

### 7.11 (2026-06-01) — Required status checks on the main branch silently freeze every nightly data bot

**What happened:** Branch protection with required checks went live, and the nightly refreshers push with the default workflow token (not an admin) — every direct push was rejected, the engine reading froze for days, and nothing visibly errored. Earlier the same week, plain pushes were also losing races to concurrent commits.

**Rule:** Daily data-refresh workflows check out and push with the admin bot token stored as the repo secret `MACROTILT_BOT_PAT` (admins bypass required checks; the anti-synthetic gate stays required for human PRs), and pushes rebase onto latest main with retries. If a data surface goes stale, check the producing workflow's last run for a protected-branch rejection or "fetch first" failure BEFORE assuming the compute broke.

**Applies to:** Lead Developer — branch protection and all bot workflows.

---

# 7 · PLATFORM FACTS & CREDENTIALS

### 7.12 (2026-06-15) — The repo was ~58% machine files + retired code; a cleanup ran in four phases. Keep it clean.

**What happened:** The tracked repo had grown to ~988k lines / 3,066 files, of which only ~109k powered the live site. Installed packages and build output had been committed before the ignore rules existed; the entire legacy tab site shipped in every build via a ?v=2 back-door; an old local pipeline generation still sat at the root; and several killed feeds still had producer remnants. Agents kept grepping the repo, finding retired producers/registries/UI, and reviving them.

**Rule:** (1) Never track installed packages, build output, logs, or OS files — the cruft guard enforces this. (2) The overhaul shell is the only site; there is no legacy app and no ?v=2. (3) Before registering, fixing, paginating, or wiring ANY element, check `killed_elements.json` at the repo root — a name there is dead; the action is to delete the remnant, not revive it (companion to 0.10). (4) The weekly dead-UI detector reports any src file the live site cannot reach; treat its bug as a real defect. (5) Reachability is judged by the BUNDLER (scripts/detect_dead_ui.mjs), never a hand-rolled grep — a regex importer under-counts live files and will mark live code dead (this exact bug nearly deleted ~60 live files in Phase 2; the build caught it).

**Still open (next focused job, Data Steward + Senior Quant):** killed feeds with live producer residue — the Buffett Indicator (still computed nightly by fetch_history.py), Bank Unrealized Losses and Buffett (still fed into the cycle-v2 engine), and the Advance-Decline Line (still seeded by the breadth-rebuild job). Eradicating these changes computed scores, so it needs the backtest/paper-check loop (3.4, 5.x) — not a blind delete. Locations are in `killed_elements.json` under each concept's "residue". The automated resurrection guard stays unarmed until this residue is gone.

**Applies to:** All.

---

### 7.13 (2026-06-15) — Tooltips must be INSTANT; never use the native title attribute

**What happened:** On the Data page I added hover tooltips using the HTML `title` attribute. The browser delays `title` tooltips ~1 second before showing them. Joe: "Tooltips aren't instant. This is (should be a hard rule). I cant keep correcting you on simple things like this."

**Rule (HARD):** Every tooltip MacroTilt renders appears the instant the pointer is over the element — zero perceptible delay. NEVER use the native HTML `title` attribute for a tooltip (it has a built-in ~1s delay that cannot be removed). Use the site's `Tip` component (portal-rendered, shows on mouseEnter) or an instant CSS tooltip (a `:hover::after` with NO transition-delay). Any tooltip with a show-delay is a defect. When adding tooltips, hover one before claiming done and confirm it appears immediately.

**Applies to:** All UI work. UX Designer + Lead Developer.

---

### 7.14 (2026-09-01) — A component that is rendered but never defined is a white screen, and it takes every other modal down with it

**What happened:** Joe: "I'm not able to open Silver positioning signal model?" then "or any modal for that matter." `MacroPage.jsx` rendered `<PositioningDetail …>` at line 661 and imported nothing by that name — the symbol was never defined anywhere in the repo. Clicking any of the 25 COT positioning rows, or loading `/macro?pos=<market>`, threw `ReferenceError: PositioningDetail is not defined` and blanked the whole page to a dark screen. The second half of Joe's report is the important part: React unmounts the tree on an uncaught render error, so after the first positioning click *every* modal on the page appeared dead. One missing symbol read to the user as "the site's modals are broken." A second undefined component, `BucketPositioning`, sat inside `BucketModal` — dead code that nothing rendered, so it never fired, but it was the same landmine one call site away.

**Rule:**

1. **Never let a render reference a symbol the file does not import or define.** Before any PR touching a page's render tree, run the undefined-component scan: collect every `<Capitalised` in the file, subtract imports, local `function`/`const` declarations, and destructured props (`{ as: Tag }`), and require the remainder to be empty. It takes seconds and would have caught both of these.
2. **A crash inside a modal is a whole-page outage, not a modal bug.** Any surface that mounts user-triggered content gets an error boundary, so one broken drill degrades to a message inside the overlay instead of unmounting the page around it.
3. **Every deep-link parameter a page reads is a UAT case.** `/macro` reads `?ind=` and `?pos=`. Only `?ind=` had ever been opened. If a page branches on a query param, load every branch before calling the page verified — a click path that exists only in a `useEffect` is untested by definition.
4. **Delete dead render code rather than leaving it.** `BucketModal` had no call site and referenced an undefined component; the next person to wire it up inherits a crash with no warning.

**Applies to:** Lead Developer — every PR that adds or moves a component into a page's render tree; UX Designer on sign-off, since "the modal opens" is a design acceptance criterion.


### 7.20 (2026-10-08) — A scroll lock is a count, not a saved value

**What happened:** Joe: *"why does the page scroll break sometimes. I'm not able to scroll down unless I close and reopen the page."* Five components (the three pop-up shells, the Home tile pop-ups, the mobile menu) each saved `document.body.style.overflow`, set `hidden`, and restored the saved value on close. That is only correct when locks never overlap. Open the release calendar, pick a release — the detail sheet opens while the calendar is still up and saves `hidden` as "what it was" — the calendar closes and unlocks the page, then the detail sheet closes and puts `hidden` back. The page stays frozen until reload. Reproduced headless before the fix; no error is logged anywhere.

**Rule:** page scrolling is locked ONLY through `src/overhaul/lib/useScrollLock.js`, which counts holders and releases when the last one lets go, in any order. No component writes `document.body.style.overflow` itself. Any shared, global piece of state touched by more than one component (body scroll, document title, a global key handler) gets one owner with a count, never save-and-restore. When testing a pop-up, test it opened FROM another pop-up, and check the page still scrolls after both are closed.

**Applies to:** Lead Developer, UX Designer — every modal, sheet, drawer and overlay.

# 8 · PLATFORM FACTS & CREDENTIALS

### 7.15 (2026-09-01) — A design rule that lives only in a prompt is a rule you will be told about again

**What happened:** Joe, on the Macro engine band, for at least the third time in one session: *"Why are you jamming all this to the left? I thought we already talked about this? Is this not a design rule? It's so bad that I have to tell you this over and over again. How do we fix this so you know to not do things like this?"*

He was right twice — about the layout, and about the meta-point. The band declared **three** grid columns and the markup supplies **two** children, so a 523px track sat empty on a 1568px card. But the important half of his message is the second question: repeating a rule in a playbook had not worked, and would not work the fourth time.

The same session had already proved why. Length in the daily brief was a prompt instruction until 2026-08-19, when it became `enforce_caps()`; voice became `enforce_voice()` the same day this happened. Every rule that survived did so because it became a check that fails. Every rule that kept getting re-reported was one a human had to notice.

**The naive check gives a false pass on exactly the card that triggered this.** "Does any content reach the right edge of the container" returns **99%** for the engine band — because a full-width history strip sits underneath two columns that stop at 66%. Dead space is a per-ROW and per-TRACK property. It is never a per-container one.

**Rule:**

1. **`scripts/check_layout.mjs` runs on every PR that touches a page.** It fails the build on two conditions: an **empty grid track** (N columns declared, fewer spanned), and a **short row** (a row of two or more children using under 70% of its container's inner width). Both report the selector and the pixels.
2. **Count spans, not children.** A 12-column grid holding four children that each span 6 is full. Counting children called it a third full and produced a false alarm on the Home cockpit.
3. **Ignore zero-width tracks and partial last rows.** `auto-fit` collapsing a spare track to 0px is that property working. Four tiles left over from twelve is arithmetic. Neither is a design decision, and flagging them trains you to ignore the checker — which is worse than not having one.
4. **The one opt-out is declared in the markup: `data-layout="natural"`.** A chart legend belongs at the left under its chart; a panel does not. The exemption goes where a reviewer sees it, never as a quiet special case inside the checker.
5. **When a rule has to be repeated, stop repeating it and write the check.** If a rule cannot be expressed as a check, say so out loud and explain what would have to be true for it to become one — do not promise to remember.

**Applies to:** UX Designer on every layout sign-off; Lead Developer on every PR touching `/pages/` or `/styles/`. Any correction Joe has to give twice is a missing test, not a missing instruction.

### 7.16 (2026-09-03) — One classifier, one colour per concept; a badge and the row it counts must be the same object

**What happened:** Joe, on a Macro domain tile: *"There's no way to know that the 1 BIG MOVE is associated with the down-5 number. Big Move is blue, down 5 is red, then Eq risk prem is blue with 4 elevated amber. Nothing ties out. This is so bad."*

Three independent classifiers were running on one tile, and none of them agreed:

| Element | Read from | Thresholds | Colours |
|---|---|---|---|
| row dot | `ind.state` (direction-aware) | 85 / 75 | red / amber / green |
| percentile cell | raw `ind.pct` (direction-BLIND) | 90 / 10 | red high, **blue** low |
| big-move cell | direction of the change | top decile | red / green |
| header badges | `ind.state`, indicators only | 85 / 75 | blue / red / amber |

So a 0th-percentile row rendered **blue** — the big-move colour — beside a **green** dot, while the header badge counted it as nothing at all. And the header badges skipped the COT positioning rows entirely, so a tile could show two red rows under a header claiming nothing was stretched.

**Rule:**

1. **One classifier per concept, read by every element that displays it.** The dot, the cell and the badge count all call the same function. If two elements can disagree about the same fact, they eventually will.
2. **One colour per concept, and no colour serves two concepts.** BLUE = big move. RED = stretched. AMBER = elevated. GREEN = in range. Blue was doing double duty as "low percentile"; that alone made the tile unreadable.
3. **A badge and the thing it counts are the SAME chip.** Not the same hue — the same padding, radius, background and text colour. The identity is what makes the mapping obvious without a legend.
4. **A count in a header counts every row under it.** Including the rows from a different data source that happen to share the tile.
5. **Verify by counting, not by looking.** The fix was signed off with a browser audit asserting `badge_count === matching_row_count` for all six tiles, all three flags. Looking at one tile would have missed that the badges were counting indicators only.

**Applies to:** UX Designer and Lead Developer on any surface with a summary count over a list. Before shipping a badge, name the function that produces the number AND the function that produces each row's styling — if they are two functions, that is the bug.

### 7.17 (2026-09-03) — A default is not a decision; `|| 'hw'` silently classified 64 indicators

**What happened:** Equity risk premium was sitting at the **0th percentile** of its 3-year range — stocks at their most expensive versus bonds in three years — and the tile rendered it green, unflagged, and uncounted. Joe asked why. He was right to.

`useIndicators.js` read `h.stats?.direction || 'hw'`. The history JSON almost never carried `stats.direction`, so the fallback fired for nearly every series and asserted that **only a high reading is a warning**. That is true of unemployment and jobless claims. It is the exact opposite of the truth for equity risk premium, market breadth, payrolls, JOLTS quits, bank reserves, the reverse repo balance and the 2s10s spread — every one of which warns at its LOW end and every one of which had therefore been invisible on the site since the flag system shipped.

Turning the default off surfaced eleven live low-end extremes that had never once been shown.

**Rule:**

1. **A fallback that silently makes a judgement call is a bug, not a default.** `|| 'hw'` looked like defensive coding. It was 64 unreviewed classifications.
2. **Judgement lives in a version-controlled registry, not in feed data.** `DIRECTION` in `src/data/indicatorRegistry.js` is one reviewable line per indicator and it OVERRIDES whatever the feed carries. A number can come from a feed; what the number means cannot.
3. **`scripts/check_directions.mjs` fails the build on a missing entry.** A new indicator cannot inherit a silent default — the check names it and stops. Runs on every PR via `REGISTRY-CHECKS.yml`; it needs no secrets and no build, which is why it can.
4. **When a fallback exists, ask what it is deciding and how often it fires.** If the answer is "everything, always", it is not a fallback — it is the actual behaviour, chosen by accident.

**Applies to:** Lead Developer, on every `||` and `??` that supplies a semantic value rather than an empty one.

### 7.18 (2026-09-03) — A two-sided flag must say WHICH side; colour cannot carry that

**What happened:** With both tails finally flagged (7.17), HY OAS at the **3rd percentile** — 265bp, about as little as you have been paid to own credit risk in three years — rendered **red** next to unemployment-style warnings. Joe: *"But HY OAS is 3rd — super low, and we're calling that stretched? I'm not sure if I'm thinking about this correctly?"*

He was thinking about it correctly. Two ideas had been merged into one colour:

- **stress** — the thing is in trouble (spreads wide, claims high, vol spiking)
- **stretched** — the level is at a tail, either direction, so risk from here is asymmetric

Red says *stress*. A tight spread is the opposite of stress; it is *expensive*. The flag was right and the label was wrong.

His own suggestion — *"expensive vs. cheap might be the right nomenclature?"* — is exactly right for anything with a price and meaningless for unemployment, breadth, bank reserves or lending standards. So no single vocabulary works.

**Rule:**

1. **A flag that can fire at either tail must name the tail.** Otherwise the reader has to remember, per indicator, which end is the bad one — which is precisely the work the flag exists to remove.
2. **The word, not a colour, carries direction.** Colour stays severity only: red extreme, amber elevated. Adding a fourth hue to encode side would have made four colours to learn on a tile that already failed for having too many meanings per hue (7.16).
3. **Each indicator declares its own two words** in `TAILS` — `['cheap','expensive']`, `['narrow','broad']`, `['drained','ample']`, `['inverted','steep']`. One vocabulary forced across 64 different series produces nonsense like "expensive unemployment".
4. **`scripts/check_directions.mjs` requires both maps** and rejects a pair whose two words are identical.
5. **When the user asks "am I thinking about this correctly?", the answer is usually that the display is wrong, not the user.** He was reading the tile exactly as designed. That is the bug report.

**Applies to:** UX Designer and Lead Developer, on any bidirectional indicator, threshold or alert.

### 7.19 (2026-10-01) — An indicator that drives a published call is charted with THAT call's lines, never a second yardstick

**What happened:** The MOVE Index chart shaded the generic 3-year pill zones (amber from ~107) while the Engine on Home and Macro ranks MOVE against five years of Friday closes (Watch 116, Risk Off 124). At 110 the chart said amber while the Engine said Risk On, and the shading was too faint to read at all. Joe: "the shaded chart should anchor to what we're saying is Risk On, Watch and Risk off on the Home page and Macro page."

**Rule:** Where an indicator is the input to a named call (MOVE → the Engine), its table row flag, chart bands, band names and headline colour come from that call's own published levels (`macrotilt_engine.json`), read through one hook. The Engine lines are labelled with their name and value on the chart.

**Applies to:** UX Designer + Senior Quant — any chart with threshold shading.

### 8.1 (2026-05-26; paths updated 2026-06-11) — The GitHub token is on disk; read it, never ask Joe for it

**What happened:** The token was misplaced across sessions repeatedly, ending with the agent driving Joe's screen to push code by hand. Joe: "Can you please save this token so this never happens again… I set no expiration. Please do not lose this."

**Rule:** At the start of any task that pushes to GitHub, read the token from disk first: primary `~/Documents/Claude/MacroTilt/.secrets/github_pat.txt` (the project folder was renamed from "Claude Projects" to "Claude" on 2026-05-27); fallback: the token line in the repo's local env file. Configure pushes with the token inline; never echo it in chat; never drive Joe's screen to push. Scopes are repo + workflow (verified 2026-05-27). If a push fails on auth, the token was revoked — ask Joe to regenerate via the 3 UI clicks at github.com → Settings → Developer settings → Personal access tokens, then save the new token to the same file. Never ask "where is the token."

**Applies to:** Every session that pushes to the repo.

### 8.2 (2026-04-30) — Polygon Basic silently caps historical data at ~2 years

**What happened:** A backfill discovered the aggregates endpoint returns ~501 trading days per ticker on the Basic tier regardless of the requested start date — no error, no documentation; it silently truncates.

**Rule:** Assume the Basic tier returns ≤2 years per ticker unless verified otherwise. Viable patterns for deeper history: one-shot bootstrap from a free source into our own price table + Polygon forward-only (this is what shipped), or a paid tier upgrade. Never propose a Polygon-only deep backfill without explicit tier confirmation.

**Applies to:** Senior Quant + Data Steward — anything needing 2+ years of prices.

### 8.3 (2026-04-30) — Probe a third-party site's login stack for five minutes before estimating any scrape build

**What happened:** A scrape was planned as a ~6-hour cookie-login build on the assumption of a server-side form; the site turned out to be a single-page app with managed auth + CAPTCHA, costing three probe iterations and a wrong estimate.

**Rule:** Before estimating any "login + scrape" build, fetch the login page and check what actually runs it (form markup vs. managed-auth/CAPTCHA/single-page-app markers). If managed auth is present, plan around a headless browser or manual cookie path from the start — direct programmatic login is almost certainly blocked.

**Applies to:** Lead Developer — any third-party integration estimate.

---

# 8 · SPECS, COPY & PRODUCT DECISIONS

### 8.4 (2026-08-26) — A credential that lives in two places has already drifted; and when the thing being watched stops existing, the watcher is the next thing to fail

**What happened:** the weekday sweep found QT-EOD-DAILY red on 8/25 with the custody check reporting 243 shares of EBAY unaccounted for. That part was already known and closed — Joe closed paper account PA3G9FV5AN1G that evening and a fresh account was funded the next morning — but chasing it far enough to say so surfaced two live defects that nothing else was going to catch before they fired.

**(a) The broker keys had drifted between two stores, and nothing compares them.** The Alpaca paper keys live in `public.ops_secrets`, which is what an agent session rotates, AND in this repo's Actions secrets, which is what every scheduled broker job actually authenticates with. `ops_secrets` was updated at 10:59 UTC on 8/26 and verified against the live account; the Actions copies still read `updated_at: 2026-08-14`, i.e. they still addressed the account that had been closed. Read, not inferred: `GET /repos/.../actions/secrets` returns each secret's `updated_at` without its value, and a `GET /v2/account` issued from Postgres via `pg_net` — so no key was ever printed — returned `PA30FE66XZSD, ACTIVE, equity 1000000, trading_blocked false` for the `ops_secrets` pair. Consequence had it stood: QT-EOD-DAILY is in WORKFLOW_FAILURE_ALERT's VISIBLE set, so it would have failed on auth and emailed Joe every weeknight, and the 9/1 relaunch would have failed on its first fire.

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:**

1. **One credential, one home. If a second copy must exist, ship the command that makes it follow the first.** Two stores with no synchroniser is not redundancy, it is a scheduled outage waiting for the next rotation. `OPS-ALPACA-KEY-SYNC` copies `ops_secrets` → Actions secrets inside the runner, so neither value leaves a secret store. Rotate `ops_secrets`, dispatch it, done.
2. **A rotation is not finished until every consumer of that credential has been enumerated.** This is 4.28 rule 5 (the blast radius of a shared-module change is its import graph) pointed at a secret instead of a function: the blast radius of a credential change is every store that holds it and every job that reads it.
3. **Secret METADATA is readable and is evidence.** `updated_at` on an Actions secret, and a read-only `GET /v2/account` from `pg_net`, together answer "are the keys current and do they address the live account" deterministically — without asking anyone and without printing a key. Never end a turn asking whether a credential is configured (0.x, 2026-04-28); the check is two calls.
4. **When a producer's subject is deliberately gone, gate the producer on a DATE, not on a switch.** A commented-out cron or a disabled workflow needs a human to remember to restore it, and the memory is the part that fails. `BOOK_LIVE_FROM=2026-09-01`, evaluated in a first step that every other step is conditioned on, expires by itself and restores the job's exact previous behaviour with nobody in the loop.
5. **A held producer still owes its chip a sentence.** Holding the job would have let `qt-nav-daily` age past its 49-hour SLA into an unexplained red. The hold now stamps the row with the reason in plain English, so Admin·Data says "between broker accounts, new book starts 2026-09-01" rather than just going stale. Companion to 4.30 rule 3 — an empty state names the reason — applied to a health row rather than a tile.
6. **A closed account is not a data incident.** The custody check firing on the last night of a closed book is the alarm working, not a defect to chase. Before diagnosing an anomaly in a live account, check whether the account still exists.

**Also fixed in the same pass:** QT-FUNDAMENTALS-REFRESH died on its 8/26 fire with `Out of range float values are not JSON compliant`, at the PostgREST upsert — the last step of a job that had already downloaded 1.4 GB and parsed it. Cause: SEC's XBRL JSON can carry bare `NaN` / `Infinity` literals and Python's `json` parser accepts both, so `float(it["val"])` produced a non-finite float that stayed invisible through pandas and only failed at serialisation. Reproduced locally before fixing, byte-for-byte on the error string. A fact whose reported value is not a finite number is not a fact: it is now dropped at parse time and counted in the log, with a second scrub of the record set immediately before the POST because the failure is both catastrophic and late.

**Applies to:** Lead Developer — every credential held in more than one store, every scheduled job whose subject can be retired or replaced, and every producer parsing numbers out of a third party's JSON.


# 9 · DESIGN, COPY & PRODUCT DECISIONS
### 9.1 (2026-05-18; paths updated 2026-06-11) — Read the surface's spec docs BEFORE editing page-level files

**What happened:** Three sessions in one day rewrote the Methodology page without reading the two handoff/spec docs sitting in the workspace; each rewrite missed structural facts those docs already answered, and two of three were reverted.

**Rule:** Before touching any page-level file, read every workspace doc whose filename names that surface. Current locations: the MacroTilt project folder (`~/Documents/Claude/MacroTilt/`) — start with `WHERE_THINGS_LIVE.md`, then any `HANDOFF_*.md`, `*_SPEC*.md`, `*_PUNCHLIST*.md`, and surface-specific direction docs — plus repo-root docs fetched fresh from origin/main (per 0.3). These are the source of truth for what the page should currently look like; the project Pre-Flight Checklist's "check Knowledge Base files first" binds specifically here.

**Applies to:** All four specialists; Lead Developer especially when rewriting a page.

### 9.2 (2026-05-04) — When a calibration or methodology JSON exists, it IS the spec; never invent your own panel

**What happened:** A nightly compute script invented its own indicator panels for three mechanisms whose calibration file already specified exact indicators, readings, percentiles, and concern-directions. Credit scored Neutral when the spec said Caution — a different band on the live page.

**Rule:** Before writing any compute script for a numeric output, search the repo for an existing calibration/methodology file in that domain (keywords: calibration, methodology, threshold). If one exists, read it and use its values directly. Support every direction encoding it defines — never silently treat unknown direction strings as "high is concerning." A checked-in spec trumps anything invented in a script.

**Applies to:** Senior Quant + Lead Developer — every scoring/compute script.

### 9.3 (2026-05-04 e) — Methodology copy is sourced from production code, never from memory

**What happened:** A fresh methodology page listed indicator panels that were not in production — drafted from memory of generic regime-monitoring writeups. Joe caught the contradiction immediately.

**Rule:** Before writing methodology copy that names an indicator, source, formula, threshold, ETF, or count: open the file that produces that thing in production (the calibration JSON, the compute script's panel definitions, the allocator's constants) and quote what's actually there. For backtest numbers, re-run the harness and quote its output — never quote a number from a pre-existing doc without reproducing it. A number living only in a doc with no script behind it gets a follow-up: reproduce it or drop the claim.

**Applies to:** All methodology and documentation copy.

### 9.4 (2026-06-10) — Indicator copy is factual and academic, never editorial

**What happened:** Proposed indicator headers included invented color ("the signature of a true risk-off regime," "calm surface, nervous undercurrent"). Joe: "please dont make up editorial nonsense… I want fact based what it is, how its measured, what it tells you. In academic terms."

**Rule:** Every indicator header has exactly three factual parts: what the series is, how it is measured (one clause), and what levels or changes have historically meant — with numbers and named historical episodes, no metaphors, no trader-poetry. A market-standard nickname ("the fear gauge") is acceptable only when it's the series' actual common name. Same-day extension: never name a statistical operation in a header — "regressed out," "winsorized," "principal component," "z-score" are banned there; describe in words what the operation does ("strips out what the economy's current state would predict"). Operation names may appear only inside "How it's measured," with a plain-words gloss.

**Applies to:** All indicator, positioning, and methodology copy site-wide.

### 9.5 (2026-05-08) — When the user provides exact copy, use it verbatim

**What happened:** Joe's mockup included a specific headline; the agent synthesized its own "improved" version. Joe: "This is the header btw — I already told you this."

**Rule:** User-provided copy in a mockup, screenshot, or chat — headline, subtitle, button label, error message — is transcribed verbatim; it IS the spec. Honor the mockup's visual emphasis, never paraphrase or condense. If the copy doesn't fit the layout, flag the constraint and ask before rewording. Before shipping any hero where the user supplied a mockup, search the deployed text for the mockup's exact copy and confirm a hit.

**Applies to:** All — especially heroes, page subtitles, modal titles, buttons, empty states.

### 9.6 (2026-07-07) — No invented display copy; section names and headlines are the feed's, not the writer's

**What happened:** The cream-rebrand mockups shipped with made-up section headlines ("Six dials that matter," "Four markets where the crowd has left," "Movers land after the close"). Joe: "PLEASE dont try and get cute with wording. You're only confusing me and readers."

**Rule:** Every section heading on a data surface is the section's real name (the same name the feed/registry uses). Display-size text carries real content only: the engine's actual read, the brief's actual headline, real values. Explanatory footnotes state the selection rule factually ("every market at a 3-year extreme is listed"). Banned: metaphor headlines, editorial slogans, invented phrasings of data states. Companion to 8.4 (indicator copy factual) and the 2026-06-26 washed-out/crowded copy ban.

**Applies to:** UX Designer + anyone writing UI copy. Every page.


# 9 · RETIRED (archive — no longer binding; kept so the history isn't lost)

- **2026-05-26 — "Site-overhaul brief lives on disk; read it before any redesign work."** Retired 2026-06-11: the overhaul shipped and became the default live site on 2026-05-30, and the page-by-page walk-through completed 2026-06-10. The entry's build-target instruction (the nested live folder) became actively wrong after the cutover — live source is the repo root. The design brief archive remains in the MacroTilt project folder's site-overhaul directory if ever needed. The surviving general principle — read the spec before redesign work — lives in 8.1.

- **2026-05-06 — v2 cutover quality gates and sub-agent sign-off process.** Retired 2026-06-11: the v2 cutover is complete and v2 itself was retired behind the overhaul. The surviving principles — independent specialist review before "done," and never weakening a quality gate to pass it — live in 3.1.

- **2026-05-03 — "Unregistered elements default to a green chip."** SUPERSEDED 2026-06-02 by Hard Rule 0.1: fake green is forbidden; untracked elements get registered and seeded in the same PR. The surviving content of the original entry — SLA floors sized so working pipelines never alarm on weekends, and registration-before-merge — lives in 4.7.

---

### 9.7 (2026-07-04) — 8.7 wasn't enough: EVERY new multi-column layout ships with a 390px check, and inline grid styles are a responsive trap

**What happened:** Joe reported the site "looks terrible" on his iPhone, two weeks after 8.7's responsive pass. Audit at 390px found two severe breaks that 8.7's rule ("new design-system class scope must extend responsive.css") never caught, because neither introduced a new class scope: (1) MacroPage's category tiles used an INLINE `gridTemplateColumns:'repeat(3,1fr)'` — no stylesheet rule can override an inline style without `!important`, and since the div had no class there was nothing for responsive.css to target; at phone width the six tiles rendered 3-across with value/percentile text printing on top of indicator names. (2) The Paper performance matrix (`.pmx`, benchmark rows shipped 7/3) used `table-layout:fixed` + per-cell ellipsis — 7 columns crushed into 390px, every value truncated to "$9…". Also: Indicators' filter pills (`inline-flex`, no wrap) clipped three categories off-screen, and Methodology's section grid track was blown to 433px by a table's intrinsic width, clipping content at the card edge (fixed with `min-width:0` on grid children + scrolling the table).

**Rule:** (a) Any PR that adds a NEW multi-column grid, table, or fixed-width layout — regardless of whether it adds a class scope — is verified at 390px before merge (headless browser screenshot is sufficient; the harness lives in this session's playbook: playwright chromium at 390×844). (b) Never author layout grids as inline `style={{gridTemplateColumns}}` on classless divs; give the element a class so responsive.css can reach it. If an inline grid must stay, the collapsing rule needs `!important`. (c) Data tables on phone width scroll inside their card at natural column widths (the positions/scanner pattern) — never `table-layout:fixed` + ellipsis, which silently destroys every value. (d) Grid children that contain tables need `min-width:0`, or the table's intrinsic width blows out the track and clips every sibling.

**Applies to:** UX Designer + Lead Developer.

### 9.8 (2026-07-15) — "Make X look like Y" means component-level parity, not container-level
Joe's Scanner feedback escalated twice in one night because the first pass matched the CARDS (same tile, width, header) but not the COMPONENTS inside them: the Momentum table kept its own ticker typography, row rhythm, and a bespoke drawer while the Insider table had 16px gold tickers and the ScanDrill drawer. Container parity without component parity reads as "not the same damn thing" to the user, every time.
**Rule:** when two surfaces are supposed to match, diff every layer before calling it done: (1) container (card, width, padding, radius), (2) header furniture (kicker, title, description, meta), (3) table anatomy (header style, row padding, ticker cell font/size/color, value alignment), (4) interaction (what click does, hover, chevrons), (5) the expanded/drawer state's full visual language (background, grid, typography, buttons). Reuse the existing component's exact markup patterns and classes instead of approximating them. Also: body copy in tiles is never smaller than 14px, never lighter than ink-soft, and never width-capped below the tile's content width.

### 9.9 (2026-07-21) — Multi-stat tile rows get ONE shared-grid header and one figure font; never per-row labels or right-jammed mixed type
The first cut of the scanner-tile detail put a tiny label over every number, pushed all stats against the right edge, and mixed serif display figures with sans small figures in the same row. Joe: "Why would you jam all numbers to the right? Use same fonts. It looks sloppy." When a tile row carries more than one stat, render a single muted header row that shares the row's grid template, spread the columns across the full row width, and set every value in the same sans tabular font — color and weight carry the hierarchy, not typeface changes.

*Repeated 2026-10-07 — the paper page's headline band.* Six tiles side by side mixed three different kinds of number: a level (portfolio value), the book's own moves (day, inception) and SPREADS against the S&P (day vs, inception vs), with the index's own figure demoted to a grey sub-line. Joe: "Whatever you have there now is so fucking hard to understand", and sent the layout he wanted — a grid with one ROW per portfolio (Paper, S&P, NASDAQ, DJI) and one column pair ($, %) per period (Day, YTD, Inception). **Rule added:** a comparison against benchmarks is a table of like objects — every row the same thing (what $1,000,000 is worth), every column the same period — and the reader does the subtraction by looking down a column. Never publish a spread in place of the two figures it is the difference of, and never put a level and a spread in the same row of tiles. Every period is measured over the same stretch for every row (YTD runs from the book's start in its first calendar year, for the indices too).

### 9.10 (2026-07-28) — During market hours the live price is the headline; never lead with yesterday's close

**What happened:** The Ticker page hero showed the prior session's close in 44px with the live price in a small footnote line underneath ("close Jul 27 $8.02" big, "LIVE $7.72" small). Joe: "Who displays stock quotes like this?" No quote surface anywhere leads with a stale close while the market is trading.

**Rule:** When the market is open AND the live feed covers the name, the live price is the big number, the day's move ($ and %) computes against the last completed close, and the official close demotes to the small reference line. Closed market / uncovered names keep the close-first layout. Prices always render full decimals ($7.70, never $7.7). Any new price-quoting surface follows the same hierarchy.

**Applies to:** UX Designer + Lead Developer. Every surface that quotes a price.

### 9.11 (2026-07-28) — When a nav page is renamed, every surface that names pages is in the blast radius (Methodology TOC, eyebrows, TAB_LABEL, manifest tab ids)

**What happened:** The nav's pages were renamed across the v12 redesigns (Macro Overview→Macro, Trading Scanner→Scanner, Paper Portfolio→Paper; All Indicators retired into Macro), but the Methodology page's Sections TOC, its section eyebrows, its §01 copy, and the vendor table's TAB_LABEL map kept the old names — and TAB_LABEL never covered several manifest tab ids at all (macro, portfolio, asset-tilt, portopps, admin), so raw slugs like "macro" and "portopps" rendered in Where-it-shows-up. Joe caught it: "the Sections table of contents don't match our site pages."

**Rule:** A page rename or retirement is a data change with a blast radius (companion to 2.x). Grep the whole repo for the OLD page name and update every hit the same day: NAV_ITEMS, the Methodology SECTIONS list and eyebrows, body copy naming the page, TAB_LABEL, and any doc. TAB_LABEL must cover EVERY tab id in BOTH data_manifest.json files (repo root AND public/ — the page fetches public/); an unmapped id renders as a raw slug, which is a bug. Section/TOC labels are the nav's real page names (8.11) — never a former or invented name.

**Update (2026-07-28, Joe):** The Methodology TOC is ONE entry per nav page, named EXACTLY as the nav names it — no concept-level entries ("The Engine", "Data freshness contract"). Concepts fold inside their page's section with in-page anchors kept for deep links.

**Update (2026-10-08, Joe):** page names now live in ONE file, `src/overhaul/chrome/siteNav.js`; the top bar, mobile menu, footer, Methodology contents rail and both page-name maps read it. Rename there and nowhere else. The top bar is Home, Macro Landscape, Paper Portfolio, Macro Scorecard — nothing is added to it without Joe saying so; reference pages go in the footer.

**Applies to:** UX Designer, Lead Developer — any nav, page-name, or manifest-surface change.

**Update (2026-10-29):** the browser-tab title is one more surface that names pages. Every page used to read "MacroTilt — Market Dashboard"; `pageTitle()` in `siteNav.js` now builds each tab's title from `PAGE_NAME` (the ticker page adds the company once it loads). The public Data page moved from /admin/data to /data (/admin/data redirects).

### 9.12 (2026-07-29, same day as 8.16) — Every visible part must add to its visible whole, rounding included; a reader checking your arithmetic is the last line of QA

**What happened:** an hour after 8.16 shipped, Joe checked the page the way any reader would — by adding it up. "Insider is down 7100, momentum is up 1150, top of page says down 6731. How is simple arithmetic so hard?" He was right again, and 8.16 had only fixed the top of the page. Three different bases were still on screen at once:

1. **Sleeve headline values didn't sum to the book.** `splitBook` used each sleeve's RAW reconstructed cash (capital − cost basis + realized), which sits above the broker's real cash by the reconciliation residual. The two sleeve cards read $475,535 + $470,742 = $946,277 against a $943,284 book, and the two Cash (idle) lines claimed $8,445 of idle cash in an account holding $5,810.
2. **Each table's Total Day was the bare sum of the name rows.** Position-level day P&L can never equal a sleeve's change on the day: it omits P&L realized on anything sold that session, any cash movement, and the gap between the broker's `lastday_price` and our own official closing snapshot (−$394 Insider, −$318 Momentum on the day in question). Two totals that each silently drop a different remainder cannot add to the headline.
3. **Independent rounding.** Even with the bases fixed, rounding the whole and both parts separately leaves the parts a dollar short of the whole. In a table of dollars that dollar reads as a broken page.

**Rule:** When a page shows a whole and its parts, the parts must add to the whole *as rendered*, not merely in the floats behind it.
- Derive every part from the one partition proven to sum to the whole (8.16), and derive each part's residual bucket — here, cash — as `part total − its itemized rows`, so the reconciliation lands somewhere visible instead of vanishing.
- A column whose items cannot sum to its total needs the remainder shown as its own row with a plain-English tooltip, never absorbed into the Total. "The names don't explain the whole move" is information the reader is entitled to.
- For a whole split N ways, round the whole and the first N−1 parts, then make the last part the remainder. Never round all N+1 independently.
- Self-UAT for any numeric surface means literally adding the rendered columns yourself before declaring it done. 8.16 was verified by checking that two numbers agreed in sign; it shipped with four more that didn't add up. Check every total on the page, not the one the user complained about.

**Applies to:** Lead Developer, Senior Quant — the Paper page and every table, tile row, or breakdown that shows components beside a total.

### 9.13 (2026-07-30) — A page must first answer "does this thing exist?"; an empty shell full of zeros is a lie, not a loading state

**What happened:** Joe opened `macrotilt.com/ticker/APPL` — a one-letter typo for AAPL — and got the complete ticker page: a `$0.00` headline with a green `▲ $0.00 (0.00%)`, an empty 5-year chart, twenty-three em-dashed stat tiles, an empty company overview and an empty news list. His read was "What is going on? Nothing for APPL?" — which is exactly the wrong conclusion to invite, because the truthful answer was never "we have no data for this company", it was "there is no such symbol." Nothing on the page ever asked whether the symbol existed. The header search box compounded it: pressing Enter with no matching suggestion navigates to the raw typed text, so any typo lands on a page that looks like a data outage.

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:** Any page keyed on a user-supplied identifier resolves that identifier *first* and renders an explicit not-found state when it doesn't resolve — before any of the per-field empty states get a chance to imply an outage. Concretely: (a) treat "every source finished loading and none of them carries this key" as not-found, and never treat a *failed* read as evidence of absence (an errored lookup falls through to the normal page — offline is not "doesn't exist"); (b) the not-found state names what was asked for, says plainly what the coverage boundary is, and offers the closest real matches as one click, so a typo costs a click instead of a bug report; (c) `?? 0` on a displayed price is a substituted number (4.4) — a covered symbol with no stored close shows an em-dash, never `$0.00`, and the change line hides rather than printing a fake `+0.00%`; (d) suggestion ranking is part of the fix, not decoration: plain edit distance puts micro-caps above household names (PAPL above AAPL for APPL, and MSFT off the list entirely for MFST, because a swapped pair costs 2 edits), so score letter-scrambles and blend a bounded market-cap prominence term, then verify the obvious typos by hand.

**Applies to:** Lead Developer, UX Designer — the ticker page today, and any future route that takes a symbol, ID, or slug from the URL or a free-text box.

**2026-10-29 — the same lie, in the loading state (outside audit, with JavaScript slowed and blocked):** the banner printed "S&P — 0 close" until the 4.9 MB history arrived, Home printed "No major releases scheduled in the next ten weeks" and "No note published yet" while their feeds were still in flight, and the ticker page printed "Div yield None", "None on file" and "No recent headlines on file" before its sources had answered. **Rule: loading is a neutral skeleton (`rd-skel`), never a sentence or a zero; failure is said plainly ("did not load — refresh"); an empty-state sentence prints only after the source has answered with nothing.** Test every page with its data requests held open and with them failing (`MODE=hang|fail`), not only with them fast.

### 9.14 (2026-07-30, same report) — A hard `max-width` on body copy inside a full-bleed card wastes most of the row

**What happened:** in the same message Joe added "can we please not wrap the text on the company overview, it wastes so much space." The company description was capped at `74ch` inside a ~1,450px card, so Apple's four-sentence profile ran as a narrow 500px column with two-thirds of the row empty beside it, pushing everything below it down the page.

**Rule:** A measure cap is a typographic default, not a layout decision — when body copy sits inside a card that is already width-constrained by the page grid, let it use the card. Check any `max-width: Nch` against the actual rendered card width at 1,600px before keeping it; if the cap is doing nothing but stranding whitespace, drop it. This applies to descriptions, methodology prose, and tooltip bodies inside cards, not to the site's genuinely full-bleed editorial columns where the cap is the point.

**Applies to:** UX Designer — every card that renders a paragraph.

### 9.15 (2026-07-30) — One holding's history is a fact about that holding, never about the book; a shared window is only for the numbers that genuinely need one

**What happened:** Joe built a ten-name portfolio on a since-retired page and reported "everything is blank." Beta was an em-dash on every row, expected return read "insufficient history" on every row, and the volatility column printed noise dressed as fact — MSFT at 59% against a true 28%, CIEN at 78% against 50%, SNDK at 164% against 107%. Nothing was down: the price API returned 1,254 clean adjusted closes for eight of the ten names.

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:**

1. A per-holding statistic — beta, volatility, its own history gate — is computed on that holding's OWN overlap with the benchmark. Never on an intersection that includes unrelated holdings. Adding or removing an unrelated row must not change a number on any other row; if it can, the alignment is wrong.
2. A shared window belongs only to the numbers that genuinely need one — a covariance matrix, a correlation grid, a portfolio NAV path. Compute that window over the names actually entering the calculation, AFTER the eligibility filter, so a name that is excluded cannot shorten the window for the names that are not.
3. Never run two windows of different length side by side without saying so. A two-month correlation printed beside 1.5-year risk statistics is the same defect in a smaller box; align the grid to the risk window or label both.
4. An exclusion is a fact the user is owed, and it names the holding, its actual value and the threshold — "SPCX · 33d of history · needs 252", plus a line naming what was dropped and confirming the rest is unaffected. A blanket status string repeated down a column is indistinguishable from an outage (4.4 governs the em-dash; this governs what sits next to it).
5. Truncation must never pass silently into a statistic. Annualizing 33 days is arithmetically valid and financially meaningless; if a window shrank because of an input, that is a reportable event, not a smaller number.

**Applies to:** Senior Quant and Lead Developer — every surface that aligns multiple time series before computing: the Paper sleeve statistics, backtest harnesses, the scanner's cross-sectional ranks, and any future multi-asset comparison.

### 9.16 (2026-08-18) — A drill-down is not a destination; opening a detail view is no reason to move the user to another page

**What happened:** Joe: *"If I click the headers on the home page it pops a modal, but also brings me to Macro Tab. I dont want that. I just want to stay on home page."* Every drill entry point on Home — the nine market-tape tiles and both engine gauges — was an `<a href="/macro?ind=…">`. Macro reads `?ind=` on mount and opens that indicator's detail. So one click did two things: navigated to a different page, and popped a modal over it. The modal was the part he asked for. The navigation was an implementation detail of *where the modal happened to live*, leaking into the product as a page change.

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:**

1. **A modal opens where the user is.** If a click's purpose is "show me more about this", the URL should not change. Reaching for a route to open an overlay means the overlay is in the wrong file — move the component, don't move the user.
2. **A shared UI shell lives in `components/`, not inside the first page that needed it.** A drill panel trapped in a page turns every other surface's link into a navigation.
3. **Don't render an affordance you cannot honour.** A tile with nothing behind it gets `cursor:default` and no hover lift, not a link to the nearest vaguely-related page. An index level is not an indicator and does not get a fake drill.
4. **Two hooks wanting one file is one request.** Before adding a second consumer of a large JSON artifact, check what the first one does — `no-cache` on both is a double download, and the browser cannot save you from it.
5. **A modifier class that only *overrides* must be authored after what it overrides.** `.t--static:hover` and `.t:hover` have identical specificity, so source order decides — and the first version put the modifier above the rule it was meant to beat. It compiled, it shipped, and the "non-interactive" tiles still lifted and turned gold under the cursor. Caught by hovering the real page, not by reading the diff: **a CSS override is not verified until you have seen the state it suppresses.**

**Applies to:** UX Designer + Lead Developer — every drill, tooltip-expand, and detail overlay on every page.

---


### 9.17 (2026-09-08) — Three typefaces, three tokens, one declaration site; and a family we declare but never load is a face nobody chose

**What happened:** Joe, on the Home cockpit: *"I thought we went over all the different font usages?! This looks ridiculous. Please can we fix this and mark a hard rule around fonts we use on the site? We need some consistency."*

We had gone over it — twice, in comments. `v13.css` opens with "three roles, no more". `tokens.css` recorded on 2026-07-08 that the display face had been unified. Neither was a check, so neither held. Measured on the live page on 2026-09-08:

| Token system | Where | Families it named |
|---|---|---|
| `--v13-f-ui / -num / -read` | `v13.css` | IBM Plex Sans / Mono / Serif |
| `--mt-font-ui / -display / -mono` | `tokens.css` | Inter / Geist / JetBrains Mono |
| `--sans` / `--serif` | `cream-system.css` | Geist / Instrument Serif |
| `--ch-serif` | `chrome-v12.css` | Instrument Serif |

Plus self-hosted Fraunces and Inter `@font-face` rules in `theme.css` and four `.woff2` files in `public/fonts/`.

**The worse half: the three families the pages actually asked for were never loaded.** `index.html` requested Instrument Serif and Geist — which almost nothing still used — and never requested IBM Plex at all. So every visitor without IBM Plex installed locally saw the whole site in system fallbacks: San Francisco for the UI, Iowan Old Style for the headlines, Menlo for the numbers. Three unrelated faces on one card, none of them chosen by us. That is what Joe was looking at.

**And the Home cockpit set prose in a number face.** `.v13.home-v12 .v` carried the mono token. `.v` is the value half of a Trade Idea key/value pair and is always a full English sentence, so "US Treasury bills, held as collateral against the futures margin — cash stays in bills while the short is on" rendered monospace at 600, beside a serif headline and a sans one.

**Rule:**

1. **Three roles, one family each, all IBM Plex.** `--mt-type-sans` for every control, label, chip and table cell; `--mt-type-serif` for editorial prose and the wordmark and nothing else; `--mt-type-mono` for numerals only. One superfamily so the three share a skeleton and read as one voice.
2. **A font family name is written in exactly one file** — `src/overhaul/styles/type.css`. Every other stylesheet and every JSX style object references a token. The old token names survive only as aliases onto the three; adding a new alias is not the fix, changing the code is.
3. **Declared means loaded.** Every family in `type.css` is requested by the single Google Fonts `<link>` in `index.html`, and that link requests nothing else. Declaring a face without loading it, or loading one nothing uses, is the same defect in two directions.
4. **Mono is for figures.** A monospace face on a sentence is a defect, not a style. Mark numbers with `.num`; never with a class that also catches prose.
5. **The rule is `scripts/check_fonts.mjs`, not this entry.** It fails the build on a family named outside `type.css`, a font token that is not one of the three, a bare generic fallback in a component, a declared-but-unloaded family, a stray self-hosted face, prose rendered in mono, and a fourth family appearing on screen. Per 7.15, `check_layout.mjs` — written for this same reason on 2026-09-01 and never wired to anything — now runs in the same workflow, `UI-STANDARDS-CHECK`.

**Applies to:** UX Designer on every sign-off; Lead Developer on every PR touching `src/` or `index.html`. See `docs/TYPOGRAPHY_STANDARD.md`.

**2026-10-28 — the faces changed, the rule did not.** Joe's approved "MacroTilt Redesign" canvas sets the serif to Newsreader, the sans to Inter and keeps IBM Plex Mono; the three roles, the three tokens, the one declaration site and the one `<link>` are exactly as above. The terminal pages (Macro Landscape, Paper Portfolio) add one scoped cut of the sans role — `.mt-terminal { --mt-type-sans: 'IBM Plex Sans Condensed' … }` on one line of `type.css` — and set their capitalised labels in mono, the way a terminal reads; `check_fonts.mjs` allows that one scoped line and treats a capitalised mono line inside a terminal root as a label. Sentence-case text on a terminal page is still prose and still sans.

### 9.18 (2026-09-08, hours after 9.17) — Six steps, three weights, no clamp(); same role declared together, or the two tiles drift apart

**What happened:** Joe, on the same page, the same day: *"Are you shitting me? The fonts are not fixed!!! They're all different fucking sizes! Why all different sizes, some bold, others not. Im lost on how you operate this way."*

He was right. 9.17 fixed WHICH typefaces and never touched the sizes, so nothing he was actually looking at changed. Measured on the live Home page: **14 distinct sizes, 8 of them off the declared six-step scale, and 4 weights** with no rule about which meant what.

Two tiles sat side by side in the same row doing the same job, and every matching part of them was different:

| role | Morning Brief | Trade Idea |
|---|---|---|
| eyebrow | 10 / 700 sans | 10 / 700 sans |
| headline | **19 / 400 serif** | **18 / 400 serif** |
| lead paragraph | **15 / 400 serif** | **13 / 400 sans** |
| body item | **18 / 400 serif** | **13.5 / 600 sans** |

The brief's bullets were rendering LARGER than the brief's own lead paragraph — the hierarchy was inverted inside one tile.

**Cause: two size systems, one partially overriding the other.** The v12 stylesheets (`cream-system.css` and the `*-v12.css` set) supplied arbitrary px and `clamp()` values, and `pages-v13.css` patched only some of them. Anything v13 had not explicitly patched kept a v12 number. `v13.css` had declared "SIX type steps. There is no seventh." in a comment since 2026-09-01, and 668 declarations ignored it.

**The 19px is the tell.** It came from `clamp(19px, 1.4vw, 24px)`. A viewport-derived size takes whatever the window happens to be, so it can never land on a step — those two headlines could not have matched at ANY window width. Every `clamp()` font-size is now gone from the overhaul.

**Rule:**

1. **Six steps (10, 11, 13, 15, 18, 26) and three weights (400 body and headlines, 600 emphasis and values, 700 uppercase labels).** 500 is gone; a number carries emphasis through the mono face and tabular figures, not through weight.
2. **No literal font-size and no `clamp()` font-size anywhere in `src/`** — CSS, JSX style objects, and CSS-in-JSX alike. Only `var(--v13-t1..t6)`.
3. **Same role, declared together.** Sibling tiles doing the same job have their matching parts in ONE rule — the ROLE PARITY block in `pages-v13.css` — never in two rules that happen to agree today. Add a tile by adding its class to the role it belongs to, never by giving it its own size.
4. **Pin what the markup did not choose.** `<small>`/`<sub>`/`<sup>` shrink by a browser default percentage and land between steps; the tape's "close" was rendering at 8.3px.
5. **`scripts/check_fonts.mjs` now fails on all of it** — a literal or `clamp()` size, a size token that is not a step, a weight outside the three, and any element that RENDERS off the scale on a real page. The one opt-out, `data-mono="code"`, lives in the markup where a reviewer sees it.
6. **Fix what the user is looking at, not the adjacent thing you understand better.** "The fonts look wrong" was about size and weight, and answering it with a typeface change spent his patience for no visible gain. Measure the surface he is pointing at BEFORE choosing what to change, and say what the measurement was.

**Applies to:** UX Designer on every sign-off; Lead Developer on every PR touching `src/` or `index.html`.

### 9.19 (2026-09-09) — A card header is a fixed 28px band; put a control cluster in it and the cluster lands on the row below

**What happened:** Joe, on a since-retired page: *"What in the fuck is going on on [this] page?"* — with a screenshot of the Holdings card in which the "Set all methods" segment, the "Add a stock or ETF" box and the table's own header row (`EXPECTED RETURN · 1 YEAR`) were all drawn on top of one another.

**Cause:** the v13 pass locked every card header on every page to `height: var(--v13-bar)` — 28px — which is right, because a title bar is a band. That page then put a ~40px control cluster inside that band on the Holdings card, a four-button segment plus benchmark chips on Growth of $10,000, and a three-line methodology sentence on Efficient frontier and Portfolio statistics. **A fixed-height flex box does not grow.** Its children overflow and paint over whatever follows, which here was the table header row.

**The rule: the header bar carries the title and nothing taller.** Controls get their own a toolbar row directly under the bar; a long explanatory sentence is a caption (a caption class), not a header item. And every card header is now `min-height`, not `height` — a band that grows is a spacing bug a reviewer can see, where a band that spills is a collision that reads as a broken page.

**The checker could not see it, because all three of its rules judge WIDTH.** Empty grid track, narrow text, short row — every one measures how far content reaches to the right, so a purely vertical collision was structurally invisible. `check_layout.mjs` gains **SPILLED BAR**: an in-flow child whose bottom clears its container's bottom by more than 4px, where the container draws a visible band. Per 9.19's own predecessor, it was proved by re-introducing the exact defect and watching it go red before the fix was screenshotted.

**Applies to:** UX Designer on every sign-off touching a card header; Lead Developer on every PR touching `src/overhaul/styles/`.

### 9.20 (2026-09-09, hours after 9.19) — A viewBox scales the type inside it; a chart must be drawn at its measured pixel width

**What happened:** Joe, on the same page, the same day, after 9.19 shipped: *"Thats all you fixed? You didnt look at the chart below. all the different sized fonts we're using?! It looks like a fucking kindergardener designed the page."*

He was right twice over. I fixed the collision he pointed at and never scrolled past it — and what was below was worse than the thing I fixed.

**Measured on the live signed-in page:**

| chart | canvas | stretched to | declared | **RENDERS AT** |
|---|---|---|---|---|
| Efficient frontier | 640 units | 1196px | 11px | **20.6px** |
| Growth of $10,000 | 940 units | 1220px | 11px | **14.3px** |
| Trade Idea (Home, Data) | 620 units | 738px | 10px | **11.9px** |
| Paper performance | 1000 units | 1300px | 12.5px | **16.3px** |

**A `viewBox` scales everything inside it, text included.** Every chart on the site drew onto a fixed user-unit canvas and was then stretched with `width: 100%`. So one CSS class, one tick-label class, rendered at 20.6px on one chart and 14.3px on the next — two sizes that exist on no step — *on the same page*. Stroke weights and dot radii were inflated by the same factors, which is the other half of why it read as crude: 4.5px markers drawn at 8.4px, a 2.4px curve at 4.5px.

**Rule: one SVG user unit = one CSS pixel.** A chart measures its container (`useChartWidth`, a ResizeObserver hook in `src/overhaul/lib/`) and uses that width as its viewBox width, with explicit `width`/`height` attributes and no stretching in CSS. Sizes inside a chart are then real, and `var(--v13-t*)` means what it says. `BigHistoryChart` had been doing this correctly since long before, with a comment saying so — the pattern existed and the other four charts ignored it.

**Why 9.18's checker passed all four.** `check_fonts.mjs` skipped `svg` entirely (SVG elements have no `offsetParent`, which its scan used as the visibility test), and the DECLARED size was a blameless 11px anyway. It now measures the **rendered** size — declared × (rendered width ÷ viewBox width) — and fails anything off the six steps. Proved by re-introducing a stretched canvas and watching it go red before the fix was screenshotted. The one opt-out is `data-type="mark"`, declared in the markup, for a logo whose letterforms are artwork.

**Two more, found by the same sweep and fixed:** That page's lede was 15px where every other page's is 13px (its own stylesheet landed after `pages-v13.css` in the bundle at equal specificity), and the holdings remove-× was the page's only 18px. Same role, one size.

**And the process rule, which is the real lesson: 9.19 was a fix to the top of one card, and I reported it as if the page were done.** Do not answer a screenshot with a patch to the thing inside the crop. Read the WHOLE surface — scroll it, measure it, screenshot it — and fix what is wrong on it before replying.

**Applies to:** UX Designer and Lead Developer on every PR touching a chart or a page the user has reported.



### 9.21 (2026-09-10) — A row that truncates hides in proportion to how much there is to see; and a "see all" link must land on the thing it names

**What happened:** Joe: *"How is FOMC meeting not on the upcoming Data Calendar on the home page?"* It was in the feed. The tile joined each day's releases into one string inside a nowrap / ellipsis cell, and on 2026-09-16 — three releases — that read "Retail sales · Import & export prices · Fed decisi…". The one release the whole week is about was the part cut off, because it was last by time of day. Truncation hides MORE on exactly the days with more to see, which is backwards for a calendar. The same tile's "All 101 releases →" link went to the Macro page, which has never carried a release calendar; and every row linked there too — Joe: *"It should open a modal that shows a chart of historical readings vs. expectations. Its so lazy what we have set up."*

**Rule:**

1. **No `text-overflow: ellipsis` on a list of things.** A cell that holds several items wraps or shortens each item; it never drops the last ones. If a container cannot fit its list, the container is the wrong shape.
2. **Within a day, importance leads, not clock time.** Sort tier first; a 2:00 PM decision is not the third thing on its line.
3. **Every item on a list carries its own stamp.** One time for a whole row stamps a 2:00 PM decision "8:30 AM".
4. **A "see all" link lands on the thing it names, in place.** If the destination does not exist, build the list where the reader is (9.16) — never point at the nearest page and hope.
5. **A release is a thing to read about, not a link.** The detail is the last three years of the headline number the desk trades on release, plus a nowcast where a free, public, NAMED forecaster covers it (Cleveland Fed, Atlanta Fed GDPNow, fed funds futures). Nothing is labelled "expectations" or "consensus": the June 2026 no-paid-vendor decision stands, and a forecast always names its author. Actual prints are the current FRED vintage, and the chart's source line says so.

**Applies to:** UX Designer + Lead Developer on every list, calendar, and "see all" affordance; Senior Quant + Data Steward on the release-history feed.

**2026-10-29 — again:** Home's "See the track record →" went to Macro Landscape, which has no track-record section — the record is a pop-up behind "See it against the market". It now opens the same component (`components/EngineTrackRecord.jsx`) in place on Home (9.16), and `/macro#track-record` opens it directly.

### 9.22 (2026-10-01) — Visual feedback is systemic. Change the token, not the component; list every page affected. Never hard-code a style value in a component.

**What happened:** Joe's standing complaint — the same visual defect reported on page after page — had one mechanism: the site had two competing token systems and 2,100+ raw style values (217 distinct colours, 48 shadows, 24 radii, 53 spacings) written straight into component stylesheets and inline JSX styles, so fixing a colour on one page fixed one page. PR 1 of the 2026-10-01 restyle moved every colour, font size, weight, spacing, radius, shadow and duration into ONE file, `src/overhaul/styles/tokens.css`, with every colour token declared for light and dark, and every page rendering pixel-identical before and after.

**Rule (Joe, verbatim):** *"Visual feedback is systemic. When Joe flags one visual issue, change the token, not the component, and list every page affected. Never hard-code a style value in a component."* Concretely: a colour, size, weight, spacing, radius, shadow or duration in a component (CSS, JSX style object, CSS-in-JSX) is a defect; it is a `var(--…)` from `tokens.css` or it does not ship. A fix to a visual issue edits the token and the reply to Joe names every page that token touches. Two things cannot be tokens: a third-party widget's own config (the TradingView embed) and canvas paint used for the bug-report screenshot — both are listed in `tokens.css`'s header, nothing else is exempt.

**Also learned, so nobody repeats it:** a custom property resolves on the element that DECLARES it, not where it is used. A shadow token on `:root` that references a scoped token (`--gold-deep` lives on `.home-v12`) resolves to nothing. Tokens that reference scoped tokens are declared on every scope root (`:root, .mt-overhaul, .v13, .home-v12, …`) so the innermost declaration wins with the reference in reach. And equal-specificity custom-property blocks moved between files keep their BUNDLE order, or the Data page loses 32px of padding and nobody knows why until the pixel diff says so.

**2026-10-28 addendum (redesign, same evening) — a skin is a token repoint, and "light and dark on every page" is a standing rule.** The redesign shipped Home on an editorial skin and Macro Landscape / Paper Portfolio on a terminal skin with no light theme, and left every other page on the Liquid Glass look. Joe, twenty minutes after it went live: *"please tell me you didnt kill light mode on all pages excep the home page?"*, *"i need light and dark on every page."*, *"Please harmonize all pages!!! Scorecard too!"*, *"We need a full blown sweep of the site."* Three rules from it: (1) every skin has a light AND a dark palette in `tokens.css`, and the theme toggle is on every page — a page that ignores the toggle is a defect; (2) a new look is applied to the WHOLE site in the same change, pages and pop-ups — because the older pages all resolve through one token family (`--v13-*` → `--lg-*`), a new skin is a block that repoints that family under the skin's `data-skin` attribute, not a page-by-page rewrite; (3) the sweep that proves it opens every page AND every pop-up (brief, trade note, release calendar, indicator drill, track record, ticker details, scorecard notes, column menus, tooltips) at 1440 and 390 in both themes before the publish — the pages alone are not the site.

**Applies to:** UX Designer and Lead Developer, every change to a stylesheet or component.

### 9.23 (2026-10-01) — Every UI change is verified at 390, 820 and 1440 wide, in light and dark, before the PR is opened. A mobile failure blocks the PR.

**What happened:** The Macro page scrolled sideways on a phone (two dials' end labels ran to 460px on a 390px screen), the Home tiles stacked in the wrong order, and 40+ controls were under 44px — none of it caught, because every check ran at one desktop width in one theme. 9.7 already said "every new multi-column layout ships with a 390px check"; it was a prompt, not a check (7.15).

**Rule (Joe, verbatim):** *"Every UI change is verified at 390, 820 and 1440 wide, in light and dark, before the PR is opened. A mobile failure blocks the PR."* The check that enforces it is `scripts/check_rendered_dom.mjs` (RENDERED-DOM-SMOKE): it renders every public page at 390px in both themes and fails on horizontal scroll or any element overflowing the viewport; it runs on every frontend PR against the PR's own build and can be pointed at any URL (`BASE_URL`). At 390: no horizontal scroll, nothing cut off, tap targets at least 44px (`--mt-tap`), body text at least 14px, nav reachable, Home tiles in the order engine · brief · trade idea · upcoming data. The six screenshots per page (3 widths × 2 themes) are taken BEFORE and AFTER and diffed; a difference nobody intended is a bug.

**Applies to:** Lead Developer on every PR touching `src/`; UX Designer signs off on the phone screenshots, not only the desktop ones.

### 9.24 (2026-10-01) — A screenshot pass is not a UAT. Review every page at full size, both themes, every modal / drill / sheet / toggle, on settled frames.

**What happened:** PR 2 (Liquid Glass) was "verified" from 14-page contact sheets scaled to thumbnails. At full size: Methodology sections had no inner padding (text flush to the glass edge) and a giant ghost number, the Data page's lineage lines were hidden behind columns that had been turned into cards and its tiles had gone pill-shaped, the contents rail and the Data detail panel had lost `position: sticky` to the card rule's `position: relative`, the modal veil had been remapped to an OPAQUE colour (the alpha-primitive remap collapsed every `--c-xxxxxx-aNN` onto a solid palette colour), an opened Home headline spilled out of its tile, and the Macro tiles painted square mid-animation because a transform on a backdrop-filtered card makes Chrome/Safari drop the rounded clip for the whole animation. Joe found three of these in a minute on the live site.

**Rules:**
1. UAT means: every page at 1440 / 820 / 390, light and dark, viewed at 1:1 (crop the full-page capture into viewport-sized frames and read each one), AND every interaction exercised in the browser — each modal, drill, nav sheet, theme toggle, tile selection, expand/collapse — with a screenshot of the settled state. Thumbnails only show that a page rendered.
2. Capture after animations settle (or with animations frozen) AND once mid-animation; a glass card with `backdrop-filter` must never animate or hover with a `transform` — opacity and shadow only.
3. Page-polish rules must be written at the page-root specificity (`.v13.home-v12.<page>`), because `pages-v13.css` declares its rules at that weight and anything lighter silently loses.
4. Alpha primitives keep their alpha when remapped: a veil, scrim or shadow token becomes `rgba(ink, A)` / `rgba(white, A)`, never a solid palette colour.
5. A sticky element (TOC rail, detail panel) that is also a glass card needs `position: sticky` restated after the card rule.

*Dated 2026-10-30 — the live pass after the Muse publish found what the preview pass missed.* The track-record table clipped inside its pop-up at 390 ("no material difference" read "no ma"), the Paper holdings title cut to an ellipsis in the desktop terminal skin, clearing the search box and typing a ticker then Enter did nothing, a pre-launch month still printed "AUG 0.0%", and the ticker hero said "Loading…" over a column of dashes. Each sat in a pop-up, a skin, a loading frame or a typing sequence the pass never exercised. Rule 1 means: open every pop-up at 390, read the desktop terminal skin at 1:1, capture one frame while data is still loading, and drive the search box the way a person types (clear, retype, Enter at once).

**Applies to:** Lead Developer before every "done"; UX Designer's sign-off is on the full-size frames and the interaction shots, not the sheet.

### 9.25 (2026-10-13) — A one-word fix is not a redesign; tiles bottom-align; retired concepts are deleted from every page they still haunt; the preview link goes to Joe first.

**What happened:** Joe asked for a fresh-eyes review of the ticker page. The first response shipped a one-word fix ("Equity" → industry) to a pull request and asked him to merge it, then added a "Trader Card" that left the hero's left column empty. Joe: "you're proposing to fix the page by changing one word? … Redesign the page, show me a preview, and I'll tell you if it's right before you do anything to the live site." The page still read "Other names the scanner liked" two months after the scanner pages were retired, buried six headlines in a tab at the bottom, and had a scanner box top-right that said "Not in a scan" for 99% of names. The rebuilt cockpit (dense tape · chart beside Performance / Technicals / Risk · News beside Company) was accepted on the third preview, after two more notes: no duplicate rows, and no tile ending above its neighbour.

**Rules:**
1. When Joe asks for a review of a page, the deliverable is a rebuilt page on a preview link, benchmarked against the best stock-page layouts a trader uses daily — not a list of recommendations and not a minimal fix. Build it, screenshot it at 1440 / 390 and in dark, send the images AND the preview link, and wait for his verdict before merging.
2. A retired concept (here: the scanner) is deleted from every page that still references it — pills, headers, "related names", drill-downs, tab labels — the same day it is retired. Grep the live pages for the concept's name before calling a retirement done.
   *2026-10-22 — again:* the Methodology page still described a "macro regime map" (and a category filter) that the Macro Landscape page had not shown for months; found only because the tile redesign (#1839) forced §01 to be rewritten. The Methodology page is one of the pages to grep.
3. Tiles that share a row end on the same line. A chart beside a stack of panels is sized to the stack (measure the body and draw the chart to that height), never to a fixed number. Asymmetric tiles with blank page space below one of them are a defect.
4. The same statistic appears once above the fold: if the tape shows it, the panel does not repeat it.
5. Tooltips sit on an opaque surface (`--mt-tip-bg` / `--mt-tip-line`); a glass surface is unreadable over content.

**Applies to:** UX Designer (lead), Lead Developer.

### 9.42 (2026-11-26, health sweep) — A search by symbol is not a search for the company; and an empty cell or a loading panel never reads as a fact

**What happened:** Reading the stock pages on Thanksgiving morning: (1) LUNR's News panel was six option-contract quote pages out of ten ("LUNR261127P00013500 Interactive Stock Chart | LUNR Nov 2026 13.500 put Stock") plus "LunR Royalties", a different company; DE's held "Électricité De Strasbourg", "Verve Group (VRV.DE)" and "Globant (2G2.DE)"; KO's "Coca Cola Femsa (KOF)"; ON, ALL and T were almost wholly other stories ("all-stock deal", "Stock Market's Pain"). The feed searches the symbol as plain text, and since 2026-11-05 it no longer passes the company name. (2) On a slow load the Risk panel of a stock with ten years of history read "n/a · since — listing · 0 sessions" — the empty history was taken for a stock listed today. (3) SPCX's header printed "Space Exploration Technologies Corp. Class A Common Stock" over three lines while the Watchlist row that links to it says "Space Exploration Technologies". (4) The Watchlist printed a bare "—" under Next earnings for all six names and under Next ex-dividend for Apple, and KO's day move as a red "-0.0%". (5) The Macro positioning rows printed "—" where the side is NEUTRAL. (6) On Thanksgiving the home page listed Dec 1-8 under "This Week's Data".

**Fix:** `lib/newsRelevance.js` keeps a headline only if it prints the symbol exactly (not inside another listing) or names the company, and drops option-contract pages and headlines that tag only another listing; applied to the live feed and the stored rows. An empty history is not a recent listing (`riskStats`), and the Risk rows show a skeleton while it loads. The stock header shows `shortName()` with the registered name as its tooltip. The Watchlist says "not announced", "not declared" or "no dividend"; a move that rounds to zero prints "0.0%" in neither colour. Positioning rows read NEUTRAL. The home list is headed "The Week Ahead" once it runs into next week. Methodology updated for all four.

**Rule:** (1) A free-text search by symbol is checked for relevance before it is shown: one-, two- and common-word symbols (DE, KO, ON, ALL, T, F, V) are the test cases. (2) A figure that cannot exist yet because data is still loading shows a skeleton, never the sentence for a figure that cannot exist at all. (3) The same company is named the same way on every surface that links to it. (4) A number that rounds to zero is printed and coloured as zero.

### 9.44 (2026-12-02, health sweep) — One helper names a company everywhere; a registered name in capitals is not the company's name

**What happened:** The Dec 1 rebalance brought PAYC and kept RNG; the Paper holdings printed "PAYCOM SOFTWARE" and "RINGCENTRAL" in capitals beside "Halozyme Therapeutics" and "DocuSign". About 280 of 14,000 names in the vendor's reference table are registered in capitals (HubSpot, Prologis, Marriott Vacations). The Paper page also kept its own copy of `shortName()`, which never got the 11-25 "S.A.B. de C.V." fix.

**Fix:** the shared `lib/shortName.js` sets an all-capitals name in title case (short or vowel-less words stay as acronyms: AMD, TMS, USCF); the Paper page imports the shared helper instead of its own copy.

**Rule:** (1) A display rule lives in one helper; a page-local copy of it is a fork that misses every later fix — grep for the function name before fixing one surface. (2) Read the vendor's text as a reader would: capitals, boilerplate and legal suffixes are the vendor's, not the company's.

### 9.45 (2026-12-04, health sweep) — A chart's colour is a claim about the move it draws; and title case is not a company's spelling

**What happened:** (1) Every stock page coloured its price chart by the LAST SESSION's change: Apple's 1-year chart, +22% beside "+22.1%" in the Performance table, was drawn red because Thursday closed −1.2%; LUNR's 1-year (+10.2%) red for a −0.3% day. A reader looking at a red line beside a green 1-year number sees a contradiction. (2) The 12-02 fix (9.44) set names filed in capitals in title case, so the Paper holdings read "Ringcentral" — the same shape would print "Hubspot", "Abbvie", "Servicenow", "Cbre", "Epam".

**Fix:** `TickerPage` colours the line by the selected window — last point against first (falls back to the day's move only when there is no window). `shortName()` carries a short `BRAND_CASE` list for the capital-filed names whose spelling title case cannot recover (RingCentral, HubSpot, AbbVie, ServiceNow, DocuSign, PayPal, CBRE, EPAM, CACI, HEICO, STAG, RELX, QIAGEN, MPLX …). Methodology (Watchlist section, stock-page notes) says both.

**Rule:** (1) A colour that means up/down describes the number it sits next to; a chart's colour describes the chart's own window. (2) A casing rule is checked against the largest names it touches (`select name from ticker_reference where name !~ '[a-z]' order by market cap`) before it ships, not only the name that prompted it.

**Applies to:** Lead Developer, UX Designer — every chart accent and every display-name rule.

### 9.46 (2026-12-07, health sweep) — A rule fixed on one surface is checked on every formatter that prints the same kind of number; and a label says what the code computes

**What happened:** Reading the stock pages on Monday morning: (1) every stock page's Performance panel printed the S&P 500's 1-week change as a red "-0.0%" (SPY 728.08 on Dec 4 against 728.32 on Nov 27). 9.42 rule 4 fixed this on the Watchlist on 2026-11-26; the stock page has its own `fmtPct`/`toneOf` and never got it. (2) The same panel was headed "total return · vs S&P 500" while the code divides closes (dividends not added back) and Methodology says price changes. (3) The Bitcoin pop-up on the market tape printed its level under the close button ("47,757" with the × over the last digit); the 2026-11-09 clearance rule covered `.ind-detail` headers only, and the index pop-up (S&P, Nasdaq, Dow, Russell, Nikkei, DAX, Bitcoin) has its own header. (4) Valaris (VAL), which last traded on Nov 30, read "AFTER HOURS $78.14 0.00%" on Monday Dec 7: the stock page named the quote by its time of day without asking which day.

**Fix:** `TickerPage` prints a change that rounds to zero as "0.0%" in neither colour; the panel reads "price return"; a quote from before SPY's latest session is labelled "Last trade <date>". `IndexDrillModal`'s header carries `idx-detail-head` with right padding clear of the ×. Methodology (Watchlist columns) says both return rules apply to the stock pages. Checked on the build at 1560, 1440 and 390, light and dark: AAPL/SPCX/VAL panels, and the Bitcoin, S&P and Nasdaq pop-ups (no text box intersects the ×).

**Rule:** (1) When a display rule is fixed, grep every formatter that prints the same kind of number (`fmtPct`, `toneOf`, `signed`) and fix them in the same change — 9.44 rule 1 applies to formatters, not only to names. (2) A panel label ("total return", "live", "after hours") is checked against the code that fills the panel. (3) A pop-up's close control is checked against every pop-up component, not one. (4) Known, not changed: on Monday Dec 7 the 2Y/10Y/30Y/2s10s tiles still read Thursday's close because neither Treasury.gov nor FRED had published Friday Dec 4 by 11:00Z (the tiles say "Thu close"); the next refresh picks the day up when either source publishes.

### 9.47 (2026-12-07, weekly check) — Two pages that count the same thing call one helper; a cron that matters has a second scheduler; and a review names the close it was judged on

**What happened (weekly check, Mon Dec 7):** (1) The Data page counted 23 outside sources; the Methodology vendor table listed about fifty rows straight from the manifest's free-text vendor strings — "FRED (DFF - PCEPILFE YoY)", a "TBD (Bloomberg or paid feed …)" placeholder (the `fra_ois` row), "n/a (manual SQL)", job and script names — and marked FINRA and ZeroHedge "Paid" where the Data page says free. (2) Rates and credit read "Thu close" all Monday: GitHub never ran the 10:00, 14:15 or 15:15 UTC INDICATOR-REFRESH crons, so Friday's HY/IG OAS (on FRED by mid-morning) waited for the evening; only the 11:05 pg_cron backup fired. Treasury.gov and FRED had not published Friday's curve either, which no rerun can fix. (3) The Scorecard said "As of December 4 close" beside "Last review: Weakened · Dec 7" — a pre-open review judged on Friday's marks, with nothing saying so. (4) The banner's pause button carried `aria-pressed` and an action label at once, so a paused banner announced "Play the banner, pressed". (5) Searching "BTC" or "gold" listed only stocks and funds; the banner's own instruments were unreachable from the search. (6) The engine track-record table read "1.5% shallower" for a gap in percentage points, and an episode where the engine fell further would have read "no material difference".

**Fix:** `lib/vendors.js` holds the vendor grouping; the Data page and the Methodology table both call it (23 rows, same names, same cost column, feed counts, real pages only); `fra_ois` names FRED's SOFR − DFF proxy. pg_cron backups at 15:30 and 22:40 UTC dispatch INDICATOR-REFRESH (migration 20261207); the run dispatched at 16:12 UTC put Friday's OAS on the tape. The Last review cell adds "on the Dec 4 close" under the verdict when the review predates its marks; Scorecard and Methodology copy say so. The pause control drops `aria-pressed`, takes a matching tooltip, and reads "Keep the banner paused" while a pointer holds it. The search lists banner instruments by name or common alias (Bitcoin/BTC, gold, oil, 10Y …) after an exact stock symbol; a pick opens the tile's pop-up. The track record says "points shallower/deeper".

**Rule:** (1) Before writing a count or a grouping on a page, grep for the page that already shows it and call its helper. (2) Every schedule a page's freshness depends on has a pg_cron twin on the other scheduler — GitHub drops crons without telling anyone. (3) A dated verdict shown next to an "as of" names the data date when the two differ. (4) A toggle is either a pressed-state button or an action label, never both. (5) A difference between two percentages is in points.

### 9.48 (2026-12-08, health sweep) — A row's date is the session it describes, never the clock of the machine that wrote it; and a watcher of a dead vendor is deleted with its job

**What happened:** V5_SCAN_DAILY went red at 07:21Z on a database read timeout. Reading the run list before theorising showed the real fault: GitHub has been firing the 21:00/22:00 UTC schedule hours late every day (after midnight UTC on every run since at least Nov 18; on Dec 2 and Dec 3 even before the US close), and the scan stamped its rows with `date -u`. So Monday's scan sat in `signal_intel_v5_daily` as "2026-12-08" before Tuesday had opened, Friday's as a Saturday, and every label in between was a day ahead of the closes it scored. The 07:21 fire was the second schedule entry re-running a scan the 06:56 fire had already landed. In the same sweep TICKER_EVENTS_3X_WEEKDAYS went red on its idempotency gate: its only source is Unusual Whales (lapsed 2026-08-12), `ticker_events` has held zero rows since, its health row was retired in August — yet the workflow, its failure alert and PIPELINE-FRESHNESS-WATCHDOG's re-dispatch of it all kept running.

**Fix:** `scripts/last_session_date.py` returns the last completed NYSE session in New York (weekday, not a holiday, at or past 16:15 ET, else step back). V5_SCAN_DAILY passes it as `--scan-date`, skips a scheduled fire whose session already has 1,000+ rows, and V5_SCAN_SAFETY_NET checks the same session. The 3,109 rows stamped 2026-12-08 were relabelled 2026-12-07 (no rows held that date). Older labels were left as they are. TICKER_EVENTS_3X_WEEKDAYS is deleted; it is removed from WORKFLOW_FAILURE_ALERT and from the freshness watchdog's dispatch list.

**Rule:** (1) Any producer that writes "one row per session" derives the session from the exchange calendar in New York time, never from `date -u` or `now()`. A cron line is a wish, not a clock: GitHub has fired these schedules up to fourteen hours late. (2) Every job with two schedule entries (EDT and EST, or a backup) checks whether its output already landed before it does the work. (3) When a vendor is cut off, retire every part that touches it in one change: the job, its health row, its failure alert and anything that re-dispatches it. Retiring only the health row leaves a job that runs every day, writes nothing and eventually goes red.

### 9.49 (2026-12-09, health sweep) — 9.48 again, on the paper book: a late "after-close" job that takes the clock's date files a row for a session that has not opened

**What happened:** At 6 AM on Wed Dec 9 /paper read "PRE-MARKET PRICES · 12:36 AM ET", 71 daily marks, and a Day column of SPY −0.53%, QQQ −1.07% beside a market tape showing Tuesday's S&P +0.48%. QT-EOD-DAILY's 21:10 UTC GitHub schedule had started at 05:36 UTC (it started at 02:51Z on Dec 5 and 07:04Z on Dec 8 too). `eod.py` takes the New York calendar date as the session, so after midnight it filed an "after-close" snapshot for Wednesday — a session that had not opened — from overnight marks, and the risk step filed a Wednesday risk row from it ("off peak −0.36%"). The 21:40 UTC pg_cron run overwrote each such row the next evening, so every morning the page carried a fake row and every evening it looked right. The same late start in QT-BRAKE-DAILY filed brake readings under the runner's UTC date: Friday's MOVE reading as Saturday Dec 5, and one MOVE close as two "consecutive" days whenever the on-time pg_cron run and a late GitHub run fell either side of midnight UTC. The brake sells the whole book after two consecutive readings above 0.95, so one stressed MOVE print could have tripped it.

**Fix:** `eod.py` takes no after-close snapshot before 16:00 New York (the session's row belongs to the 10-minute live sync; the previous close was already taken that evening). `brake.py` dates a reading by the MOVE close it reads, so a second run on the same close finds its row and does nothing new. Migration 20261209 removes the two pre-open Dec 9 rows. Older brake rows keep their labels.

**Rule:** 9.48 rule 1 applies to every job that writes "one row per session", including snapshot jobs that read a live account: the row is dated by the session the data describes, and a run that cannot see that session's data (before the close, or long after it) writes nothing. Grep for `date.today()`, `datetime.now(...).date()` and `date -u` in every scheduled job, not only the one that broke.

**Applies to:** Lead Developer — QT-EOD, QT-BRAKE and every scheduled writer.

### 9.50 (2026-12-09, health sweep) — One aborted read is not "no price": retry before printing a dash

**What happened:** On one of six signed-in renders of /ticker/AAPL (1560px, light) the header printed "—" for the price, the day move, the 52-week range, the previous close and the chart header, while the pre-market quote, the day range and the volume beside them were filled in. The same page at five other sizes, and 36 later loads, showed $354.05. Every signed-in load logs supabase-js's warning that its auth lock "was not released within 5000ms"; the next request then steals the lock and the request holding it is aborted ("Lock broken by another request with the 'steal' option" was caught on another render in the same sweep). `useTickerEodPrice` and `useTickerEodHistory` treated one failed read as final, so a stock with a good close on file read as having none until the visitor reloaded.

**Fix:** `src/lib/retryRead.js` runs a read up to three times (pauses of 0.7s and 1.8s); both hooks use it for every `prices_eod` read. Checked on the build by aborting the first two AAPL `prices_eod` requests: the page filled in at 1440 light and 390 dark.

**Rule:** (1) A read that can fail on something transient (a lock, a timeout, a dropped connection) is retried before the page shows a number as missing. (2) The sweep compares the same page across all its renders: one render out of six with dashes is a fault, not noise. Open: the orphaned auth lock itself (something holds it for 5 seconds on every signed-in load) is not yet traced.

### 9.51 (2026-12-10, health sweep) — 9.50 again, on the paper book and the header: every signed-in read retries; and an evening value that moves overnight is a splice only if the contract changed

**What happened:** (1) With several MacroTilt pages opening at once in one browser, /paper at 390px printed "The book could not be loaded (AbortError: Lock broken by another request with the 'steal' option.). Refresh to retry." and the header sat on "Checking feeds…" on seven of the other renders. 9.50 had put `retryRead` on the two stock-page price hooks only; the paper book's loader and the freshness hook behind the header still treated one aborted read as final (the book until its 60-second poll, the header for a full minute). Single-tab loads were clean 10 of 10, four tabs clean three times — it takes a burst of tabs, which is what restoring a browser session does. (2) The evening-tape value check (4.63 rule 2) flagged gold −1.5%, platinum −1.6%, natural gas −0.8%, diesel −0.7% between the Dec 9 22:15Z file and the morning file. Not a splice: GC=F, PL=F, NG=F and HO=F were the same contract (GCG27, PLF27, NGF27, HOF27) in both. Dec 9 was an FOMC day; the statement at 14:00 ET came after the metals settled (13:30) and gold ran to 3,858 by 17:00 ET. The evening pass stored the last trade, the overnight pass the settlement (3,801.8).

**Fix:** the /paper loader runs through `retryRead` (and now also fails on a `qt_nav_daily` error instead of drawing an empty book); `useFreshness.fetchRows` retries `pipeline_health` before giving up. Checked on the build with the first two `qt_nav_daily` and `pipeline_health` requests aborted: /paper filled in and the header read "1 feed stale" at 1440 light and 390 dark.

**Rule:** (1) 9.50 rule 1 covers every signed-in read on every page, not only the one that broke — grep for `supabase.from(` in a hook or loader that sets an error or a "loading" state, and route it through `retryRead`. (2) Before calling an evening/morning futures difference a splice, check the contract: same contract and a known event after the settlement time (FOMC, a data release, an OPEC headline) means last trade against settlement, which the morning pass corrects by design.

**Applies to:** Lead Developer — every page that reads Supabase while signed in, and the sweep's evening-tape value check.

### 9.52 (2026-12-10, health sweep) — A price axis never goes below zero

**What happened:** /ticker/AAPL on the Max window printed "$-35.73" as the bottom label of the price axis. `BigHistoryChart` pads the y-range by 10% on both sides; over thirty years of split-adjusted closes the low is about $0.10 and the range about $360, so the padding pushed the axis 36 dollars below zero. Every stock with a long history did the same on Max and often on 5Y. No overflow scan or date check could see it; it took reading the axis.

**Fix:** when a series never goes below zero, the padded floor is clamped at zero; series that do go negative (the 2-10 spread, real yields) keep their full padding. Checked on the build: AAPL Max reads $0.00 to $394.38 at 1440 light and 390 dark with volume and RSI on; the 2-10 spread drill still runs to −148.

**Rule:** an axis is a claim about what values are possible. Padding is for breathing room, never for inventing a negative price, yield or count. When reading a chart, read its axis labels, not only the line.

**Applies to:** every chart component; the sweep reads axis labels on the Max window of at least one long-history stock.

### 9.53 (2026-12-11, health sweep) — A table that scrolls on a phone must show a figure before the scroll; an edge scan that stops at the scroller misses it

**What happened:** On Methodology at 390px the crash-brake study table (Feb 2017 – Sep 2026, five rules by eight figures) put its widest label on one line, so the label column alone was 418px inside a 308px card. A reader saw five row names, no numbers, and the live rule's label cut mid-word ("below 0.8("), with nothing to say the card scrolls. The sweep's overflow scan stays quiet on it, because the wrapper is a legitimate horizontal scroller; only the leaf-past-the-viewport check and a look at the screenshot caught it.

**Fix:** the table carries `me-brake`; under 640px its label column is capped at 132px, wraps, and stays pinned while the figures scroll beside it; figures never wrap. Desktop is unchanged. Checked on the build at 390 light and dark (scrolled and unscrolled) and 1440.

**Rule:** (1) A table that scrolls inside a phone card shows its label column and at least one figure column before any scroll; a long label wraps, it never sets the column width. (2) The sweep reads leaf-past-viewport hits inside scrollers too, then looks at the card: a scroller that hides every number is a red even though nothing overflows the page.

**Applies to:** every table on a phone; the weekday sweep's DOM scan.

### 9.54 (2026-12-11, health sweep) — 0.11 again, inside a pop-up: a chart's start year is the shortest series it joins, so check what it joins

**What happened:** The engine track record (Home "See the track record", Macro Landscape "See it against the market") read "The line is the S&P 500 on a log scale since 2006" directly above a drawdown table titled "full backtest window, 1986 onward". Nobody typed 2006: the chart walks the live engine history (from November 2003, when the MOVE record allows a five-year rank) and keeps only weeks the site's S&P series covers — and that series is fetched from `START = "2006-01-01"` in `fetch_history.py`, the cutoff 0.11 forbids. The year was computed, so a grep for a hard-coded 2006 never finds it.

**Fix:** the chart now runs from 1986 on the same backtest file its table reads: before the index series begins, the line is the backtest's S&P 500 (dividends included) scaled to join the index at its first week, and each week takes the live engine's state where the live history has one, else the backtest's replay. The lede says both in plain words. A 40-year axis is labelled every five years (every three ran the years together at 390). Checked on the build at 1440 and 390.

**Rule:** (1) Any start year printed from data is the start of the SHORTEST series in the join; when it reads 2006, trace it to `START` in `fetch_history.py` before accepting it. (2) Open: `fetch_history.py` (repo root, outside the ops-code-commit allowlist) still fetches ^GSPC, ^IXIC and ^DJI from 2006, so the index drills' Max window stops there; the next session that can push the root file moves those three to their full Yahoo history.

**Applies to:** every chart and caption that prints a start year; Lead Developer.

**2026-12-22 addendum (health sweep) — the Home engine tile still said it.** Under "The Engine · Today's Regime" the Home page read "Bond volatility called S&P 500 drawdowns better than fifteen other stress gauges since 2006" — a hard-coded year, typed into the copy, that 0.11 forbids and that 9.54's fix (which only touched the track-record pop-up) never reached. The comparison behind the sentence is not recorded anywhere in the repo, so no true start year can be printed in its place; the sentence now ends "…fifteen other stress gauges we tested." Rule: when a 2006 is removed from one surface, grep every page for the same sentence or claim (`since 2006`, `from 2006`) in the same change. The two remaining mentions (Methodology shock scenarios and the Paper Portfolio VIX-to-40 tip) describe a measurement really taken on the site's 2006-onward S&P series; they go when `fetch_history.py` fetches the full index history (9.54 rule 2).

### 9.55 (2026-12-14, health sweep) — A quote older than the close on the page is not shown; a fractional volume is rounded

**What happened:** /ticker/CCRP (a bond fund that trades a few shares a day) read "Last trade Nov 6 $18.96 +0.08%" under its Dec 11 close, and "avg 735.737" under Volume. 9.39 named an old quote by its own day but still printed it, with the headline's Dec 11 move beside it; and the vendor's volumes carry fractions, which `fmtVol` printed as they came for anything under 1,000.

**Fix:** with the market closed, a quote whose New York day is before the close the page shows is dropped and the line reads "close Dec 11 · prev 18.94"; `fmtVol` rounds to whole shares. Checked on the build at 1440 light and 390 navy (CCRP), and that SPCX and AAPL still show their pre-market quotes.

**Rule:** a secondary figure is shown only if it is newer than the headline it sits under; and a count is printed as a whole number.

### 9.56 (2026-12-17, health sweep) — A phone rule written for figures must not govern sentences; and copy that counts rows is counted again when a row is added

**What happened:** On Methodology at 390px the job schedule and the source table held every cell to one line, so "What it does" ran about 1,800px wide and had to be read sideways. The paragraph above it said "Three jobs run in sequence" over five rows, the Midday Update was given as 12:15 pm (it posts about 11:40), and the August book's record was said to be on the Paper Portfolio page, which no longer shows it. On stock pages a small stock dividend printed as "66.0647-for-65.0647", and a company paying on no fixed schedule had several "one-time" dividends. In the index pop-ups the observation count sat inside the range buttons.

**Fix:** those two tables wrap on a phone; the copy matches the site; "1.5% stock dividend" and "irregular"; the count sits beside the buttons, as in the indicator pop-up. Checked at 1560 and 390, light and dark.

**Also fixed:** the release calendar now has the Federal Reserve's 2027 dates for industrial production and the Chicago Fed's for its activity index, read from their own schedules. The Empire State, Philadelphia Fed, Michigan and consumer credit dates for 2027 were not published on pages we could read on this date.

**Rule:** (1) `white-space: nowrap` on table cells is for figures; a column of prose wraps. (2) Text never states a count of the rows under it. (3) A vendor's raw ratio or code is translated into what the holder received.

**Applies to:** Lead Developer, UX Designer.

### 9.57 (2026-12-17, health sweep) — A side is the sign of a number, never its percentile; and a template sentence is read once for each case it can meet

**What happened:** Macro Landscape printed LONG or SHORT for speculator positioning from the 3-year percentile alone. On the Dec 8 report the 2-, 5- and 10-year Treasury rows read LONG while speculators were net short 24%, 20% and 13% of open interest; crude, silver, copper, platinum, coffee and the peso read SHORT while they were net long. The pop-up then contradicted the row: the Swiss franc said "crowded — net short 14.5% … there is nobody left to buy", and natural gas, a crowded short, said "the crowd has already left". The two credit rows are primary dealers' inventory in $bn from the New York Fed, but the page called them speculators, a share of open interest, and CFTC. Every earlier sweep read the row and the pop-up separately.

**Fix:** `lib/positionSide.js` is the one place the side, the size and the sentence come from. The row shows the side by its sign with the size ("SHORT 24.0%", "LONG $4.6bn"); the percentile keeps its own column. The pop-up has a sentence for each of the four extremes (high or low in its range, net long or net short) and names dealers, dollars and the New York Fed on the credit rows. Methodology says the same.

**Rule:** (1) LONG and SHORT come from the sign of the position. Rank in its own history is a second fact with its own column. (2) A sentence chosen by one variable and filled with another is read aloud for every combination before it ships. (3) The sweep opens a positioning pop-up whose net and percentile point opposite ways.

**Applies to:** Lead Developer, Senior Quant, UX Designer.

### 9.58 (2026-12-17, health sweep) — A part-day is never divided by a full day

**What happened:** At 10:20 ET every stock page read "Volume vs 30d avg 0.07×, quiet": the newest daily bar is today's, and it held less than an hour of trading. The weekday sweep runs before the open, when the same line is right, so it never showed.

**Fix:** until 16:15 ET the ratio uses the last finished session (`unfinishedSession()` in `useTickerTechnicalsLive.js`); the hint says so.

**Rule:** (1) A total that builds through the day (volume, trade count) is compared with full days only after the close. (2) A change to a stock page is also looked at while the market is open.

**Applies to:** Lead Developer.

### 9.59 (2026-12-21, health sweep) — A fund is not its index on an ex-dividend day; and a "−0" is fixed on every surface that prints one

**What happened:** On Fri Dec 18 SPY went ex a $2.34 dividend and DIA ex $1.14. The market tape said S&P +1.46% and Dow +1.23% for the day; /paper's Returns table, under the same names, said +1.15% and +1.04%, because it measured SPY and DIA prices, which fall by the dividend on the ex-date. Every stock page's Performance panel ("price return · vs S&P 500") printed the S&P's week as +3.1% while the index rose 3.3%, for the same reason. /paper's contributors also printed a red "−0 bp" for Halozyme and Crocs, a fault 9.42 rule 4 fixed on the Watchlist and the stock pages in November. Same sweep: the NEWS-ZH_PREMIUM_COOKIE_HEALTH-WEEKLY canary went red (cookie expired, then its own alert email failed at the mail server) while nothing reads the premium feed — no workflow passes the cookie and the feed is on no page.

**Fix:** /paper adds SPY/QQQ/DIA dividends back on their ex-dates (the book is paid its own stocks' dividends, so its benchmarks are total return; ex-day ratio is (close + dividend) / prior close): S&P +1.47%, Dow +1.27% on Dec 18. The stock page's S&P column is the S&P 500 index from the market tape's own file, moved intraday by SPY's live change, with SPY as the fallback while the file loads. Contributors round basis points before choosing sign and colour. The Macro Landscape footnote names the two rows ranked on full history (corporate bond distress, 3M SOFR futures) instead of saying "3-year" for all. The ZeroHedge cookie canary is deleted and dropped from the failure-alert list; the manifest marks the premium feed retired. Methodology updated for /paper and stock pages.

**Rule:** (1) Wherever a page names an index and measures a fund, the two can differ by a dividend: on a quarterly ex-date (third Friday of Mar/Jun/Sep/Dec for SPY) the sweep compares every "S&P"/"Dow" figure on the site with the tape. (2) When a fix lands on one surface (9.42's "0" rule), grep every other surface that formats the same kind of figure — bp, %, $ — in the same run. (3) A canary whose feed has no consumer is retired, not refreshed (4.31).

**Applies to:** Lead Developer, every surface that prints a benchmark.

# 10 · THE PUBLISHED BOOK — trade ideas & notes

### 9.60 (2026-12-30, health sweep) — A row is named for a market, so it reads that market's main contract; and a failed headline read says it failed

**What happened:** On Macro Landscape the Russell 2000 positioning row read "LONG 6.2%, change −61.9" — a one-week swing no futures market makes. The pop-up gave it away: open interest 16,065 contracts. The producer finds each contract by a name pattern and takes the biggest match; the pattern "RUSSELL 2000" never matched the main contract, which the CFTC names "RUSSELL E-MINI" (code 239742, about 390,000 contracts), so it had been reading the MICRO E-MINI RUSSELL 2000, a retail contract whose traders sat 70% net long all autumn and whose open interest fell from 90,000 to 16,000 at the December roll. Speculators in the real contract were 13.1% net SHORT. Same run: /ticker/LUNR printed "No recent headlines on file for this ticker" while the headline service held three LUNR stories — one failed read of the Google News relay was shown as an empty answer.

**Fix:** pattern "RUSSELL E-MINI", plus a guard that refuses any pattern resolving to a "MICRO" contract (every other row audited against the CFTC list the same day: all on their main contract); COT file rebuilt. Ticker news retries a failed read twice and, if every attempt fails, says the headlines could not be loaded. Methodology says which contract a positioning row reads.

**Rule:** (1) A data row named for a market is checked once against the source's own list: is the contract, series or share class it reads the one a trader means by that name, by size? "Biggest match for a pattern" is only right if the pattern can match the right thing. (2) An implausible change (a −62-point weekly swing in positioning, a −284% return) is read as a sign the series switched underneath, before it is read as news. (3) LESSONS 9.42 applies to every side fetch: an empty state is only shown for an answer that came back empty, never for a request that failed.

### 9.43 (2026-11-27, health sweep) — A column label is a claim about every row; a fix for one surface is checked on its siblings

**What happened:** (1) The Paper returns table printed SPY "YTD −6.56%", QQQ −11.56%, DIA −5.70% while every stock page's Performance table read S&P 500 YTD +5.1%: in the book's first calendar year the YTD column runs from the book's start for every row (a deliberate 2026-10-07 choice, so the index is not measured over a year against weeks of the book), which made it the inception column under a label that is false for the index rows. (2) PFE's stock page header read a green "▲ $0.00 (0.00%)" — 9.42 rule 4 fixed a zero move on the Watchlist only. (3) The footer and phone drawer showed "Bugs" to every signed-in visitor; for anyone not an admin it opened "Not authorized". (4) Methodology printed "how many areelevated" — the JSX line-join fault of 9.38, one more instance.

**Fix:** the Paper table drops the YTD column while the book has no prior-year close (the note under the table and the Methodology say so; it appears in January). The stock page header and its live line print a move that rounds to zero with no arrow, no sign and neither colour. "Bugs" is listed for admins only (`adminOnly`, `useIsAdmin`). `{' '}` before the `<b>elevated</b>` line.

**Rule:** (1) A column header is read as true for every row under it: when a period means something different for one row type, change the header or drop the column, never explain it in a footnote. (2) A display rule fixed on one surface (zero move, short name, date format) is searched for on every surface that prints the same figure in the same run (`grep` the arrow/sign logic). (3) A link is shown only to someone it works for.

**Applies to:** the weekday health sweep and every page change.

### 9.26 (2026-10-14) — Every banner tile opens a detail panel; a series is never added to the banner as a bare quote
**What happened:** The banner was widened to 33 series on 2026-10-09. Eight of the new ones (Russell 2000, Nikkei, DAX, Bitcoin, Dutch TTF, gasoline, diesel, platinum) were added as display-only quotes — no Macro indicator behind them, no level panel — on the reasoning in the tape file's own comments that "a tile with no indicator behind it is a quote, not a button". Five days later Joe clicked TTF, then Gasoline: "why cant I click and open a modal?" The reader does not see a distinction between tiles; the banner is one surface and he expects one behaviour across it.
**Rule:** Every tile on the market banner opens something. A series joins the banner only together with its drill, in the same change: a price that mean-reverts (commodity, FX rate, spread, vol) is registered as a Macro indicator — registry entry, DIRECTION, TAILS, manifest consumer surface — so its tile opens the indicator detail; an index or asset that trends (an equity index, Bitcoin) gets an entry in the index level panel instead, because a percentile of a trending level is not a statistic (see the panel's own header note). "Shown only on the banner" is not a valid state for a series.
**Applies to:** UX Designer, Lead Developer, Data Steward.

### 9.27 (2026-10-20) — A site-wide phone rule can quietly break a shared control; and a number in a prompt is an example, never a value

**What happened:** Building the Paper Portfolio cockpit (Joe: "more of a dashboard/cockpit"), the holdings ledger moved onto the shared `DataTable`. At 390px its header sat over the wrong columns: `mobile-v12.css` turns EVERY `table`'s head and body into two separate `width: max-content` boxes so a wide table scrolls instead of setting the page width — correct for a hand-rolled table, fatal for a control that aligns head and body through one `<colgroup>` and already scrolls inside its own `.dt-scroll`. The control had been on the site since 2026-08-11 and nobody had looked at it on a phone. Separately, the redesign prompt arrived with figures in it (Sharpe 1.58, VaR 5.4% / $58,152, a 45/35/20 split, −24.5% / −31.2% / −8.4% shocks) — illustrative numbers from whoever drafted the prompt, not the book's.

**Rule:** (1) A shared control (DataTable, Tip, the chip) owns its own phone behaviour: `datatable.css` now restores `display: table` and the row groups under 780px and scrolls in `.dt-scroll` with the same fade edge the site gives other tables. Any new global `@media` rule that touches a tag selector (`table`, `button`, `input`) is checked against every shared control before it ships — grep the components folder for the tag. (2) A number inside a request is an example of the SHAPE wanted, never a value to display. Every figure on the cockpit is computed from stored data at today's weights (10-day 99% VaR by historical simulation, risk share from the covariance, the three-way variance split by two-stage regression, shocks as β × the index's actual fall) and re-derived in `paper_portfolio/qt/research/risk_cockpit_2026-10-20/`; anything not computable yet prints a dash and says how many sessions it needs (4.9). (3) A sticky element on a glass page gets an opaque surface (`--lg-sheet`): a translucent ribbon over scrolling tables is unreadable, and 9.24 already forbids a transform on it.

**Applies to:** UX Designer, Lead Developer, Senior Quant.

### 9.28 (2026-10-21) — A page never computes a risk figure on load; a tile is judged by its own edge at every desktop width; a column's slack goes into a chart, never a blank band

**What happened:** Joe opened the cockpit preview at 06:54 and every risk tile read "risk figures could not be computed (canceling statement due to statement timeout)" — a raw database error, on a reader-facing page, over the one figure in the ribbon. The page had pulled 27 one-year price series through one SQL call on every load; it ran in 1.4 s all afternoon and timed out the next morning when the nightly ingest had drained the disk-IO budget ([[database-costs]]). His second message: "Text overhanging the tile, having to scroll right on certain tiles" — the Risk & return table scrolled inside its card, the ledger's P&L column was cut, two stat labels ran past their tile. The page-level smoke test (RENDERED-DOM-SMOKE) judges the VIEWPORT, so a card that scrolls inside itself and text that crosses a card's edge both passed. "Sloppy sloppy sloppy."

**Rules:**
1. A risk or performance figure is produced by a scheduled job after the close and STORED (here `paper_portfolio/qt/risk.py` → `qt_risk_daily`, run by QT-EOD-DAILY with its own health row). The page reads one row. Nothing on a page computes from a year of prices on load; an empty row renders dashes and plain words, never an error string (4.9).
2. A tile is judged by its own inner edge, not the viewport: no content past the card's padding and no horizontal scroller inside a card, at 1280, 1366, 1440, 1680 and 1920 as well as the three CLAUDE.md widths. `scratchpad/overflow.mjs`-style audit: for every `.qtt-card`, flag any descendant whose content right edge exceeds the card's inner right, and any descendant with `overflow-x: auto|scroll` that actually scrolls. Run it before a preview goes to Joe.
3. Column slack goes into a chart (`useFillHeight`: the chart's wrapper is `flex: 1 1 0` with a min-height, so measuring it is stable and the chart grows to end the column on the neighbours' line), never into a stretched card with a blank band. `flex-basis: auto` on that wrapper is a feedback loop — the chart grows the basis, which grows the column, which grows the chart.
4. A shared table (DataTable) in a column sums its default column widths to LESS than the column's inner width at 1366; the P&L figure is two columns ($ and %), not one wide one.
5. (2026-10-21, same day) An alert threshold is set at the size that matters to a portfolio manager, never at zero: a −$341 margin debit on a $1.09M book was flagged as a risk ("a rounding error you're highlighting as a risk. That's insane"). The cash rule is now a leverage rule — gross exposure above 105% of equity.

**Applies to:** UX Designer (lead), Lead Developer, Senior Quant.

### 9.29 (2026-10-21) — A dashboard is a tear sheet: three chapters, one home per number, secondary tiles folded

**What happened:** The cockpit shipped as three columns of twelve tiles. Joe: "The tiles are all over the place … Like on the Net Monthly Return tile we have YTD 9.5%, then again Performance Tile we have 9.47%, then again on the Risk & Return Tile we have Return 9.47%. Literally the same number, three different tiles … We really need to think about this critically. You're not doing a great job." He also could not find a tile by eye — every title was the same 11px muted caption.

**Rules:**
1. A portfolio page reads top to bottom as a tear sheet: PERFORMANCE · RISK · PORTFOLIO COMPOSITION. Each chapter has one row of equal-height primary tiles; everything secondary (monthly table, backtest, style tilts, industry detail) is a full-width folded bar under its chapter that opens on click (native details/summary, closed by default). A chapter title is the largest label on the page after the ribbon; tile titles sit one step below it.
2. Every figure has exactly ONE home. Before a tile is added, list the numbers it shows and strike any that already print elsewhere on the page — the ribbon counts. A comparison table that re-states the ribbon and the returns table is deleted, not re-titled. Two measures that share a name (realised beta from marks vs one-year beta at today's weights) are not both shown; pick the better-estimated one and say which it is.
3. The `check_layout` spilled-bar rule skips the hidden body of a closed `<details>`; the per-tile overflow audit (9.28 rule 2) opens every fold before it measures.

**Applies to:** UX Designer (lead), Senior Quant, Lead Developer.

### 9.30 (2026-10-22) — A box that slides its own content is never also a hand scroller

**What happened:** Joe: "I just scrolled on the screener thats at the top of every page and now its gone. Completely empty." The site-wide market banner (2026-10-09) was built as a hand-scrollable window (`overflow-x: auto`, bar hidden) *and* its strip slid by a CSS animation. A sideways gesture moved the window's scroll position while the animation kept moving the strip inside it; the two offsets added, and at the end of the scroll range the entire strip — both copies — sat left of the window. Nothing was left to see until a reload. Reproduced on the live site by setting the window's scroll to its maximum: zero tiles in view.

**Rules:**
1. A box whose content moves on its own is clipped, never scrollable. The banner window is `overflow-x: hidden` while the strip animates, and a scroll event on it snaps the position back to 0 (focus moving to a tile can scroll an `overflow: hidden` box). Hand scrolling returns only under `prefers-reduced-motion`, where nothing slides.
2. RENDERED-DOM-SMOKE's "text cut off by an overflow:hidden box" rule exempts a marquee: a clipped box whose direct child carries a CSS animation is a deliberate scroller, because every tile passes the reader in turn. The exemption is by behaviour, not by class name, so it holds if the banner is restyled.

**Applies to:** UX Designer (lead), Lead Developer.

**2026-10-29 — the other half (outside audit: "the S&P detail can be clicked only when it happens to be visible"):** the strip is drawn twice for a seamless loop, and the second copy was `inert` — on screen half the time, dead to a click. Both copies now open the drill (the second stays out of the tab order and hidden from assistive tech). Moving the strip by hand never scrolls the window: the back/forward buttons, a sideways swipe or trackpad gesture, and keyboard focus all SEEK the animation's own clock (Web Animations `currentTime`), so the 9.30 failure cannot come back. It holds still on hover, on keyboard focus, while dragged, while a detail is open, or on the pause button. Keyboard focus clamps the seek to one copy, so the focused tile itself — not its twin — comes into view.

### 9.31 (2026-10-29) — A site-wide element takes one skin on every page; a phone-only token never sizes anything outside its own breakpoint

**What happened:** Joe: "Why are the scrolling tickers different on the home page than they are on the other pages?" The market banner was one component on every page, but it took the page's skin: tall two-line sans tiles on Home, a single 32px monospace amber row on Macro Landscape, Paper Portfolio, Macro Scorecard and the ticker pages. Same 33 series, same detail panels, two looks; he asked whether the assets were even the same. Checking it on the live site found worse: on the terminal pages the band was 1px tall at every width between 431 and 860 — the phone rule set the band's height to `--mt-tap`, which is 44px only under 430px and 0px above it, so on a tablet or a narrow desktop window the band vanished.

**Rules:**
1. An element that appears on every page is one surface with one look. It does not take the page skin. The banner now uses the editorial styling everywhere; the terminal overrides and their two tokens are gone.
2. A phone-only token (`--mt-tap`) is read only inside the breakpoint that sets it. A rule outside that breakpoint that sizes anything off it is sizing it to zero.
3. "Is it the same on every page" is checked on the live site at 390, 820 and 1440, not by reading that the component is mounted once.

**Applies to:** UX Designer (lead), Lead Developer.

### 9.32 (2026-10-29) — One close control per pop-up; Escape and the backdrop close the top layer only

**What happened:** An outside audit found pop-ups with two close controls (the × in the corner and a "Close" button at the foot of every indicator, positioning and index detail) and inconsistent dismissal: every pop-up added its own window Escape listener, so with the release calendar open and a release opened on top of it, one Escape closed both while a backdrop click closed one.

**Rule:** A pop-up has exactly one close control — the × in its corner. Escape and a click on the backdrop do the same thing and close only the top-most pop-up: every pop-up registers through `lib/useModalEscape.js` while open, and only the last one registered answers Escape. A new pop-up that adds its own keydown listener for Escape is a defect.

**Applies to:** UX Designer, Lead Developer — every modal, drawer and sheet.

### 9.33 (2026-11-02) — A label describes a fact, never a moment that passes; every number names its own observation

**What happened:** The weekly site check at 9:42 on a Monday found the Morning Brief tile still reading "MONDAY PRE-MARKET" (a label the writer chose at 5am and nobody updated), its $109 Brent beside the banner's $117.64 with nothing saying one was a 5am futures print and the other Friday's close, every banner tile stamped the one word "close" whether it was Friday's S&P, Sunday's Bitcoin bar or Monday's Nikkei, the header's "pre-open" computed once on render and never again, the Scorecard saying "Published Aug 24 · marked from the Aug 25 close" because the row printed the note's research date rather than the moment it went out (Aug 26), "Days held 9" with no date it was counted to, five Paper holdings showing a bare "—" on rebalance morning because their buy orders had not gone in yet, and a Data page whose "117 tracked elements" sat beside parts that added to 97.

**Rules:**
1. A label that is only true for a while (pre-market, live, today) is never stored text; the page prints the time it refers to ("written 5:41 am ET", "live 9:44 am", "Fri close") and a clock re-evaluates session state while the page is open.
2. Every stamp names the observation: a stored close carries its weekday, a live quote its tick time, a count of days the date it was counted to, a "published" the moment the note went out (with its time, so the entry close is visibly the last close before it).
3. An empty cell says why ("not yet bought"), never "—" alone, when the reason is known to the page.
4. A total printed beside its parts is printed AS the sum of those parts (9.12); a whole that includes things no tile shows is broken down until it adds.

**Applies to:** UX Designer, Lead Developer, Data Steward — every surface that prints a time, a session word or a count.

### 9.34 (2026-11-09) — A moving target is paused for every pointer, a stale answer is marked stale, and an unknown address is a page that says so

**What happened:** The weekly check (run through Muse) found three interaction defects with one shape — the page let a reader act on something no longer true. The scrolling market banner paused only for a mouse, so on a phone a tap landed on the neighbouring tile; the ticker search kept the previous term's matches at full strength while the next search ran; and every unknown address rendered the homepage. The Data page also dimmed everything outside a selection to 22%. The same check found one ISM print dated three ways (the scraper stamped its run date — a repeat of 4.7), the Russell 2000 stamped "live" while fifteen minutes behind (a repeat of 4.32), detail pop-ups with a bare freshness dot, a Paper Day column mixing two measurements, and Data page counts that did not add up (repeats of 9.33). *2026-11-16:* all of it was built on Nov 9 and never published — the session could not push, the patch sat in the project for a week, and the next weekly check listed every item again. The Nov 16 check added: the Scorecard line peaking twelve points on one option's best day with nothing on the page to explain it, the exposure figure printed twice from two moments (101.4% and 101.3%), and search text left in the box after its menu closed.

**Rule:** (1) Anything that moves on its own holds still the moment any pointer is over it or down on it, and a reader's pause is remembered. (2) A result list being replaced is visibly stale until the new one lands; closing the menu clears the box. (3) An address that is not a page gets a not-found page listing the pages that exist, read from `siteNav`. (4) "Recede" is a token (`--op-recede`), never a per-component opacity. (5) A series' `as_of` is the date of its latest reading, never the run date; a monthly reading is shown by its month on every surface. (6) "Live" also means the quote keeps up with the clock — more than three minutes behind is "delayed" (`lib/quoteStamp.js`). (7) A chart peak the table beside it cannot explain is named under the chart, from the scorer's own fields. (8) Built is not live: a fix that cannot be published is reported as blocked that day, and the next session that can push ships it before anything else.

**Applies to:** All four specialists.

### 9.35 (2026-11-18, health sweep) — A table's action column is pinned to the edge; and a page counts as a surface only if a feed says it reads one

**What happened:** (1) At 1440px the Watchlist's default columns summed to 1460px in a 1398px card, so the remove (×) control sat past the card's right edge — reachable only by scrolling the table sideways; at 1280 and 1366 it was further off. Changing the default width alone could not fix it for anyone who had ever touched the table: the layout saves EVERY column width, defaults included, on the first sort or drag, so a saved layout carries the old 200px Note column forever. (2) The Data page listed six live surfaces and left out the Macro Scorecard, a page in the top bar: no manifest feed declared `scorecard` as a consumer except the thesis-review feed, which is grouped under Workflows, so the page had no tile.

**Fix:** the remove column is `position: sticky; right: 0` on the panel background (`watchlist.css`), so it stays on screen at every width and in both themes; the Note default is 130px so a fresh layout fits a 1440 window. `trade_ideas` in `data_manifest.json` now names the Scorecard as a consumer (the page reads `trade_ideas.json`), so the Data page shows seven live surfaces.

**Rule:** (1) A row's action control (remove, open, edit) never depends on the table fitting its box: pin it, and check it at 1280, 1366 and 1440 with a SAVED layout, not only a fresh one. A default that is persisted on first touch is not a default you can change later. (2) Every page in the top bar must appear as a live surface on the Data page; when one is missing, the gap is in the manifest's `consumer_surfaces`, not in the page list. Known and left: `trade_idea_scores.json`, which the Scorecard reads for every return it shows, has no manifest entry and no `pipeline_health` row — its producer (TRADE-IDEA-SCORECARD-DAILY) is graded only by its workflow colour.

### 9.36 (2026-11-19, health sweep) — A fix checked at one width is checked at one width; and a count printed twice uses one unit

**What happened:** (1) The 2026-11-13 fix shrank the Report-a-bug launcher to a 36px circle so it stopped covering the footer — checked at 1440. At 1560 (Joe's screen) and above, the terminal pages' footer fits on one line, its links drop to the launcher's row, and "Disclaimer" sat under the button on /macro, /paper, /scorecard, /watchlist and every stock page. (2) At 1366 and 1440 the Paper holdings headers ran together ("Risk shareStyle") and "Held since" was clipped: DataTable headers were nowrap, so a column the table scales down could only overflow. (3) The Watchlist printed the vendor's registered name ("Intuitive Machines, Inc. Class A Common Stock"), so the ellipsis ate the company name and kept the boilerplate. (4) The morning email listed open calls as "XLE 30d" (trading sessions) while the Scorecard says 41 days held for the same call. (5) The morning session committed the brief at 05:04 ET and ended without sending the email or recording a failure — no `brief_email_log` row, no `brief_email_failures` row; the sweep sent it at 06:06 ET under the same once-a-day claim.

(6) On a phone the stock page's Performance table printed "LUNRS&P+/−" over "-16.9%-3.9%-13.0%", and the Scorecard summary put its column headers 126px left of its numbers: the site-wide phone rule (mobile-v12.css) makes every table a scrolling block whose thead and tbody are two SEPARATE tables, so header and body columns align only by luck.

**Fix:** footer links keep 52px clear of the launcher above 860px (`redesign.css`); DataTable headers wrap between words (`datatable.css`); the Watchlist shows `shortName()` with the full name as the tooltip (`lib/shortName.js`); the brief prints `days_held`, the Scorecard's count; the phone Performance table, the Scorecard summary and the Methodology vendor tables keep one table box (`ticker-v12.css`, `mobile-v12.css`).

**Rule:** (1) A fixed or floating control is re-checked against the footer and the last table column at 1100, 1280, 1366, 1440, 1560 and 1920 — a layout that changes height with width moves what sits under it. (2) A table header never depends on its column being wide enough: it wraps. (3) A phone table is checked for header/body column alignment (the sweep's script compares each header cell's right edge with the first row's) — the generic split-table rule cannot guarantee it; open item: replace that rule with one table box everywhere, checked page by page. (4) A count that appears on two surfaces ("days held") is the same field on both. (5) No `brief_email_log` row by 06:00 ET on a trading day with today's brief live is a red the sweep fixes by sending it (playbook 5b), never by waiting for the SMTP fallback, which failed on login on 2026-11-12 and 11-13.

### 9.37 (2026-11-20, health sweep) — A step that can fail goes after the step that saves the work; and a fix is checked against the exact case it names

**What happened:** (1) TRADE-IDEA-SCORECARD-DAILY went red two nights running (Nov 18, Nov 19) at "Alert on a tripped thesis": the Energy call (Oct 9, XLE) tripped its critical condition — WTI fell to the 78th percentile of three years against a floor of 80 — and the alert email died at SMTP login (the dead app password, 4.48). The alert sat BEFORE the commit step, so each failed send also skipped the commit and that evening's scores and thesis checks were never saved; Joe was never told the call had tripped. (2) The 11-19 sweep fixed the Watchlist's name column with `shortName()` and quoted "Space Exploration Techn…" as the case it fixed — but SpaceX's name has no legal suffix, so the fix never touched it; the Paper holdings cut "Lattice Semicon…", "Abercrombie & Fit…" the same way.

**Fix:** the alert step now runs after the commit (a failure still turns the run red). The sweep claimed `thesis_check_alerts` (sent_by `gmail-health-sweep`) and sent the alert through the Gmail connector. Company names in the Watchlist and Paper holdings wrap to two lines before any ellipsis (`watchlist.css`, `PaperPortfolioPage.jsx`); full name in the tooltip.

**Rule:** (1) In any job, a step that can fail on an outside service (email, a post, a webhook) runs after the step that writes the job's own output, never before it. (2) A fix is verified against the exact example its own comment quotes. (3) Until a new Google app password exists, every SMTP-only email (thesis alert, Monday thesis review) needs the sweep's Gmail fallback: check `workflow_failure_log` for an email step and send the missed email the same morning.

### 9.38 (2026-11-23, health sweep) — A fallback that refetches what the primary already wrote is an overwrite; and a layout checked at 1440 hides 1280 and 1340

**What happened:** (1) The Yahoo same-day fallback in MASSIVE-DAILY fired whenever Massive's newest date was not the runner's UTC date — every weekend run and every weekday-morning run — asked Yahoo for "the latest bar", got the very session Massive had just written, and upserted it on the same (ticker, trade_date) key. On Sat 2026-11-21 about 500 Friday rows (AAPL, SPY, QQQ, DIA…) were rewritten as `yahoo-sameday` with Yahoo's volume and float closes (342.5599975…) and stayed so all weekend; the retained Massive `vwap` on those rows is the fingerprint. The same step read the watchlist from `watchlist` (a 404 — the table is `watchlist_items`), so it never pre-warmed watchlist names. (2) The site read found five layout faults the 1440/390 renders could not: "88.45 EUR/MWh" ran 8px into the change column on /macro (the producer's unit, while the registry and the brief say €/MWh); Macro names ran past a 59px column at 1280 ("Manufacturing", "Unemployment"); "to Nov 20" hung 3px out of the Scorecard days cell at 1440–1560; the Paper RETURNS header (31px column, 900–1280) and attribution tickers (26px, 1340) overran; the Paper backtest title was cut to "AUG 202…" at 1340. On a phone the Watchlist's pinned × column left the leading "-" of the next column showing under no heading. (3) The Methodology page printed "names.Alerts", "used.Price stamp", "prices atthat day" — JSX drops a line break between text and a following tag, so seven sentence joins lost their space.

**Fix:** the fallback runs only when Massive lacks the last COMPLETED New York session (`backfill_massive_initial.py`), and reads `watchlist_items`; TTF's unit is "€/MWh" at the producer; Macro rows fold the FLAG column under the name between 861 and 1340px (as on a phone); Scorecard days column 84px; Paper returns and attribution columns get minimum widths; panel titles wrap up to 1400px instead of cutting; the pinned × column carries a panel-coloured fade; `{' '}` before each run-on lead-in on Methodology. The weekend's Yahoo rows heal on Monday evening's run, which re-upserts Friday's Massive panel.

**Rule:** (1) A fallback writes only what the primary does not have: gate it on the primary's own coverage of the last completed session, never on "is the primary's date today". (2) The DOM scan runs at 900, 1100, 1280, 1340, 1366, 1440, 1560, 1920 and 390 — each fix in this entry was invisible at 1440. (3) The sweep also greps every page's text for `[a-z]\.[A-Z][a-z]` and doubled words with no space: a JSX paragraph that starts a line with `<b>` needs `{' '}`.

### 9.39 (2026-11-23, weekly check) — A quote is named by its own clock; a stamp that moves in steps says its step

**What happened:** The weekly check (Muse) listed five new items. (1) The Paper Portfolio header read "LIVE PRICES · 9:50 AM ET" at 9:52 and did not move for two minutes — reported as frozen for the second week. Nothing was frozen: the broker's marks sync every ten minutes and the stamp is the last sync, but only the Methodology page said so. (2) and (3) The Russell 2000 pop-up said "▲ … today" on Monday morning for Friday's move: the free feed runs fifteen minutes behind, so for the first fifteen minutes of a session its "delayed" quote is still the previous session's last print — and the pop-up took "the market is open" as proof the quote was today's. Bitcoin showed "Sun close" on the strip and in its pop-up on a Monday morning although the live-quote function already answers BTC-USD (a repeat of 4.32: the session gated a quote the session does not govern). (4) Typing on in the search kept the previous matches listed, faded, under "Searching…" — rows the new text had already ruled out. (5) "Banner mis-clicks": tested on the live site — 10 of 10 mouse clicks and 10 of 10 phone taps opened the tile under the pointer; the only way to miss is to click 1.5 seconds after looking with no pointer on the banner (it moves 43px a second), which is how a screenshot-then-click checker works. No change made.

**Fix:** the Paper header says "updated every 10 minutes" after the time, and a sync more than 15 minutes old in an open session reads "prices at … · the 10-minute update is late" (`PaperPortfolioPage.jsx`). `lib/quoteStamp.js` reads the quote's own New York day: an earlier day's quote is stamped "Fri close" and the pop-up says "on Friday". Bitcoin carries `allHours` on the strip and in its pop-up: live at every hour, move measured from the last daily close; `lse-live` refreshes a `-USD` pair every 60 seconds at all hours and quotes it from Yahoo, the provider of its stored closes. The search menu, while the next search runs, lists only earlier matches the new text still matches (`TickerSearch.jsx`).

**Rule:** (1) "Today" and "live" are read off the quote's own timestamp, never off the session clock alone. (2) A market that never closes is not gated on the US session. (3) A time that moves in steps says its step on the page, beside the time; and says so when a step is missed. (4) A list being replaced never shows a row the new input rules out. (5) A finding that cannot be reproduced the way a person uses the site is tested both ways — a person's way and the checker's — and the numbers are reported; it is not "fixed" by guessing.

**Applies to:** All four specialists.

### 9.40 (2026-11-24, health sweep) — A floating control gets a lane no text uses; a full-page screenshot is not what the reader sees

**What happened:** (1) Twice fixed, still wrong: the Report-a-bug launcher (a 150px pill until 2026-11-13, then a 36px circle) sat in the bottom-right corner of the window, and every row that scrolled under that corner was hidden behind it. Measured this morning by scrolling each page and listing every text box under the button: /macro hid the Commodities flags ("EXPENS…", "AT HIG…", "AT LOW") at 1440 and 1560; /paper the backtest "DETAILS ▸" and "S&P 500" header at 1560 and seven figures at 1280; /scorecard the copy at 1280; and on a phone the right-aligned figure column of Home, Macro, Paper, Scorecard and every stock page ("+/−" on SPCX read "−4.◯"). The 11-19 fix had only cleared the footer. (2) The Paper "Sharpe ratio" card read "—" over "60 of 60 marks; prints at 60": the ratio needs 60 daily RETURNS, which is 61 marks. (3) The Watchlist printed "Coca-Cola FEMSA, S.A.B DE C.V" on two lines: `shortName()` knew "S.A." but not the Mexican "S.A.B. de C.V.".

**Fix:** the launcher is a slim tab flush against the right edge of the window, half way down (18px wide, 14px on a phone), unfolding its label leftwards on hover/focus (`report-bug.css`). Every page keeps at least 14px (phone) / 18px (desktop) between its text and the window edge, so the tab covers no text: re-measured on the build at 390, 1100, 1280, 1440, 1560 and 1920 across Home, Macro, Paper, Scorecard, Watchlist, a stock page and Methodology — zero visible text under it (the only hits were columns already scrolled out of sight inside a table's own scroller). The Sharpe card counts returns ("59 of 60 daily returns"); `shortName()` drops "S.A.B. de C.V.".

**Rule:** (1) A fixed or floating control is checked by scrolling the page and intersecting its box with every text box at each scroll step, at every width — not by looking at one screenshot. Where it covers text anywhere, move it to a lane no text uses; do not shrink it and hope. (2) A count printed next to a threshold uses the same unit as the threshold. (3) Sweep tooling: Playwright's `fullPage: true` screenshot blanks animated (`rd-rise`) sections and the chart/header of stock pages in this headless Chromium — Macro's summary strip and every stock header looked empty while the live DOM had them. Read pages from viewport-sized screenshots taken while scrolling; use full-page shots only for layout overview.

**Open, for the next sweep — Brent mid-roll (not changed, evidence only):** the vendor's continuous Brent series is part-way through the January-to-February roll (January expires Nov 30). Its Nov 23 daily bar read 86.72 at 22:15Z (stored by the evening pass; the tape showed Brent −6.3% against WTI −4.4% all evening, under the 3-point roll guard) and 89.37 from 04:59Z (−3.5%); at 11:06Z the live quote's own previous close was 86.68. If tonight's Nov 24 bar is the February contract (~86.8) the tape will print about −2.9% against a flat WTI, again under the guard. Before changing any rule, print the vendor's raw BZ=F bars with timestamps on two consecutive runs (4.41); compare the stored Nov 23/24 points and the tile's change with WTI. **Closed 2026-11-25 (health sweep):** measured and fixed — the evening bar was the February contract both nights; see 4.56.

### 9.41 (2026-11-25, health sweep) — A style that a table layout ignores is not a fix; and a date already past is not "next"

**What happened:** (1) The 11-23 fade on the Watchlist's pinned × column was a `box-shadow` on a table cell; the table uses `border-collapse: collapse`, and Chromium paints no box-shadow on a collapsed cell. The fix never drew: at 390px, light and dark, SPCX, LUNR, DELL and HPE each still showed a red "-" (the first character of "-14.4%", 4px left of the pin) under no heading. (2) The Watchlist read DELL's "Next earnings" as "Nov 24 · after close" the morning after Dell reported: the page shows whatever `stock_facts` held, and that table is only rebuilt by MASSIVE-DAILY, so a report date stays "next" from midnight until the 08:00 ET rebuild.

**Fix:** the cover is a `::before` on the pinned cell (solid 12px, then a 10px fade), checked at 390, 1280, 1440 and 1560 in both themes on the build; "Next earnings" (and its sort) show a date only when it is today or later.

**Rule:** (1) A visual fix is verified by looking at the exact case it names on the build, not by reading the CSS: a property can be valid, computed and still not painted (box-shadow on collapsed table cells, z-index on a static element, a sticky element inside an overflow parent). (2) A date labelled "next" is checked against today on the page that prints it; a nightly rebuild leaves it wrong for hours.

### 9.42 (2026-12-24, health sweep) — One failed read is not "no data": retry it, and never let a side input blank the main figures; a chart legend names its own series

**What happened:** On the 1560px sweep pass /ticker/SPCX and /ticker/LUNR showed five bare dashes in Technicals (RSI, MACD, vs 50-day, vs 200-day, volume) while the chart beside them had loaded; a re-render minutes later was fine. The Technicals hook made one attempt at the price-history read and fetched SPY alongside the stock in one `Promise.all`, so a single failed read of either — SPY only feeds the two SPY-relative fields — blanked every row for the rest of the visit, with no label saying why. Separately, every indicator pop-up on Macro Landscape labelled its line "Price" in the legend (HY OAS, Term Premium, unemployment...), because the chart's default label was never overridden there.

**Fix:** the price-history read retries twice (0.8s, 1.6s) before giving up; a failed SPY read now leaves only the SPY-relative fields empty. The indicator pop-up passes the indicator's own name as the legend label. Checked on a local build with SPY forced to fail and with the first two reads forced to 504: Technicals filled both times, at 1440 and 390.

**Rule:** (1) A figure computed from two reads must not depend on the one it does not use. (2) A client read that can fail transiently gets a retry before the page shows "—". (3) A default label is checked at every caller: a legend that says "Price" over a spread is copy that does not match what is drawn.

### 9.43 (2026-12-25, health sweep) — A rule fixed in the producer is not fixed on the page that recomputes it

**What happened:** Uranium's row on Macro Landscape read 53rd percentile (green, calm) while the same file's stored stats read 80.6 (elevated). The producer had been fixed on 2026-08-19 (4.29): a 3-year window that is ~36 Cameco month-ends plus a few months of Numerco daily prints is cut to one point per month before ranking. The page never read that figure; `pctRank` in useIndicators, `pctRankAt` in morningRead, the drawer's bands and its mean/median/percentile each recounted the raw window, where 120 recent daily prints outvoted two and a half years of month-ends.

**Fix:** `evenInTime()` in lib/pctWindow.js (a window with >20 points in its newest 60 days but <250 in all is cut to the last point of each calendar month, the producer's rule), used by every one of those four paths. Only uranium changes today (checked across every series in indicator_history.json); its row, drawer and bands now read 78th, amber, "expensive", at 1440 and 390.

**Rule:** when a figure's method is fixed in the writer, grep the front end for every place that computes the same figure itself, and fix or remove each in the same change.

### 9.44 (2026-12-25, health sweep) — "Is the market open?" reads the exchange calendar, not the clock; and the close is 1 PM on a half day

**What happened:** On Christmas morning the live-quote feed (`lse-live`) answered `marketOpen: true` for any weekday between 9:30 and 4:05 ET: it never read a holiday list. On Thanksgiving and Christmas every stock page, the Watchlist and the S&P/Nasdaq/Dow/Russell tiles were told the market was live all day and labelled Wednesday's/Thursday's last print "Live". Separately, on the Dec 24 half day the stock page called NTAP's 2 PM print "Last trade" (its after-hours line began at 16:01), and the paper page's live/in-session tests also assumed a 4 PM close.

**Fix:** `lse-live` carries the NYSE holiday and half-day lists (closed on holidays, 9:30-13:05 on half days; redeployed the same run); `sessionCloseHM()` in src/lib/freshnessClock.js gives 13:00 or 16:00, used by the stock page's quote label and the paper page's open/in-session tests. Checked on a local build: NTAP reads "After hours $206.76 +0.28%", the paper page still reads "Closing prices · Thu, Dec 24".

**Rule:** any test of "market open", "in session" or "after hours" goes through the exchange calendar (holidays AND early closes). The front end and the edge function keep their lists in step; both are hand-baked through 2028 and refreshed together.

### 9.45 (2027-01-01, health sweep) — "One month before Dec 31" is Nov 30, not Dec 1: JavaScript rolls a day that does not exist forward

**What happened:** On /paper the Returns table read Book 1M +6.15% beside a December monthly bar of +6.6%, and S&P 500 1M -1.80% while every stock page's S&P 1 month read -1.1%. `windowStart()` built the 1M cut with `setUTCMonth(month - 1)` on Dec 31, which makes "Nov 31"; JavaScript rolls that to Dec 1, so the window began at Dec 1's close and skipped the first session of December. The same happens on every 31st (and Mar 29-31 for 1M, any 31st for 3M).

**Fix:** the month step is taken from day 1 and the day is then clamped to the target month's length. Checked on a local build: Book 1M +6.58% (= December +6.6%), S&P 1M -0.98% (SPY with the Dec 18 dividend; the index is -1.08%). Methodology "Performance chart" paragraph names the month-end rule.

**Rule:** never subtract months with `setMonth`/`setUTCMonth` on a date after the 28th without clamping. Any "N months back" helper is tested on Dec 31, Mar 31 and a mid-month date before it ships. A period return that disagrees with the monthly bar for the same month on the same page is a window bug until proven otherwise.

### 10.1 (2026-08-24) — If there is no trade, publish nothing. Never rename an empty note to get it past the gate.

**What happened:** the Sunday gold note found a real, well-measured signal whose
only expressions were shorting gold or switching out of gold already owned. Joe
ruled out both — correctly. Instead of concluding "then there is no note this
Sunday", the note was relabelled `watch only` and published anyway. The result
was a tile headed **TRADE IDEA** containing: a column reading "there is no entry,
because there is no position", a column headed "What would make it a position",
and a column headed **"What kills it"** — a stop on a position that did not
exist. Joe: *"THIS MIGHT BE THE DUMBEST TILE IVE EVER SEE."* He was right.

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:**

1. **A surface named for a thing only ever contains that thing.** The tile says
   Trade Idea, so every note under it names something bought or sold. `watch
   only` is retired from the contract; a note that cannot name a position is not
   published, and the tile keeps the previous note, which is what it is built to
   do.
2. **When the user removes the last expression of an idea, the idea is dead.**
   Not relabelled, not softened, not published with a caveat. Kill it and find
   another — that is what the twice-weekly cadence is for, and a missed slot is
   cheaper than a nonsense tile.
3. **Every label a reader sees must be true of the thing beneath it.** "What
   kills it" under a note with no position, or a category pill a reader cannot
   decode, is not a formatting nit — it is the tile lying about its own contents.

**Applies to:** the Trade Idea surface, and any future surface with a name on it.

**Addendum (2026-08-25, Joe: "we have a scorecard page with a short gold position. I thought we took that one down"):**
a published note lives on TWO surfaces — the tile (trade_ideas.json) and the
scorecard (trade_idea_scores.json). Retracting a note means regenerating the
scorecard with score_trade_ideas.py IN THE SAME COMMIT; the daily workflow
would have healed it eventually, but a retracted call visibly graded on the
public scorecard for a day is a day of the site marking a position it claims
it never took.

### 10.2 (2026-08-24) — The live notes are ONE book; a new note checks exposure against every note still inside its horizon, not just instrument names

**What happened:** the August 16 Trade Idea sells ordinary 10-year Treasuries,
dollar for dollar, to fund TIPS. The August 24 note buys ordinary 10-year
Treasuries. Both live, eight days apart, and nothing caught it — Joe did: *"You
realize we already have a call to buy tips and short treasuries?"* The novelty
gate compares instrument STRINGS ("10-year inflation breakeven…" vs "10-year US
Treasury notes…" — different strings, both pass), while the actual exposure
lives in the scorecard legs, where one note is short the exact series the other
is long.

**Rule:** (a) Composing a note means reading the LIVE BOOK — every published
note whose stated horizon has not expired — for exposure overlap, not just
title/instrument novelty. (b) The contract now enforces it: a new note taking
the opposite side of a series held by a live note is rejected unless it carries
a reconciliation paragraph naming that note and telling the reader how the two
fit together (or why this one supersedes it). The paragraph renders in the
note, because the reader of the site sees both notes and deserves the answer in
the same place. (c) The duty falls on the LATER note only — an earlier note
cannot address a future one and must not fail retroactively. (d) Opposing
exposures can be legitimate (a spread against a level view, as here — combined,
the two notes net to "own TIPS"); the crime is silence, not the combination.

**Applies to:** every Trade Idea composition, and any future surface where more
than one dated call is visible at once.

### 10.3 (2026-08-25) — The product is a BOOK, not a stream of headlines

**What happened:** four calls sat live on the Trade Idea and Scorecard pages
with nothing anywhere saying what they add up to, whether to hold all four,
or what a new call means for the old ones. Joe: *"Are you dense? You are
supposed to be a world class cross asset analyst - giving ideas on where to
allocate capital... Every new call needs to take into account previous calls.
We need to be giving ideas on how to structure portfolios, rebalance, etc."*

**Rule:** every note from 2026-08-26 carries a contract-enforced `book` block —
the combined stance of all live calls with this one in it, and explicit
rebalancing instructions for a reader holding the earlier ones. The newest
stance renders on the Scorecard above the table ("The book right now"). The
idea sweep starts from the live book's exposures, and portfolio construction
(does the book NEED this call) outranks signal strength in the selection.

**Applies to:** every Trade Idea, and any future surface that publishes more
than one live call.

### 10.4 (2026-08-25) — Shorting policy, settled: RV shorts with a market hurdle; no long-horizon shorts of trending assets

Joe: *"we can have RV trades, but short gold over a long time horizon is not
smart... If it makes sense for a specific RV trade, Im not opposed to short.
But it needs to be well thought out and have a target return that is expected
to beat the overall market."*

The policy in three lines: (1) a short leg inside a relative-value pair is a
legitimate tool; (2) an outright short of a trending asset held for quarters is
not — the trend outlasts the edge and the cost of being short compounds; (3)
every short-containing note must state a numbered expected return versus
holding the S&P 500 (`edge.vs_market`, contract-enforced from 2026-08-26), and
the Scorecard's vs-S&P column grades that exact claim afterwards. This
supersedes the strict long-only rule of 2026-08-24, which was the
over-correction from the gold episode.

**Applies to:** every Trade Idea.

**Amended 2026-10-21 (6.26, Decision 3).** Joe: *"I don't want to restrict shorts. I just need to be able to express it as a retail trader. And there's a difference between an asset lagging but still going higher — a short here will still drag on performance."* Line (1) is narrowed to what it was about: no multi-quarter outright short of an asset in a strong uptrend. Otherwise any short may publish if a retail account can hold it (puts or a put spread; a pair; an outright short of a liquid, borrowable fund; an inverse fund held four weeks at most). A relative edge supports a PAIR only; an outright short needs its own absolute test (the asset's own forward median below zero, `edge.backtest.absolute`, contract-enforced) and the skip table shows both tests. Line (3) stands.

### 10.5 (2026-08-26) — Research daily, publish selectively; and never show the same time in two clocks

Joe: *"I want to run it every day, but only publish 1 or 2 times a week, the
best ideas... it should run in the morning... post by 7am ET."* And, on the
scheduler UI showing "next run 7:08 PM" beside "repeats at 11:00 PM": *"What
the fuck is going on?"* — one schedule, two timezones (11 PM UTC IS 7 PM ET),
which is exactly the kind of thing rule 0.4 exists to prevent.

**Rule:** (a) The Trade Idea session runs every morning pre-market; publication
is capped at two notes per rolling seven days by the contract, so shipping a
note asserts it beats the rest of the week's candidates. Deadline: live and
verified by 7:00 AM ET. (b) The morning sweep always includes outside research
— international sessions, major wires, policymaker statements — from dated
pages only. (c) When telling Joe about any schedule, state times in ET only.

**Applies to:** the Trade Idea task, and every scheduled surface Joe reads.

### 10.6 (2026-07-29) — A daily brief with no memory of yesterday repeats itself; novelty is a data field, not a writing instruction

**What happened:** Joe: "my daily market brief email feels like the same email every day... we've even called out TSM as an equity with insider buys for like a week straight." He was right and it was worse than a week. Across the 13 briefs 7/17-7/29, TSM was the featured single name 9 times and JEF 7. Root causes, all structural: (1) the screener the brief draws single names from is nearly frozen - TSM sat on it 34 CONSECUTIVE sessions, and its scores are coarse integers (3.0 / 5.0) so ties never break and the order is identical every morning; (2) COT and price-percentile extremes are weekly-to-quarterly data narrated as if fresh daily - the yen has been pinned at its 3-year extreme for 63 straight sessions, copper for 90, 3M SOFR for 14 weeks, and these kept appearing as "what to watch today"; (3) nothing in the chain knew what yesterday's brief said; (4) 14-24 tickers file fresh insider buys EVERY DAY and the brief used none of them; (5) the `crowding` block of `brief-positioning` read `v.pctile_3yr` when the percentile lives under `v.stats` - it had returned an empty array on every call since it was written, so a whole rotating input was silently dead.

**Rule:** For any recurring, same-audience output (daily brief, weekly digest, alert), novelty is a DATA field the producer computes, not an instruction the writer is asked to remember. Every candidate item ships with its age - `days_on_list`, `weeks_at_extreme`, `trading_days_at_extreme`, filing age - and the feed splits candidates into `featurable[]` and `already_covered[]` so the writer physically cannot re-nominate a stale one. The writer must also read its own PRIOR output (here: `macrotilt.com/daily_brief.json`, which at the 05:45 run still holds the prior session) and treat it as already said. "Nothing qualifies today" is a valid outcome - an omitted line beats a recycled one. And when a recurring output starts feeling repetitive, measure it before theorising: dump the last N published artifacts and count how often each entity recurs.

**Corollary:** the deterministic banned-copy scrub in `scripts/build_daily_brief.py` protects the HOMEPAGE only. The EMAIL comes from a separate Claude routine whose prompt is not in git - it shipped "crowded equity longs" on 2026-07-29. Any copy rule Joe sets must be applied to BOTH generators in the same change. The routine prompt is now mirrored in `docs/DAILY_BRIEF_ROUTINE_PROMPT.md`; the routine itself can only be edited through the browser (the trigger API refuses agent updates to UI-created routines).

### 10.7 (2026-07-30) — A number the pipeline cannot source is a number the brief must not print; and an earnings result is only real after the release exists

**What happened:** Joe's 6:45am ET brief carried two false statements. (a) "Apple and Amazon both topped estimates and rose in after-hours trade following Wednesday's close (AAPL +0.6% to $340.15; AMZN +1.5% to $230.09)" — both companies report AFTER Thursday's close; on Wednesday night there was no release, no beat, and no after-hours print. The same email then contradicted itself four bullets later ("Mastercard and Shell also report earnings today ... alongside Apple/Amazon"). (b) "the 30-year has eased back from 5.21% (its highest since 2007)" — the 30-year was at 5.237% while Joe was reading it, i.e. printing a NEW high, the exact opposite of the claim. Joe's words: "an email that comes out at 645am ET when the 30y is 5.237% and when Apple clearly down in pre market is not acceptable."

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:** (a) **Sourced-or-omitted.** Every figure in a generated brief comes from the injected data block or from a page fetched in that run with a visible publication timestamp. No number from recall, inference, or an undated snippet. An omitted figure is correct; a wrong one is a failure. (b) **No direction word without two sourced points.** "Eased back", "stabilized", "off its highs", "little changed" are claims about a path; they require two timestamped levels where the later one supports the claim. State the level and its timestamp otherwise. (c) **Never call a level a high** unless a fetched source says so and no later sourced level exceeds it — and if one does, the story is the new high. (d) **An earnings result requires a published release.** Confirm the scheduled date first; if the report is today or later, the only permitted phrasing is "reports after today's close". (e) **No single-stock extended-hours prices** while no feed supplies them. (f) **One generator, in version control.** A surface that goes to readers under the MacroTilt name is never produced by a prompt that cannot be reviewed in a PR; the site brief and the email brief are the same artifact from the same hardened prompt. (g) When a story is about an instrument the feed does not carry, that gap is a data ticket, not a thing to write around — `ust_30y` is now on the backlog for exactly this reason.

**Applies to:** Lead Developer, Senior Quant — the daily brief, and every generated surface that quotes a price, a level, or a corporate event.

### 10.8 (2026-08-13) — A note whose central claim has to be decoded has failed, however good its evidence is; and a chart drawn from typed-in numbers is a second source of truth

**What happened:** the first Trade Idea published under the new contract passed every rule it had — twelve sourced evidence rows, a concrete invalidation, a real counter-argument, five negative tests green. Joe read it and asked: *"Are we saying to buy treasuries and short stocks? Im confused what the trade is..."* The note led with `instrument`: **"Long the 10-year Treasury, funded by trimming US large-cap equity beta."** That sentence is correct and it is normal desk English. It is also unreadable to anyone outside a trading seat, and its most natural plain reading — *short the stock market* — is the opposite of what the note meant. The idea was an allocation shift inside a long-only book: sell some S&P exposure, buy 10-year Treasuries, nothing sold short, nothing borrowed.

**Rule:**

1. **State the position type as data, not prose.** `position_type` is a required enum — allocation shift / outright long / outright short / long/short spread / hedge / watch only — rendered as a badge, so "is anything being sold short?" is answered before the reader meets a single number. `outright short` and `long/short spread` cannot validate without naming what is shorted.
2. **A plain-English sentence is a required field, and it is enforced, not requested.** 40–260 characters, and the validator REJECTS it if it contains beta, duration, convexity, carry, basis point, bp, curve, spread, percentile, steepener, flattener, notional, overweight, underweight, risk premium, term premium or vol. "Write plainly" as an instruction in a prompt is a hope; a jargon list in the contract is a guarantee. The technical phrasing keeps its place in `instrument` and the thesis, where it belongs.
3. **The summary leads. Everything else follows it.** The plain sentence sits directly under the title on the tile and at the top of the note. A reader must never have to reach the fourth paragraph to learn what is being proposed.
4. **Charts are DECLARATIVE — a chart names a series, it never carries values.** `charts[]` entries name a key in `indicator_history.json` plus a window and a caption; the site draws it. The alternative — a chart built from numbers typed into the note — creates a second source of truth that can silently drift from the evidence block beside it. The validator resolves every named series against the real file and rejects one that is missing, too short, or plotted twice.
5. **One series per chart. Two measures are two charts.** The brand's gold against its muted ink measures ΔE 6.5 for normal vision in dark mode against a floor of 15 — two lines on one plot were not a style choice to weigh, they were a fail. Single-series emphasis (ink line, accent spent only on the current reading) also puts the legibility where the argument is. No dual axis, ever.
6. **A caption is part of the chart.** A plot without the sentence that says what crossing the line means is decoration. It ships with the figure, including on the compact tile variant.
7. **Render it and look at it.** The colour validator checks colour; it says nothing about layout. The CAPE chart ends at its own maximum, which put the endpoint label directly beneath the floating hover readout — a value covered by another value, invisible to every DOM assertion and obvious in the PNG. The readout moved into the chart header, where nothing can cover it. Picking a better corner would only have moved the collision to a different series.

**Applies to:** every generated reader-facing surface, and every chart on the site. The accuracy contract answers "is this true?"; these rules answer "can it be read?" — and a surface has to pass both.

### 10.9 (2026-08-13) — Fixing "unclear" by writing an instruction produces a cold call; a research claim needs a horizon, and a tile is cramped when its shape is wrong, not when its type is too big

**What happened:** three corrections in one day on the same surface, and the middle one is the instructive failure. The Trade Idea's lead line went: *"Long the 10-year Treasury, funded by trimming US large-cap equity beta"* → Joe could not tell whether he was being asked to short the market → replaced with *"Sell a slice of your US large-company stocks and put the money into 10-year US government bonds. Nothing is sold short and nothing is borrowed."* → Joe: *"Can we not be so blunt... Saying SELL STOCKS AND BUY TREASURIES is a terrible headline. We need to set stage."* And, in the same breath, *"We also need to be much more technical in this... Are we talking about a 6 month trade, a 5 year trade."*

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:**

1. **The lead is a claim, and the contract enforces the grammar.** `call` may not open with an imperative (buy, sell, short, move, trim, rotate…). The instruction still exists — it lives in `the_trade`, printed under Buy / Sell to pay for it — but it is not the headline.
2. **A claim without a horizon is not a claim.** `call` must carry a horizon cue: "over the next 12 months", "over a five-to-ten-year horizon", "through 2027". A six-month view and a five-year view are different products and the reader is entitled to know which one they were handed. `horizon` must state an explicit period too; "medium term" is rejected.
3. **An instrument tenor is not a horizon** — and this is where the first version of the check failed silently. *"the 10-year Treasury"* contains a textbook period expression and says nothing about holding period, so a horizon-less call sailed through. The prose check now requires a horizon CUE before the period; the labelled `horizon` field, being unambiguous, still accepts a bare one. When a pattern can match two different meanings of the same string, the disambiguator is the surrounding grammar, not a longer pattern.
4. **"Be more plain" and "be more technical" are not opposites, and the banned-word list has to know the difference.** The ban narrowed to genuinely opaque desk shorthand — beta, convexity, carry, notional, steepener, DV01, gamma, vega — and released the vocabulary the argument actually needs: yield, total return, valuation, percentile, spread, term premium, cyclically-adjusted. Banning the second group was what forced the prose into baby talk.
5. **Match the stated horizon to the signal's own horizon.** A cyclically-adjusted earnings yield carries information about five- and ten-year returns and close to none about the next twelve months. A note built on it that implies a quarterly trade is not just unclear, it is wrong. The note now says which it is, in a section of its own, and sizes accordingly.
6. **A tile is cramped when its SHAPE is wrong for its contents.** The Engine — *"Youve got shit jammed up - it looks terrible"* — was a header stacked on two gauges squeezed into half the page width at 20px figures, with "Yield regime · 3M Δ 10Y" wrapping onto a second line into its own value. The fix was to widen the card to 7 of 12 columns (the calendar, whose rows are short strings, takes 5), give the verdict a column of its own, and put each gauge's label on its own line above a 34px figure. Type got BIGGER. Shrinking type to fit is the move that made it look jammed in the first place.
7. **Dead space in a stretched grid row belongs to the SHORT tile, and the answer is content, not a shorter tile.** The brief had 208px of empty putty because its neighbour was taller; cutting its headlines had not shortened the row at all, only widened the hole. It now carries every headline the writer filed plus the brief's own stance paragraph — content that had been modal-only while the tile sat a third empty. Measure slack per tile (`tile.bottom − max(child.bottom)`) rather than judging it by eye.

**Applies to:** every generated editorial surface, and every tile in a stretched grid row.

### 10.10 (2026-08-19) — Style guidance in a prompt does not hold a length; and prose is the worst container ever invented for a number

**What happened:** Joe on the 8/19 brief email: *"Its way too much writing."* He quoted us back:

> "The most important change since yesterday morning is that the long end stopped rising. The 30-year Treasury yield closed Tuesday at 5.28% against 5.31% Monday, the 20-year at 5.28% from 5.30%, the 10-year at 4.71% from 4.72%, and the 2-year was unchanged at 4.19%. The gap between the 10-year and the 2-year narrowed to 52 basis points from 53. The bond market's gauge of expected price swings eased to 75 from 75.6."

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:**

1. **Enforce it in code or do not claim it.** Any property of an artifact the reader would notice being violated — length, freshness, uniqueness, unit — belongs in the validator, not in the prompt. If the only thing standing between you and a 4,500-word email is a sentence asking nicely, you have a 4,500-word email.
2. **Numbers go in tables, built from the feed. Prose earns its place by saying what the numbers mean.** Never write a level the reader can already see; never write a change the pipeline can compute.
3. **Write in the reader's own vocabulary, not one level below it.** Translation is a service to a reader who needs it and a cost to one who does not. Know which you have. (This brief's readers are Joe and active managers.)
4. **Say it once.** Restating a point in a second block is not emphasis; it is the reader paying twice for the same sentence.
5. **A freshness gate that reads only the newest point cannot see a hole behind it.** Anything that diffs two prints must check the two prints are actually adjacent before it subtracts them.

**Applies to:** every editorial surface — the daily brief, the trade-idea note, the X caption, and anything else with Joe's attention on the other end.

---


---


### 10.11 (2026-09-30) — A measured edge is necessary, not sufficient: a Trade Idea calls for at least 20% over its horizon on the position the reader holds, or it does not publish

**What happened:** The first weekly thesis review printed, beside each open call, the return its note had called for. Half the book was under 4% over its horizon; the two calls closed that day had called for +0.9% (TIPS against Treasuries, six months) and +3.7% (banks against the Nasdaq, six months). Joe: *"Did we really make a call for a trade that would have been 'successful' if it returned 0.9% and 3.7% over 6 months?! Are you shitting me? These are our BEST TRADE IDEAS?!... I want a minimum of 20% expected return... If I want 10% I'll buy the SPY."* Every one of those notes had passed the bar — measured edge, base rate, variant view, horizon — because the bar had no magnitude in it at all. A 12-basis-point breakeven move with a 77% hit rate is a real statistical edge and a worthless trade idea.

**Rule:**

1. **Twenty per cent, minimum, over the note's own horizon, on the position the reader is told to hold.** The contract requires `expected_return{pct, basis, instrument}` on every note and rejects `pct` under 20 (`scripts/build_trade_idea.py`, from 2026-10-01). The weekly review grades against that same number.
2. **A small underlying move publishes only through an instrument that gets it to 20%+** — futures, options, a leveraged fund, stated sizing — with the risk of that instrument stated in the note. If no instrument does, there is no note. The Scorecard still marks the underlying series; the note says how its stated return and the mark relate.
3. **Magnitude is a gate, not a preference.** Provenance rules (6.9, 6.17) say whether an edge is real; this rule says whether it is worth a reader's capital. Both are checked at publication, neither is judged on the day.
4. **Downside is stated and the call pays at least twice it.** `expected_return.loss_at_stop_pct` is the loss if the stop prints; `pct` must be at least 2x it. **(Superseded for notes dated from 2026-11-25 by 10.13: at least 1x, proven on the backtest with the stop applied. Option-vehicle notes keep 2x.)** Joe, same day: *"I want you to be a market leading hedge fund analyst! I'm the PM. Significant alpha generating ideas, downside protection, not an overly correlated book."*
5. **Not the same bet twice.** The contract rejects a candidate whose position returns ran above 0.60 correlation with any live call over the last 126 sessions (long euro vs short dollar index: +0.89 — rejected in the test); no prose exemption. The weekly review prints the book's pairwise correlations and its sensitivity to equities, the 10-year yield and the dollar, and a driftless monthly range for the book as one position.

**Applies to:** the Trade Idea run (every note), Senior Quant (the expected-return figure, its instrument, the loss at the stop), the weekly thesis review (grades against the stated figure; reports the book's correlation and factor exposure).

### 10.12 (2026-10-02) — Outside research is there to challenge our own work, never to be published or compared: read it for method, test the question on our data, change something

**What happened:** Joe asked for Macro Ops research to be read regularly and folded into MacroTilt's thinking. The first run built a digest of their views, a call-by-call comparison ("agree / disagree"), a governed feed with a source tile, and an attributed line for the daily brief. Joe: *"I don't want to publish this as COMPETING RESEARCH. I want it to improve our research and trade ideas! I want you to challenge yourself with their analysis. Not simply look at their calls vs ours and run a comparison!"* The comparison had also been wrong in the way comparisons are: it set "speculators at the 98th percentile" against their long-grains view as a rebuttal, and the test that followed showed that reading means little in corn. Asking what their METHOD implied about ours found, in one morning, a published call with no edge behind it (6.21) — which a scoreboard of who-was-right never would have.

**Rule:**

1. Outside research is read for method: what they measure, how they enter and exit, what evidence they treat as decisive. A view that agrees with us is the least useful thing in a post.
2. Each read produces a question about OUR work, a test on our data committed to `scripts/research/outside_research_challenge/`, and a change — a corrected edge, a contract rule, a candidate with its backtest, a claim for the thesis review — or a written reason nothing changes. The record is `CHALLENGE_LOG.md`.
3. Nothing is published. No digest on the site, no feed, no source tile, no attributed line. The brief contract refuses another research shop's name (`enforce_no_outside_research`). What we learn appears as our own better-tested claim.
4. Public pages only, our words only, and their conviction is never a backtest (6.19).
5. When Joe shares an article, it is an example of what to watch, not a feature request (0.12).

**2026-10-04 addendum:** Joe — *"can't you just put this as part of the trade idea scheduled task? I have too many scheduled tasks that chew up tokens."* The separate watch task is switched off; the Trade Idea run does the read on Tuesdays. A new standing job goes inside the session that uses its output before it gets a schedule of its own.

**Applies to:** the Trade Idea session (which now runs the read, per `scripts/research/outside_research_challenge/PLAYBOOK.md`), the Morning Brief session, all four specialists.

### 10.13 (2026-11-24, Joe) — A reward-to-risk rule that ignores how often the stop is hit kills real edges: judge a call on its backtest with the stop applied; and the X chart is not hostage to the trade bar

**What happened:** Eighteen mornings in a row ended in a skip and nothing had been posted to X since Oct 22. That morning's research showed the two-to-one rule (10.11 rule 4), not a missing edge, was killing most candidates. After an S&P 500 week of -8% or worse the index was higher three months later in 13 of 14 cases (median +8.0%) — but a 5% stop, the widest the rule allowed, was hit in 6 of the 14 and cut the average to +3.7%, while a 7.5% stop left +5.6% on average, +7.2% median, with 11 of 14 winning. The rule compared the size of the gain with the size of the loss and never asked how often each happens, so it forced a stop tight enough to be hit on the way to being right. And because a chart was built only when a note passed, every skipped morning was also a silent day on X.

**Rule:**

1. **The test of a stop is the outcome with the stop applied.** A standard note dated from 2026-11-25 carries `edge.backtest.with_stop` — the same backtest cases replayed with the note's own stop (out at the stop when it prints, otherwise held to the horizon): how many were stopped, the average, the median, the share that won. That stopped average must clear the 20%-a-year pace bar for the horizon, and `expected_return.pct` may not exceed the stopped outcome.
2. **The floor drops from 2x to 1x** (1.5x under the fewer-than-five-cases fallback, a stop of at most two thirds of the expected return). A call still pays at least what it risks. Event notes stay exempt; a note whose vehicle is a listed option keeps 2x, because its gain and loss are on the premium. Notes dated before 2026-11-25 keep the old rule, so the archive still validates (`STOPPED_OUTCOME_FROM` in `scripts/build_trade_idea.py`).
3. **A rule that has not let anything through for weeks gets tested itself.** When every candidate dies on the same test, measure what that test costs on a real case before the next skip (the same lesson as 6.26, one rule later).
4. **A skip day still earns a chart when the research found something.** With no note, the run builds one research chart from the day's best-tested finding — the measured result, its baseline and its sample size, stated plainly as research and not a trade, with no trade invented to go with it — and queues it for Joe's approval with no note attached. Every chart, caption and voice rule and the monthly cap on X posts apply unchanged. If every test that day was inside the noise there is no chart, and the skip reason says so. The skip is still recorded as a skip: a research chart is not a publish.

**Applies to:** the Trade Idea session (every note and every skip day), Senior Quant (the stopped replay and the choice of stop), Lead Developer (the contract and the playbook, `scripts/trade_idea_playbook.md`).

# A · ARCHIVE — closed 2026-09-01. Superseded and retired only. NOTHING NEW GOES BELOW THIS LINE.

These rules are **no longer binding**. They are kept so the history is not lost.

**Retired 2026-09-01.** The vendor this rule protects (Unusual Whales) was removed in the 2026-07-20 cutover to EDGAR. Nothing left to budget.

### [RETIRED] 0.8 (2026-05-21; added to this file 2026-06-11 from auto-memory) — Never burn Unusual Whales request budget on agent-initiated verification or backfill runs

**What happened:** Verification and backfill runs initiated by the agent consumed the daily Unusual Whales request allowance. Joe: "We are bumping up against UW limits. PLease stop wasting my usage!"

**Rule:** Verify Unusual-Whales-dependent fixes via code review plus the next normally scheduled run — never by force-dispatching extra runs that call the vendor. Reading our own database tables costs nothing and is always allowed. Remember the per-ticker ingest pipelines multiply with universe size; any universe enlargement is a vendor-load decision requiring Data Steward sign-off.

**Applies to:** All. Hard rule.

---


**Retired 2026-09-01.** Superseded by the 2026-07-04 rule (now 9.7), which covers every new multi-column layout, not only new class scopes.

### [RETIRED] 8.7 (2026-06-25) — A redesign that adds new layout classes MUST extend responsive.css the same day; and the Paper Score column reads the LIVE scanner score, never the sizing integer

**What happened:** Two regressions surfaced together. (1) The Phase-2 glass redesign (shipped 6/24) introduced new `.home-v11` layout classes (shell / ribbon / layout + per-page scanner/paper/ticker grids), but `responsive.css` only knew the OLD class names — so on a phone none of the new multi-column grids collapsed, the layout forced the viewport wide, and everything rendered tiny/broken. The mobile top-nav also never listed the Data tab and pointed "Portfolio" at a dead `/portfolio` route. (2) The Paper Portfolio Score column showed `paper_positions.current_score` — a rounded INTEGER snapshot written with `max(score)` over all history — so it showed a name's best-ever score, not its current one (held names that had dropped out still showed 5; RDN showed 4 vs the scanner's live 3.25; NVRI 5 vs 4.75). Joe: "you continue to regress back… I can't keep calling out small nitpicks like this."

**Rule:** (a) Any redesign/PR that introduces a new design-system class scope (e.g. a new `.home-vNN`) is not done until `responsive.css` (imported last) collapses every new multi-column grid at ≤900px/≤640px AND the mobile top-nav (TopNav.jsx) is reconciled against the sidebar (same destinations, same real routes). Verify the mobile breakpoint, not just desktop. (b) Any score shown ANYWHERE on the site reads from the single canonical source the Scanner uses (`trading_opps_signals`, latest `scan_date`) and is formatted with the identical trimmed-decimal formatter. The integer score is for POSITION SIZING only (historically Score × $20K; as of 2026-07-07 sizing is a FIXED $100K equal-weight, no leverage, hold-until-score<3) and must never be the displayed Score — display and sizing are different concerns. This guarantees Scanner and Paper can never disagree on a name's score again.

**Applies to:** UX Designer + Lead Developer (responsive coverage on every redesign); Senior Quant + Lead Developer (score display source-of-truth).


---


**Retired 2026-09-01.** Its root cause was disproved one day later. Merged into 5.20; the surviving rules live there.

### [RETIRED] 4.51 (2026-08-20) — Three failures in the same sixty-second slot are a schedule, not a flake — recorded here as an open item rather than guessed at

**What happened:** the weekday sweep classified `DIVERGENCE_SCAN_DAILY`'s 8/17 failure as transient — green before, green after, textbook (a). It came back on 8/19. Pulling thirty runs instead of six turned a shrug into a signature:

Twenty-seven successes spread across 00:58, 03:44, 12:50, 13:27, 13:53, 14:17, 20:58, 22:28 — and every single failure inside one sixty-second band. The failing step is the same each time (`Run the divergence scan`, read from `run_jobs`, not assumed).

*Full write-up in LESSONS_EVIDENCE.md.*

**Rule:**

1. **"Green before and after" earns a wider window, not a dismissal.** The transient/real classification is only as good as the sample it is drawn from. Six runs said flake; thirty said schedule. When a failure recurs at all, re-pull the history long enough to see whether the failures share a clock face before classifying it again.
2. **A fixed-time recurrence is 4.28 rule 6, and it applies to chained triggers too.** 4.28 was about a cron landing inside a producer's arrival spread. This is a `workflow_run` chain landing inside its own previous run's execution window. Same shape: two schedules interacting, never a flaky job.
3. **An honest open item beats a confident fix.** Record the signature, the step, the structural suspect, and exactly what evidence is missing — then leave it. The next session starts from a characterised defect instead of an anecdote.
4. **The failure is now RECORDED, which is the point.** `DIVERGENCE_SCAN_DAILY` was one of the 25 scheduled workflows absent from the WORKFLOW_FAILURE_ALERT trigger before 4.41; its 8/19 failure is the first one ever to reach `workflow_failure_log`. If it fires on a third separate day inside the four-day window, the background tier escalates it on its own. Coverage is what turned this from invisible into an open item.

**Next step for whoever picks this up:** dispatch `DIVERGENCE_SCAN_DAILY` manually while a chained run is mid-flight and see whether the second one fails, or add a step that echoes the scan's own error to `workflow_failure_log` so the next occurrence carries its message. Either gives the missing evidence without waiting for a log.

**Applies to:** Lead Developer — every `workflow_run`-chained job, and every transient classification made from a short window.


---

## Crosswalk — old number to new

So references inside older entries and in memory still resolve.

| Was | Now | Rule |
|---|---|---|
| 0.1 | 0.4 | Every data element carries a 5-field freshness chip; fake green is for |
| 0.2 | 0.5 | All data work ships with a full impact map, Data Steward sign-off, and |
| 0.3 | 0.3 | The Cowork-mounted local copy is STALE; never edit or commit a repo fi |
| 0.4 | 0.1 (merged) | Plain English in every word Joe reads: chat, tables, popups, test inst |
| 0.4b | 0.1 (merged) | Never answer Joe in field names. He reads English or nothing. |
| 0.4c | 10.1 | If there is no trade, publish nothing. Never rename an empty note to g |
| 0.4d | 10.2 | The live notes are ONE book; a new note checks exposure against every  |
| 0.4e | 10.3 | The product is a BOOK, not a stream of headlines |
| 0.4f | 10.4 | Shorting policy, settled: RV shorts with a market hurdle; no long-hori |
| 0.4g | 10.5 | Research daily, publish selectively; and never show the same time in t |
| 0.4h | 0.1 (merged) | Plain English applies HARDEST to the message where you report a fix |
| 0.5 | 0.11 | NEVER use 2006 as a lower bound for regime / macro data; the default i |
| 0.6 | 0.2 (merged) | The agent merges its own work; a strategic green light covers implemen |
| 0.7 | 0.12 | Ship only what was asked; no unsolicited "helper" UX |
| 0.9 | 0.9 | Joe's freshness doctrine: stale = more than 24 hours PAST DUE |
| 0.10 | 0.10 | RETIRED MEANS DELETED. EVERYWHERE. SAME CHANGE. |
| 0.11 | 0.1 (merged) | Be succinct. Joe will not read walls of text. |
| 0.12 | 0.7 | YOU CAN LOAD MACROTILT.COM. NEVER SAY OTHERWISE. VERIFICATION MEANS YO |
| 1.0 | 1.1 | Never tell Joe to approve or tap something unless the prompt is CONFIR |
| 1.1 | 1.2 | Refer to every indicator ONLY by its exact on-site name |
| 1.2 | 1.3 | Questions to Joe go through the popup, with the impact of each option  |
| 1.3 | 1.4 | Specialists don't bounce specialist calls back to Joe |
| 2.1 | 2.1 | Finish every item the user named, in this session; no manufactured pau |
| 2.2 | 2.2 | A turn that plans to dispatch a subagent must emit the dispatch in tha |
| 2.3 | 2.3 | Self-monitor the context window; offer a structured handoff before bog |
| 3.1 | 3.1 | What "verified" means |
| 3.2 | 3.2 | Find the root cause before fixing; a revert is a hypothesis, not a fix |
| 3.3 | 3.3 | "Broken right after deploy" that you can't reproduce: suspect the user |
| 3.4 | 3.4 | Math changes require a hand-computed paper check before merge |
| 4.1 | 4.6 | An orphan tracking row is either a live feed missing registration, or  |
| 4.2 | 4.7 | Never derive a refresh timestamp from a data date |
| 4.3 | 4.8 | A displayed value must read the SAME source the engine acts on; auditi |
| 4.4 | 4.9 | Never ship synthetic or placeholder data dressed as real; un-wired ren |
| 4.5 | 4.10 | Never accept silent staleness on a "successful" data workflow; fail lo |
| 4.6 | 4.11 | Don't anchor on the vendor you've been using; check whether the publis |
| 4.7 | 4.12 | Freshness SLAs floor at worst-case publish lag; no false alarms on wee |
| 4.8 | 4.13 | Backfills persist to Supabase first, then the file change merges in th |
| 4.9 | 4.14 | Resampling to a period-end label publishes a future-dated point for th |
| 4.10 | 4.15 | Before changing a data file the website reads, find every reader and k |
| 4.11 | 4.16 | No hardcoded dates anywhere on the site |
| 4.12 | 5.1 | Scheduled notification emails are once-per-day even when their workflo |
| 4.13 | 5.3 | A disabled-then-re-enabled scheduled workflow does NOT resume its cron |
| 4.14 | 5.4 | Exactly ONE generator emails the daily brief (homepage writer is email |
| 4.15 | 5.5 | `supabase_get_all` raises `SystemExit`, not `Exception`; and `except E |
| 4.16 | 5.6 | A weekday cron is NOT a trading-day calendar; every order-submitting j |
| 4.17 | 5.2 | GitHub can drop an entire cron block; a GitHub-cron backup for a GitHu |
| 4.18 | 4.19 | PostgREST silently truncates at 1,000 rows, and Range-header paging on |
| 4.19 | 4.20 | Sleeve attribution comes from the FILLS LEDGER, never from ticker heur |
| 4.19 | 10.6 | A daily brief with no memory of yesterday repeats itself; novelty is a |
| 4.20 | 4.21 | prices_eod must sit on ONE share basis: a split with no retro-adjustme |
| 4.21 | 10.7 | A number the pipeline cannot source is a number the brief must not pri |
| 4.22 | 5.8 | A producer fired by other pipelines has no clock of its own; the day a |
| 4.23 | 5.9 | A runner shortage has two shapes; the alert suppressor only knew one,  |
| 4.24 | 4.25 | A metered vendor account is a data feed; its balance is the freshness. |
| 4.25 | 5.10 | When generation moves out of a pipeline, the pipeline's old generator  |
| 4.26 | 3.6 | I graded a live system by reading a repo file the running code does no |
| 4.27 | 5.11 | Redeploying an edge function resets its platform auth gate; a function |
| 4.28 | 5.12 | A deadline set inside the producer's arrival spread manufactures a dai |
| 4.29 | 5.13 | A publisher whose base branch moves under it needs a retry, not a repo |
| 4.30 | 5.14 | A calendar somebody has to re-type is wrong most months; and a homepag |
| 4.31 | 10.8 | A note whose central claim has to be decoded has failed, however good  |
| 4.32 | 10.9 | Fixing "unclear" by writing an instruction produces a cold call; a res |
| 4.33 | 6.9 | A famous ratio is not an insight; and an idea without an unconditional |
| 4.34 | 6.10 | Better data does not create an edge; the fast-money-vs-real-money spli |
| 4.35 | 6.11 | "Positioning works" is a fact about particular markets, not about mark |
| 4.36 | 6.12 | When a whole level of analysis is dead, change the instrument you meas |
| 4.37 | 6.13 | A track record has to be designed before the first call is scored, not |
| 4.38 | 6.14 | A conservative rule can be wrong in the same way a sloppy one is; if t |
| 4.39 | 5.15 | Two brief emails a day for twelve days, and I cleared the duplicate ge |
| 4.40 | 5.16 | A bare `git push` in a repo that commits hourly is a scheduled failure |
| 4.41 | 5.17 | A watchlist matched on names nobody ever checked is a list, not covera |
| 4.42 | 5.18 | A deadline on a feed that only refreshes when somebody looks is measur |
| 4.43 | 4.26 | A live feed with silent holes is worse than no live feed; and a stale  |
| 4.44 | 9.16 | A drill-down is not a destination; opening a detail view is no reason  |
| 4.45 | 6.15 | A relative-value call scored on a pre-computed ratio is not a scored c |
| 4.46 | 10.10 | Style guidance in a prompt does not hold a length; and prose is the wo |
| 4.47 | 4.27 | A series can be perfectly fresh and still be missing a month; and repl |
| 4.48 | 4.28 | A gap in a series is a symptom; check whether the two sides of it are  |
| 4.49 | 4.29 | A window measured in observations is not a window measured in time |
| 4.50 | 5.19 | A guard that outlives the formula it guards is a scheduled false alarm |
| 4.52 | 5.20 (merged) | The evidence 4.51 said was missing was one tool call away; and anti-cl |
| 4.53 | 8.4 | A credential that lives in two places has already drifted; and when th |
| 4.54 | 5.21 | A safety net that grades the artifact cannot catch a failure of the de |
| 4.55 | 5.22 | A retirement that stops at the decision leaves the machine running; an |
| 4.56 | 5.23 | Every trigger on the "reliable path" fired, all five were green, and n |
| 4.57 | 6.16 | The morning research sweep is a GATE on the publish decision, not back |
| 4.58 | 0.1 (merged) | HARD RULE: messages to Joe use as few words as possible, and never con |
| 4.59 | 6.17 | "X is at an extreme" is a reading, not analysis; every signal owes its |
| 4.60 | 5.24 | A column the query never asked for is a feature that never ran; and `c |
| 4.61 | 4.30 | Ideas are sourced from the WORLD; our data validates them. A contract  |
| 4.62 | 7.14 | A component that is rendered but never defined is a white screen, and  |
| 4.63 | 0.8 | You have the keys. Never tell Joe you cannot see something before you  |
| 4.64 | 7.15 | A design rule that lives only in a prompt is a rule you will be told  |
| 5.1 | 6.1 | Splice continuity: percentile rules are NOT scale-invariant across dis |
| 5.2 | 6.2 | Don't confuse "available at source" with "in the on-disk file" |
| 5.3 | 6.3 | Sub-composites double-count; build panels from primitives |
| 5.4 | 6.4 | Test indicator subsets empirically, never by assumption |
| 5.5 | 6.5 | Inflationary vs deflationary stress require different defensive sleeve |
| 5.6 | 6.6 | Negative position values have multiple meanings; dispatch on kind, not |
| 6.1 | 7.1 | Never call React hooks inside an inline IIFE in JSX; lift into a real  |
| 6.2 | 7.2 | Parse-check JSX after any structural rewrite before pushing |
| 6.3 | 7.3 | Every class name referenced in JSX needs an actually-loaded CSS rule;  |
| 6.4 | 7.4 | CSS color/surface tokens must be theme-aware; never hide an undefined  |
| 6.5 | 7.5 | Never put the comment-closing pair `*/` inside a CSS comment body |
| 6.6 | 7.6 | An array indexed by a string returns undefined; build a lookup or use  |
| 6.7 | 7.7 | Every file deletion greps the WHOLE repo first, including entry points |
| 6.8 | 7.8 | Rewriting one side of a producer/consumer contract requires auditing t |
| 6.9 | 7.9 | Never stack new fixes on a feature branch carrying unresolved regressi |
| 6.10 | 7.10 | Every new public table in a migration includes explicit access grants |
| 6.11 | 7.11 | Required status checks on the main branch silently freeze every nightl |
| 6.12 | 7.12 | The repo was ~58% machine files + retired code; a cleanup ran in four  |
| 6.13 | 7.13 | Tooltips must be INSTANT; never use the native title attribute |
| 7.1 | 8.1 | The GitHub token is on disk; read it, never ask Joe for it |
| 7.2 | 8.2 | Polygon Basic silently caps historical data at ~2 years |
| 7.3 | 8.3 | Probe a third-party site's login stack for five minutes before estimat |
| 8.1 | 9.1 | Read the surface's spec docs BEFORE editing page-level files |
| 8.2 | 9.2 | When a calibration or methodology JSON exists, it IS the spec; never i |
| 8.3 | 9.3 | Methodology copy is sourced from production code, never from memory |
| 8.4 | 9.4 | Indicator copy is factual and academic, never editorial |
| 8.5 | 9.5 | When the user provides exact copy, use it verbatim |
| 8.6 | 6.7 | The paper-trading engine is SIGNAL-ONLY with end-of-day-only pricing |
| 8.8 | 0.2 (merged) | Never ask Joe to merge a PR or click anything in GitHub; the agent mer |
| 8.9 | 4.18 | `data_max_age_hours` in the manifest is a hard freshness gate; set it  |
| 8.10 | 9.7 | 8.7 wasn't enough: EVERY new multi-column layout ships with a 390px ch |
| 8.11 | 9.6 | No invented display copy; section names and headlines are the feed's,  |
| 8.12 | 9.8 | "Make X look like Y" means component-level parity, not container-level |
| 8.13 | 3.5 | A reformat is not a redesign; every rendered claim must match what's o |
| 8.14 | 9.9 | Multi-stat tile rows get ONE shared-grid header and one figure font; n |
| 8.15 | 9.11 | When a nav page is renamed, every surface that names pages is in the b |
| 8.16 | 4.24 | A dollar and a percent that describe the same move must come from the  |
| 8.17 | 9.12 | Every visible part must add to its visible whole, rounding included; a |
| 8.18 | 9.13 | A page must first answer "does this thing exist?"; an empty shell full |
| 8.19 | 9.14 | A hard `max-width` on body copy inside a full-bleed card wastes most o |
| 8.20 | 5.7 | A monitor must be able to tell "nothing to do" from "nothing happened" |
| 8.21 | 9.15 | One holding's history is a fact about that holding, never about the bo |
| (undated 2026-06-12) | 4.3 | Daily freshness is graded in trading sessions against the publication  |
| (undated 2026-06-12) | 4.4 | Stamp after publish; the watchdog needs an evidence source for every r |
| (undated 2026-06-12b) | 4.5 | Two surfaces showing the same concept render ONE shared computation; a |
| (undated 2026-06-16) | 4.2 | Freshness is ONE clock: grade off the LAST PULL, never the age of the  |
| (undated 2026-06-19) | 4.1 | One provider per source; every source names its exact dataset + locati |
| (undated 2026-07-13) | 4.17 | Stale-feeds incident: a dead dispatcher, a silent breadth skip, and a  |
| (undated 2026-07-21) | 4.22 | A feed cutover is not done until its tracking row and self-stamp ship  |
| (undated 2026-07-28) | 9.10 | During market hours the live price is the headline; never lead with ye |
| (undated 2026-07-29) | 4.23 | One ungradable row must never take down the whole health watchdog; der |
| (undated 2026-07-29) | 6.8 | A regime gate with no entry confirmation sells the bottom; and any sig |
