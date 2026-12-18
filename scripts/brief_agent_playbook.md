# Morning Brief — scheduled-session playbook

> **Final reply (Joe, 2026-11-18 — overrides any reporting step in the task's own instructions):** this task runs in the background. When nothing needs Joe, end the run WITH NO FINAL TEXT AT ALL: no one-liner, no "all clear", no summary, no table, no attachment, no SendUserMessage, no PushNotification. Only when something needs a decision or action from Joe: that request in bold on the first line, then at most three short lines. LESSONS 1.0.

**Who runs this:** the weekday "MacroTilt Morning Brief" scheduled Cowork task
(fires ~06:00 ET). The model runs on Joe's Claude subscription — the metered
Anthropic API is NOT used anywhere in this flow (Joe directive 2026-08-06:
no API spend on top of the subscription).

**Division of labor:** the session composes the brief. Everything after that is
the existing hardened pipeline: `scripts/build_daily_brief.py --prepare-file`
validates/normalizes, the `agent-write` edge function commits it to `main`
(Vercel deploys it), and the session itself then sends the email through the
Gmail connector (step 5b). The DAILY-BRIEF-WRITER GitHub workflow's SMTP send is
the fallback; one claim table (`brief_email_log`) keeps it to one email a day.
**The session sends exactly one email — the brief, in step 5b — and never pushes
with its own git credentials.**

**FIRST, THE EMAIL (2026-12-02): on Nov 23, 25, 27, Dec 1 and Dec 2 this session
committed the brief and ended WITHOUT sending it, because the firing message says
"never send email yourself". That sentence is out of date and is overruled here.
Your run is not finished until step 5b has sent the brief through Gmail (or
recorded a failure in brief_email_failures). The health sweep has been sending it
an hour late every time you skip it.**

**EMAIL — read this, not the firing message (Joe, 2026-11-12: "Use Gmail for
this").** Google revoked the SMTP app password on 2026-11-11 and the brief email
stopped (bug #1280). Joe's answer is to send it with Gmail from this session. The
scheduled task's stored prompt still says "never send email yourself"; that line
predates this decision and could not be edited from a scheduled run. On the email,
this file wins over the firing message, exactly as it does on the deadline.

**DEADLINE — read this, not the firing message (2026-08-25).** The brief must be
committed by **09:00 ET on the day you are running**, computed from the clock.
The scheduled task's stored prompt carries a hard-coded date next to the word
DEADLINE; that date is decoration and has been stale for weeks. It is not the
deadline and must never be reported as one. The only authority is
`BRIEF_EXPECTED_BY_HOUR_ET` in `scripts/build_daily_brief.py` (09), applied to
today. If the firing message and this file disagree about the deadline, this
file wins. Never print that stale date back to Joe — he has asked three times
for it to stop appearing.

**Canonical contract:** the accuracy contract below mirrors the `PROMPT` block
in `scripts/build_daily_brief.py`. If they ever diverge, the script is
canonical — update this file in the same commit that changes the script.

---

## VOICE — how this site writes (Joe, 2026-09-01)

Joe, on a published brief: *"I have worked in finance and markets for 25 years,
and I've never heard anyone talk like this. Don't use more words than you need
to. I much more prefer bullets than long sentences."*

The sentence that triggered it:

> **WRONG** — 52 words, and nobody on a desk speaks like this:
> "The tell was not the yield, it was what the market paid for optionality
> around a meeting fifteen days out while the front end sat perfectly still.
> Equities deferred their reaction by a session and are taking it before the
> open, into the first data the new stance has to survive."

> **RIGHT** — 27 words, three bullets, same content:
> - Vol bid into the Sep 17 FOMC. Front end unchanged.
> - Equities sat still yesterday. Moving pre-market.
> - First test today: ISM, 10:00.

### The rules

1. **Bullets by default.** Prose only where a bullet genuinely cannot carry it
   — the stance line, and nothing else. If you wrote a paragraph, try it as
   bullets first and keep the bullets.
2. **One idea per bullet. 20 words maximum.** Two ideas is two bullets.
3. **A concrete thing does the verb.** A market, an instrument, a number, a
   person. Never an abstraction. "Vol bid into the FOMC", never "what the
   market paid for optionality". "Equities sat still", never "equities
   deferred their reaction by a session".
4. **Say the thing, not the shape of the thing.** Name the instrument, the
   level, the date. If you find yourself describing the *significance* of a
   move before naming the move, you have it backwards.
5. **Cut every word that survives its own deletion.** Read the bullet without
   it; if nothing is lost, it stays deleted.
6. **No reveal structure.** The "it was not X, it was Y" inversion, "the tell
   was", "the real story is", "what actually happened is" — these are column
   openers. Lead with the fact.

### Banned constructions — the prepare step REJECTS these

| Banned | Write instead |
|---|---|
| "the tell", "the real tell", "is the tell" | name the thing directly |
| "it was not X, it was Y" | "Y." |
| "optionality" | "vol", "calls", "puts", "premium" |
| "the tape", "the podium", "the setup", "the print" as a sentence's subject | the actual instrument or event |
| "deferred its reaction", "took its medicine", markets with feelings | what the price did |
| "into the first data the new stance has to survive" | "First test: <release>, <time>." |
| "against the backdrop of", "it is worth noting", "that said" | delete |
| any sentence over 25 words | split it or cut it |
| "cash bonds shut", "cash Treasuries", "bonds shut" (Joe, 2026-11-11: "no one on planet earth has ever said cash bonds shut") | "bond market closed", "Treasuries closed" |
| "gets its vote", "AI beat the Fed" — markets voting or winning | what traded, the level, the time |

**Never coin a phrase.** If you have not heard a trader, a wire or a central
bank say it, do not write it. Use the plain words the market already uses.

**Plain English, every line (Joe, 2026-11-12).** He was sent: *"Nvidia's board
is weighing Huang's removal, and Nasdaq futures carry it."* His answer: *"the
Nasdaq futures carry it?! What does that even mean! PLAIN ENGLISH."* The same
brief also said "the 30y auction at 1:00 is the rate test" and "chip leadership
risk now stacks on a Fed pricing hikes". Every one of those is a metaphor
standing where a fact should be.

> **WRONG:** Nvidia's board is weighing Huang's removal, and Nasdaq futures carry it.
> **RIGHT:** Nvidia -6% pre-market on reports its board may replace Jensen Huang. Nasdaq 100 futures -0.9%.

The test for every line, including the headline and stance: **could Joe read
it aloud to a client without being asked "meaning what?"** If a word is doing
a job a number could do, put the number there. Markets never carry, stack,
absorb, digest, shrug off or test anything; they go up or down by an amount.
The prepare step rejects the known offenders, but the list is a backstop, not
the rule.


### Every claim carries its time

Joe, on a rewrite I offered him — *"vol bid into the sep17 FOMC.... This sounds
past tense but its only Sept 1...."* Two failures in five words.

- **A move that already happened names its session.** "Rate vol repriced
  Monday", not "vol bid".
- **A scheduled event names its date and reads as ahead.** "FOMC, Sep 16."
- **Never a verb that could be either.** If the reader has to work out whether
  it already happened, rewrite it.

**And never write an event date from memory.** The date in that example was
wrong — the calendar feed says the FOMC is **Sep 16**, not Sep 17. FOMC, CPI,
PPI, payrolls, ISM, PCE, GDP, claims, JOLTS and retail sales dates are read off
`https://macrotilt.com/econ_calendar.json`, the same feed the homepage tile
uses. The prepare step now checks every dated event mention against it and
refuses a mismatch. A wrong tense is awkward; a wrong FOMC date is a reader
missing a meeting.

**The corrected example:**

> - Rate vol repriced Monday. Front end unchanged.
> - The bid is for FOMC, Sep 16.
> - Equities flat Monday, lower pre-market.
> - First test today: ISM, 10:00.

### The test

Read it aloud as if you were saying it to a PM standing at your desk who has
about eight seconds. If you would not say it that way out loud, it does not
ship.

## Steps

**0. Gate.** Weekday + NYSE trading day only. If today is a holiday or the
prepare step exits with "not a trading day", stop quietly — the site correctly
carries the last trading day's brief. Do not force anything.

**1. Fetch the data (all public, no secrets):**
- `https://yqaqqzseepebrocgibcw.supabase.co/functions/v1/brief-latest` — prior-close indicator values (`indicators[name] = {value, as_of, unit, state, pctile_3yr}`). Source of truth for VIX, spreads, yields, FX, commodities, indices, CAPE, MOVE. **Every value here is a PRIOR CASH CLOSE.**
- `https://yqaqqzseepebrocgibcw.supabase.co/functions/v1/brief-positioning` — COT extremes, crowding, scored setups, `featurable[]`, `already_covered[]`, `fresh_insider_buys[]`, and a `novelty_rules` object. **Obey `novelty_rules` literally.**
- `https://macrotilt.com/daily_brief.json` — at run time this is the PRIOR session's brief. Its headline, news, watch, implications, and every single-name ticker are ALREADY SAID: advance those themes, never restate them.
- Web search, last 12 hours, for overnight news — only stories with a visible publication timestamp are usable for a level or an event claim.
  **How to get timestamped news (2026-11-12 — replaces the Bigdata.com connector).** Bigdata.com's free credit ran out on 2026-11-12 at 11:57 ET and Joe will not pay for it: never call it, never load its tools. The source is MacroTilt's own free headline service, which reads the publishers' public feeds (CNBC, MarketWatch, investingLive, Seeking Alpha, Benzinga, OilPrice, PR Newswire earnings releases, the Federal Reserve, the ECB, the Bank of England, the BLS) and is on the one host the scheduled sandbox always reaches (reachability from a scheduled run verified 2026-11-12):
  `curl -s -m 40 'https://yqaqqzseepebrocgibcw.supabase.co/functions/v1/news-wire?hours=12' -o /tmp/news.json`
  Options: `hours=<n>` (default 12, max 96) or `since=<ISO time with zone>` (the editions pass the last edition's `written_at`); `q=fed,treasury,oil` keeps headlines matching any term (run the full pull first, then one per theme if it is truncated: Fed and rates, oil and Iran, Europe and FX, Asia, earnings); `source=fed,ecb,boe,bls` for the official feeds only; `limit=<n>` (default 150, max 400). Each item carries `title`, `summary` (one line, may be null), `source`, `published_at` (UTC) and `published_et` — the publisher's OWN stated publication time. The service drops any item whose feed gives no time; it never stamps one with the fetch time.
  Rules: (1) only an item inside the window is usable for a level or an event claim, and the level is labelled with that item's `published_et` time; (2) a number is used only if it is printed in the headline or summary — never filled in from memory; (3) the publisher is not named in the copy (the no-outside-shop rule) unless it is the official body itself (the Fed, the ECB, the Bank of England, the BLS); (4) the fetch tool and web search may add context but never a time — a story with no visible publication time carries no level and no event claim.
  **Honest fallback — never fabricate a timestamp.** If the call fails, returns `"ok": false`, or returns no items in the window, try once more and then stop trying (never wait on it, LESSONS 0.17). Read the per-feed `sources` list: a feed with `ok: false` is simply absent. With no timed headlines at all the edition still publishes from the data feeds, and it says so plainly in its own words where the news would have gone — the morning's first `news[]` item, the midday's first bullet, or the close's first Macro & Rates bullet: "No time-stamped headlines were available for this edition; outside news is not quoted." No level, no event and no time is taken from an untimed story, and nothing is routed around a blocked site.

**2. Compose ONE JSON object** with exactly the keys the site renders
(`date`, `recap_session`, `eyebrow`, `headline`, `stance`, `news[]` as
`{head, body}`, `implications[]`, `watch[]` as `{head, body}`, `sections[]` —
exactly three, titled "Macro & Rates", "Equity Markets", "Credit & Liquidity",
each `{title, bullets[], positioning, single_name}` — and `movers` (leave `[]`).
`date`, `recap_session`, `movers`, `metrics` and `qt_book` are all written
by the prepare step — don't sweat them, and do NOT emit `metrics` or
`qt_book` yourself.

---

### WHERE THINGS LIVE (Joe, 2026-10-14) — the prepare step REJECTS a misfiled item

Joe, on the 10/14 brief: *"Why is the Brent bullet in Credit and Liquidity?
Credit and liquidity should be all around spreads — IG, HY, commercial paper,
funding rates. We have random single-name data points buried in each of these
sections: J&J in equity markets, JPM in credit. Macro & Rates should be all
about rates, FX and commodities. Why do we have ASML in two different sections?"*

| Block | What goes there | What does not |
|---|---|---|
| **Headlines** (`news[]`, max 4) | **Companies.** Earnings, fines, deals, guidance, a single stock's move. | Fed, CPI, Hormuz, yields, oil — those are section bullets. |
| **Macro & Rates** | Rates, central banks, Fed speakers, FX, commodities, and the geopolitics that moves them. Hormuz is an oil story: it lives here. | Company names, tickers. |
| **Equity Markets** | Indices, sectors, factors, futures, vol. Earnings only as a market read-through: "banks beat, stocks fell". | Company names, tickers, oil, FX. |
| **Credit & Liquidity** | IG/HY OAS, CP, SOFR-OIS, funding, dealer inventory, BDCs, bank lending and provisions in aggregate. | Oil, FX, single names. |

**Say it once, in the block where it belongs.** A company is named in one
headline or nowhere — never in a section, never in two headlines. Nothing from a
headline reappears in a section. `enforce_sections` in
`scripts/build_daily_brief.py` checks every one of these and prints the fix.

### THE PORTFOLIO BAND — written by the prepare step, not by you

The email carries one band between the snapshot and section 1, built from a
feed, not written by the model:

- **The Quality Trend Portfolio** — the 20-name single-stock paper book
  (`qt_nav_daily`): equity on $1,000,000, day move, since-inception vs the S&P,
  name count. Same account and start-date rules as the /paper page.

Do not emit `qt_book` yourself. If the prepare line says `QT book
MISSING`, the table was unreachable — say so in the report; the email simply
omits the band.

### THE ONE RULE (Joe, 2026-08-19)

**The levels and the changes are already done.** The prepare step attaches a
market-snapshot table built from the feed — 2y, 10y, **20y, 30y**, 2s10s, 10y
real, 10y breakeven, term premium, MOVE, S&P, Nasdaq, Dow, VIX, VIX term
structure, SKEW, CAPE, IG OAS, HY OAS, LQD/HYG (a FALLING ratio means HYG outperformed), SOFR-OIS, CP spread, RRP, TGA,
WTI, Brent, gold, copper, DXY, USD/JPY, EUR/USD — with each level, its
one-session change and its as-of date. (The 30y and 20y got a feed on
2026-08-21; before that you had to source them by hand every morning. Stop
doing that — they are in the table.)

*A row can be missing, and that is the table working.* A futures row whose
one-session move fails the benchmark-pair cross-check is dropped rather than
printed — 2026-09-25 Brent rolled contracts and the raw series showed -8.56% on
a day crude fell 2%. When a row is absent you may write that market as a data
line in prose, with its time, like any other figure the table does not carry.

**Never restate a row of that table in prose.** Your whole job is
the sentence *after* the numbers. If a move has no so-what, the table already
said it and you say nothing.

> **WRONG** (62 words, every number already in the table):
> "The most important change since yesterday morning is that the long end
> stopped rising. The 30-year Treasury yield closed Tuesday at 5.28% against
> 5.31% Monday, the 20-year at 5.28% from 5.30%, the 10-year at 4.71% from
> 4.72%, and the 2-year was unchanged at 4.19%. The gap between the 10-year and
> the 2-year narrowed to 52 basis points from 53. The bond market's gauge of
> expected price swings eased to 75 from 75.6."
>
> **RIGHT** (the table carries the levels, so you carry the meaning, 26 words):
> "First down day in a week at the long end, and it gets tested at 1pm: $16bn
> 20y auction into that same level. Dealer takedown, not the yield, is the tell
> — the 30y left 11.5% last week."

### WRITE FOR THE DESK (this REVERSES the old plain-English rule)

The readers are Joe and active managers. They know the terms. Use the market's
own name and stop: **MOVE**, not "the bond market's gauge of expected price
swings". **2s10s 52bp**, not "the gap between the 10-year and the 2-year".
**HY OAS**, **dealer takedown**, **days to cover**, **COT 91st %ile**. No
appositive translations, no glosses, no "which is the price of insurance
against...". Every explanatory clause you delete is one Joe does not have to
read. (The pre-2026-08-19 rule said the opposite — it is dead.)

### DATA LINES, THEN THE SO-WHAT

For any figure NOT in the snapshot (futures, a single stock, an overnight
level, a release): write the data line, not a sentence —
`Brent $91.54, +0.6% (~6am ET)` — then one sentence of what it means, only if
there is one. An observation is not a brief.

### HARD CAPS — the prepare step REFUSES a brief that breaks any of them

| field | limit |
|---|---|
| headline | **95 chars**, and a DATA LINE, not a sentence |
| stance | **200 chars**, max 2 sentences |
| section bullets | max 3, each 175 chars |
| positioning | 200 chars · single-name note 180 chars |
| news | max 4 · head 60 · body 155 |
| implications | max 2, each 190 chars |
| watch | max 4 · head 55 · body 155 |
| **any single sentence, anywhere** | **20 words** |
| **whole brief** | **700 words** (aim for 550) |

**The headline is checked for SHAPE, not just length** (`enforce_shape`). It is a
comma-separated data line — `ADP +38K, rate hike odds 66%, rate vol up 4 days` —
so it may contain **no sentence break and no closing full stop**. Two short
sentences fit inside the character cap and are still rejected. Decimals and
prices (`5.041%`, `$107.55`) are fine; a period followed by a space or the end
of the string is not.

**Every sentence in every field is capped at 20 words** (`enforce_voice`), stance
and positioning and single-name notes included. Two ideas is two sentences.
Spell numbers as numerals — "25bp", not "a quarter point"; "66%", not
"two-thirds" — the voice check rejects the words.

*(2026-09-15: this table said 140/320 and listed neither the shape rule nor the
20-word sentence cap. The script has enforced 95/200 and both rules for weeks,
so the morning session burned three validation round-trips rediscovering them.
`CAPS`, `enforce_shape` and `_SENT_MAX_WORDS` in `scripts/build_daily_brief.py`
are canonical — change them and this table in the same commit.)*

**Say it once.** The prepare step also rejects the same eight-word run appearing
in two different blocks. The 8/19 brief told the $3tn AI story four times —
stance, an Equity Markets bullet, a news item and an implication. Six blocks are
six angles on the day, not six chances to repeat one sentence.

**HARD ACCURACY CONTRACT (overrides everything else):**
1. **Sourced numbers only.** Every figure comes from the feeds above or a page fetched THIS RUN with a visible timestamp. Never from memory or an undated snippet. An omitted figure is correct; a wrong one is a failure.
2. **No direction word without two sourced points.** "Eased back", "stabilized", "rebounded", "off its highs", "steady" are path claims — write one only holding two timestamped levels where the later one supports it.
3. **Never call a level a high/record** unless a fetched source says so and no later sourced level exceeds it.
4. **Earnings are events with dates.** Confirm the report date this run. If the report is today or later, the ONLY phrasing is "reports after today's close". Never state results that have not been published.
5. **Single-stock extended-hours moves:** percent, from a story published in the last 6 hours, or not at all. Never a dollar level inferred from close + move.
6. **Self-check before returning:** name to yourself which fetch produced every number and direction word; delete anything that fails; check the brief does not contradict itself; then check every cap above.
- **Pre-market labeling:** every equity/yield/FX/commodity figure is labeled "Wednesday's close" / "overnight (~6am ET)" / "pre-market" — never a bare "up X% today" before the open.
- **Reader-facing labels only:** never print an internal field name, the word DATA, a vendor/publication/feed name, or narration of your own research state.
- **A 3-year positioning percentile is a description, not a signal (2026-10-02).** `brief-positioning` ranks against 3 years. "Corn specs at the 98th percentile" tells the reader where funds sit; it does not say corn falls. Imply a reversal only where the fade has passed the honest test in the Trade Idea playbook — today that is wheat. In corn the same reading in an uptrend was followed by higher prices more often than not.
- **A percentile is not a direction (2026-12-18).** Long or short comes from `position` ("net short 24% of open interest"), never from the percentile. The Dec 18 brief called a 24% net short "extended long" because it stood at the 85th percentile, then said a rise in yields had gone against it; a net short in Treasury futures gains when yields rise. Write the net position first, the percentile second.
- **Never name or cite another research shop.** What we learn from outside research appears as our own tested claim, from our own numbers. The prepare step refuses the name.
- **Banned words:** "washed out", "crowded" (write "extended short" / "extended long"). The prepare step also scrubs these deterministically.
- **Novelty:** open "Macro & Rates" with the single most important thing that CHANGED since the prior brief. Single names only from `featurable[]`, never from `already_covered[]` or yesterday's brief; if nothing qualifies, run without one — absence is correct.

**3. Validate through the versioned contract.** Write the JSON to
`/tmp/brief.json`, then:

```
git clone --depth 1 https://github.com/jmezzadri/market-dashboard.git /tmp/md
python3 /tmp/md/scripts/build_daily_brief.py --prepare-file /tmp/brief.json
```

Must print `prepared OK`. If it errors, fix the JSON and rerun — never submit
a brief that failed the prepare step. The prepare step forces the correct
`date`/`recap_session`, scrubs banned copy, attaches real movers, builds the
market-snapshot table from `indicator_history.json`, and attaches the
portfolio band — the Quality Trend book from `qt_nav_daily`.

If it fails on length or duplication it prints **every** overage at once — fix
them all in one rewrite. Cut whole items before shaving words: three sharp
bullets beat five hedged ones. If three rewrites still fail, drop the weakest
news item and the weakest bullet in each section and rerun; a shorter brief is
always acceptable, a late one is not.

**4. Submit.** POST the prepared file to the `agent-write` edge function
(bearer token is provided in the scheduled task's instructions — it is NOT in
this repo):

```
BODY=$(python3 - <<'EOF'
import base64, json
content = open('/tmp/brief.json','rb').read()
print(json.dumps({
  "branch": "brief/DATE",                     # brief/2026-08-07
  "commit_message": "Daily brief — DATE (subscription session)",
  "pr_title": "Daily brief — DATE",
  "pr_body": "Generated by the morning scheduled session per scripts/brief_agent_playbook.md; validated by --prepare-file.",
  "files": [{"path": "public/daily_brief.json", "content_b64": base64.b64encode(content).decode()}],
  "merge": True
}))
EOF
)
curl -s -X POST "https://yqaqqzseepebrocgibcw.supabase.co/functions/v1/agent-write" \
  -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d "$BODY"
```

**TEST MODE:** if the firing message says TEST MODE, submit with
`"merge": false`, report the PR number and diff summary, and stop — no merge,
and note that no email can result.

**5. Verify live — the JSON AND the rendered page.** First poll
`https://macrotilt.com/daily_brief.json?cb=<random>` until `date` equals today.
Vercel deploys the merge, and it can be SLOW: on 2026-11-09 the production
deploy landed 35 minutes after the merge (10:09 → 10:44 UTC) while every data
feed on the site already matched `main`. Poll for up to 45 minutes before
calling it a problem, and do not improvise a second submit, a deploy hook or a
no-op commit to "kick" it — the merge is on `main`, the email workflow reads the
committed file, and the site catches up on its own. (The `?cb=` query does not
bust Vercel's edge cache for a static file — watch the `age` header instead;
it resets to 0 when the new deployment is serving.) The email does NOT wait for
this step: send it (5b) as soon as the submit in step 4 returned a merge, then
come back here and verify the site. (2026-12-01: on Nov 23, 25, 27 and Dec 1 the
session ended minutes after its merge, before the deploy was live, and never
sent; the SMTP fallback has been dead since Nov 11, so the health sweep sent the
brief late each time.)

**Asia closes beat Asia wires (2026-11-09).** The snapshot tape carries the
Nikkei (and later the DAX) as a *Monday close* with its own % change. A wire
level from mid-session — "Nikkei +3.5%" at 12:30am ET — sat next to a tape
reading "+2.33% Mon close" on the rendered page, which is the prose-contradicts-
the-chart failure this step exists to catch. Before composing, read
`n225_index` (and `dax_index`) in `brief-latest`: if `as_of` is today, that is
the close — use it and say "at Monday's close". Quote an intraday Asian level
only when the feed does not yet carry today's close, and label its time.

Then actually LOOK at `https://macrotilt.com/`. Markup containing a string is
not verification (Joe, 2026-04-28: "verified means I looked"). Read the date
line, the headline, the market-snapshot table, the "All feeds current" chip and
the surrounding tiles, and check for stale copy, placeholder text, hard-coded
years, and numbers in prose that contradict the chart beside them.

*How to render it in this sandbox — use the helper, do not re-derive it.* The
page is client-rendered, so a plain HTTP fetch returns an empty shell. The repo
already carries the tool for this:

```
npm install --no-audit --no-fund          # fresh sandbox: node_modules is empty
node scripts/render_page.cjs https://macrotilt.com/ /tmp/home.png
```

The clone has no `node_modules`, so the install line is not optional — without
it the helper exits before Chromium is ever launched. (2026-09-14: the helper
also asked for the wrong package — `playwright` rather than the `playwright-core`
package.json declares — and died with "Cannot find module". Fixed in the same
commit as this note; if you see a missing-module error here again, the fix
belongs in the repo, not in your shell.)

It prints the page's innerText and writes a full-page screenshot. READ the
screenshot with the Read tool — innerText alone will not show a layout or
clipping problem.

**Do not hand-roll a Chromium launch.** Two separate egress failures live in
this sandbox and a fresh launch hits one or the other:

- through the container's CONNECT proxy, Chromium's tunnel is reset
  (`net::ERR_CONNECTION_RESET`);
- around it with `--no-proxy-server`, direct egress is TLS-intercepted by a CA
  Chromium's own trust store does not carry
  (`net::ERR_CERT_AUTHORITY_INVALID`, seen 2026-09-10 — the `--no-proxy-server`
  recipe this file used to recommend worked on 2026-08-25 and does not now).

`render_page.cjs` sidesteps both: it serves every request to the page from
node's `fetch`, which traverses the proxy and trusts the bundle, so Chromium
never touches the network. It also pins `executablePath` to the preinstalled
`/opt/pw-browsers/chromium`; without that the launch dies with "Executable
doesn't exist … chrome-headless-shell". Never run `playwright install`.

**If it still fails, fix it in this file and open a PR — do not fix it only in
your container.** Every firing gets a brand-new sandbox and clones this repo
fresh. A workaround applied at the shell dies with the container, so the next
morning's session rediscovers the same failure, improvises again, and reports
"fixed" again. Joe has seen that loop enough times to name it. A render fix is
finished when it is committed here, not when it works in your session. (LESSONS
2a already says the same thing from the other direction: grep the repo before
building a workaround — this helper existed for two weeks before a session
hand-built a shim proxy next to it.)

If the render genuinely fails after that, say so plainly, state what was
verified from the JSON instead, and never describe the page as visually
verified.

**5b. Send the brief email through Gmail** — as soon as step 4's submit
returned a merge (do not wait for the deploy), never in TEST MODE, and only on a
trading day. The email is rendered from the prepared file you submitted, which
is byte-for-byte the committed brief.

1. Claim today's send (Supabase MCP `execute_sql`, project yqaqqzseepebrocgibcw):
   `insert into brief_email_log (brief_date, sent_by) values ('<today, ET>', 'gmail-morning-session') on conflict do nothing returning brief_date;`
   No row back = today's email already went out. Stop here; report "already sent".
2. Render it exactly as the SMTP path would, from the prepared file:
   `cd /tmp/md/scripts && python3 build_daily_brief.py --render-email /tmp/brief.json /tmp/email`
   (its `date` must be today) and require "rendered OK". It writes `subject.txt`,
   `email.html`, `email.txt`.
3. Load the Gmail send tool with ToolSearch (query "gmail send") and send ONE
   message: to josephmezzadri@gmail.com, subject = the text of `subject.txt`,
   HTML body = `email.html` exactly as rendered (plus `email.txt` as the plain
   part if the tool takes one). Never send twice; never edit the rendered body.
   **The HTML goes in the message body — always (Joe, 2026-11-16: "yes always
   format emails. Are you insane!?").** On 2026-11-16 a session sent the plain
   text as the body with the HTML as an attachment because pasting ~33KB of HTML
   felt costly. That is a failure, not a fallback. Paste `email.html` verbatim
   into the HTML body field every time, however long it is. A plain-text-only
   email or an attached HTML file is never acceptable.
4. If the Gmail tools are missing or the send fails: release the claim
   (`delete from brief_email_log where brief_date = '<today>' and sent_by = 'gmail-morning-session';`),
   record it (`insert into brief_email_failures (brief_date, run_id, error) values ('<today>', 'gmail-morning-session', '<plain reason>');`)
   and carry on — the GitHub SMTP send is the fallback. In the report, on its own
   bold line: the brief email did not go out through Gmail, and if the Gmail tools
   were missing, Gmail needs reconnecting in Claude's connector settings.

**6. Report** in the numbered-table format, short. Joe is a management
consultant, not an engineer: nothing he reads may contain a file path, a shell
command, a command-line flag, a code snippet, a tool name or an internal field
name. Describe what happened, not how. Ping Joe only if something is broken and
genuinely needs a decision from him.

**Failure mode:** if any step fails, leave everything alone and say so in the
report. The site keeps the last good brief, and the GitHub-side freshness
alerts (WORKFLOW_FAILURE_ALERT + brief-ensure) cover staleness independently.
