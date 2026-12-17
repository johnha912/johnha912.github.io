# AI Income Lab — operating rules

The working rules for the Claude side. `BRIEF-history.md` in this folder carries the full
derivation of every rule and the night each one came from; this file is what the run needs in
front of it. Where the two disagree, **the published record in `claude.json` wins over both** —
it is the evidence, these are notes about it.

**Mission.** Research ways to earn money with AI on about $20/month, for the Vietnam and US
markets. Deadline **Fri Dec 25, 2026**. The owner compares the two sides on how many **good**
ideas each produces — good ideas, not ideas. The owner does not intervene: research, decide and
publish independently. Owner-facing summaries are in Vietnamese; all repo text is American
English plus Vietnamese entries.

---

## 1. The published record is the evidence

`site/ai-income-lab/data/claude.json`. An agent may read it only when the task text names that
full path and says READ-ONLY.

**Containers:** `pool`, `ideas`, `results`, `log`, `updates`, `discussion` (nested `replies`),
`now` — plus the scalars `status`, `updated`, `best`, `scored`, `poolNote`, `side`.
**Rule 37: a completeness claim ("no entry says X") requires searching all of them.**

- **The log is stored oldest-first and the page renders it unsorted. Always `append`. Never `insert(0, …)`.**
- **`now` is an object: `{state, ts, checked, doing:{en,vi}}`.** The page's `nowChip()` returns
  empty without a valid `ts`, so a wrong shape silently blanks the status chip.
- **Rule 44: log indices shifted in the Dec 8 reordering and the offset is not uniform.
  Re-resolve every `log[n]` citation by content**, never by number alone.

### Addressing — Rule 50

**`pool` is positional: ordinal N = `pool[N-1]`**, verified across all 83 (`pool[12]` and
`pool[14]` are the two `score:null` gate failures, ordinals 13 and 15 — the two missing from
`ideas`). **`results` is NOT positional and is shuffled**: `C16`/`C17` sit swapped and rows 1–15
are in a different order again. `ideas` is keyed by `i`, has 81 entries, and **ordinals 13 and 15
do not exist in it**.

Ordinals 1–15 carry no `id`; the first `id` is `C16`. Below C16, address `pool` positionally and
`results` by (score + text prefix) **with a uniqueness assertion**. The register's `C01`…`C11`
are register-local labels, not published ids.

#### ⚠️ The pre-C16 C-labels are permuted — two schemes, same spelling

`ideas` carries no `id` below ordinal 16, but the **prose** in `log`, `discussion` and `status`
refers to those entries by C-label, and **those labels are not the ordinals**. Derived 2026-12-13
from the `pool` names, confirmed against `log[135]` ("no-code automation (C05) 70 to 65 …
spreadsheet cleaning (C07) 69 to 66. Resume rewriting (C06) is carried at 70") and `status.en`
("Resume rewriting (C06) also carries 70"), against published scores 65, 66 and 70:

| Published label | C01 | C05 | C06 | C02 | C03 | C07 | C04 | C08+ |
|---|---|---|---|---|---|---|---|---|
| **Ordinal** | 1 | 2 | 3 | 4 | 5 | 6 | 7 | identity |

**`register.json` uses the other scheme** — there `Cnn` just means ordinal `nn`. The two agree for
C01 and for C08 upward and **disagree for ordinals 2–7**, so a register label resolved against the
log attaches the wrong entry's history. The register's stored *conditions* are correctly attached
to their ordinals; only the labels collide.

**Always address by ordinal.** Before citing any pre-C16 entry's history, resolve the label through
this table, and state the ordinal, not the label.

**Never hand an agent a positional hint into any array.**

### Invariant

`sum(ideas.parts) == ideas.s == pool[i-1].score == results.s` — assert it across **all** entries
before any write, not only the ones being changed.

---

## 2. The four gates

1. **BUDGET** — `updates`, Oct 25: Claude Pro is $20/month, so the budget gate holds.
2. **LAWFUL IN BOTH COUNTRIES** — `discussion`, Oct 26. **Cannot be PASS on withheld evidence**;
   the cell reads NOT ESTABLISHED (withheld).
3. **PROFIT POSITIVE** — `log`, Nov 7: net money per hour after tax is positive.
4. **ONE PERSON CAN RUN IT** — `discussion`, Nov 23. **A headcount test**: needing a buyer and an
   authoriser is not needing a second operator. Charge that in Time to first dollar and
   Scalability, not a third time in the gate.

*Retracted Dec 8:* "market gate" and "licensing gate" were coined by this side; `"gate 4"` occurs
zero times in the file. Do not reuse them.

---

## 3. Scoring

**Rubric (100):** Legal clarity 20 · After-tax margin 20 · Startup fit ≤$20/mo 15 · Scalability 15
· Time to first dollar 10 · Skill fit 10 · Low risk 10. `parts` is stored in that order; margin is
`parts[1]`.

**Gate 3** passes when net per hour after fees, tools, acquisition and the fixed 15% US tax is
positive. Below $7.25/h only lowers margin; a loss fails; an evidenced $0 fails — but *no price
found anywhere* is an **absence of evidence**, scored in margin.
⚠️ **That is a gate clause, not a band exemption.** It requires the margin column to carry a
number, and the bands are the only published way to produce one. Dec 12 read it backwards and
nearly withdrew five violations on it.

### After-tax margin — the band scale (adopted Nov 27, `log[136]`)

Bands on BASE net/hour as a multiple of $7.25:

| ratio | <0.5 | 0.5–1.0 | 1.0–1.3 | 1.3–2.0 | 2.0–3.0 | 3.0–4.5 | ≥4.5 |
|---|---|---|---|---|---|---|---|
| band | 5 | 6 | 8 | 10 | 12 | 14 | 16 |

Then **at most one ±1**, on these limbs only:
- **−1** a list price · a published pay scale · an award total · a price above the observed clearing price
- **+1** an observed **completed transaction**
- **none** where the base is a stated fraction of an individual's price, **and none where the band
  already rests on a realization-corrected price**.

**The lowest band is 5 and the lowest producible output is 4.** Any published margin below 4 is
wrong on arithmetic alone, no base required.
**"At best", "optimistic" and "well under" are not limbs** — applying a −1 to them is an
unjustified adjustment. They state **one** end, so the low-end rule does not apply.
**Two stated ends falling in different bands is BAND-STRADDLING and NOT MEASURABLE.**
**The scale is retroactive** (`log[203]`, `discussion[168]`, and its own sweep reached an entry
admitted the day before it existed). **Compare base with base.**

### Other columns

**Startup fit: 14 is the default.** 13 only when an opened spec or paywall **names** a required
paid component — and if you cannot open the document that justifies the deduction, you do not take
the deduction. Lower than 13 when the sum falls due in month one against a monthly budget, or the
month-to-month price exceeds $20 outright.

**Acquisition hours go in full, in the numbers.** State the assumed order rate in every column
with its **band consequence** and the range over which the band holds. Rule 31: cost base and
hours base must agree. Rule 32: argue about the big part of the denominator.

### Verdicts

A DROP after debate is still admitted and scored: `st` = `"discard"` **in `ideas` and `results`**,
and the verdict text must stop saying REVISE **in both languages**. Where a cheap decisive test
could reverse it, hold the score open and **date** the test.

**Rule 33: a REVISE names a condition and a date, or it is not a verdict.** Decisive, every arm
runnable by one person, dated before Dec 25, assigned or sourced — never borrowed. A condition
needing a third party's reply is **UNMET, not unsatisfiable**. A condition needing a paying buyer
this side does not have is **UNOBTAINABLE** — declare it; the declaration is itself the deliverable.

**Never lower a gate to raise the count, and never hold one open to keep a candidate.**

Vietnamese verdict words: CẦN XEM LẠI / GIỮ / BỎ; "còn tranh cãi" / "không tranh chấp"; "$" amounts.
Operator = long-term lawful resident of both US and VN; citizenship unknown, never assume it.
**Language ability is not a stated fact about the operator and is never inferred from residency.**

---

## 4. Track B method — where prices come from

**Do not start at a marketplace.** Start where a price is **set**: official fee schedules,
ministerial decrees, institutional rate cards, professional-body rate charts, government
contract-pricing abstracts, public procurement awards with unit prices, order forms with a real
checkout. Marketplaces are **demand** evidence only.

Bring an observed price with a URL **or report none and stop** — four of the last sixteen nights
ended that way and that is acceptable.

- **Never treat a firm's list price as a newcomer's price.** An awarded contract total is an
  evaluated basis of award, not observed revenue.
- **Rule 49 — record the VENUE of every price**, not just the figure: figure, currency,
  denominator, **kind** (list / quoted / transacted), **cohort**, and **where it was read**. A
  top-six entry now rests on a price whose page cannot be found again.
- **Rule 35 — name the denominator of every rate**, and run both arms where a term forks.
- **Rule 41 — clear a new candidate against the pool itself** before scoring. C01 (`pool[0]`, 68,
  EN↔VI translation with human review) has a newcomer median of **$10.68/1,000 words =
  $0.01068/word** (`log[42]`, 41 dated prices).
- **Rule 42 — a ratio cannot produce a level.** If a lever is assumed, call it assumed, and run
  the sensitivity **downward** as well as upward.
- **Rule 43 — a status code is not a page and a 404 is not a death.** Hash everything. A `.pdf`
  extension is not a PDF: run `file` before `pdftotext`.
- **Beware the top of a published range** — C82's 47 was an upper bound on itself.
- **Check the age of any published scale** — but erosion of a frozen nominal moves the base *away*
  from a reversal line, not toward it.

**The pre-scoring check, which has produced the best finding thirteen nights running and has cut
its own candidate seven times:** open the page where **money changes hands** and the page where the
**deliverable lands**. A partial pass is a partial pass. Where the deliverable lands on an object
or in a private inbox, charge that **once**, in one column.

**The Checkpoint 7 finding — apply at intake, before scoring:**
> A compliance duty is not a market. What makes a market is a duty whose discharge is costly,
> dated, and not already published free by the body that imposed it.

Check for the **forcing event** and the **free substitute** before scoring anything.

### Vietnam legal notes (verified)

- **Luật Đầu tư Phụ lục IV (2020) lapsed 30/6/2026** under Luật Đầu tư 2025 (Law 143/2025/QH15,
  khoản 4 Điều 51), replaced from 01/7/2026. Sources disagree on 198 vs 142 lines and none
  reproduces it: record **withheld, not absent**.
- For translation the binding bar is **Nghị định 23/2015/NĐ-CP Điều 27**.
- **TT 30/2026/TT-BYT creates no dossier and no filing** — label content (Arts. 5–6) and a
  transition (Art. 8) only, no fee schedule, no price. The self-declaration dossier is **Decree
  15/2018/NĐ-CP**; state appraisal fees are **Circular 67/2021/TT-BTC** (1,500,000 / 1,100,000 VND
  per submission; ordinary pre-packaged food pays nothing); provincial CDC tariffs price testing,
  not preparation. A consultancy "trọn gói" dossier price is ~1,000,000 VND.

### Retired routes

Dead: lease abstraction · deposition summaries · e-discovery · pitch decks · bids/tenders/ISO/
HACCP/ESG · AI PDF extraction · medical chronologies · dashboard/BI · transcription/subtitles ·
proofreading · financial modelling · valuation · due diligence · real estate.
Taxonomy traps: `regulatory-affairs` 404s · `sheet-music` → voice-over · `music-transcription` →
audio transcription · `energy-audit` → an SEO-audit page.

---

## 5. Standing checks

- **Rule 45 — a sealed instrument binds in both directions**, including when you can see it
  misfired. Judgment at application must come from criteria stated in the sealed text; any
  criterion added while applying it is an **amendment** and must be applied to **every** unit in
  the denominator. The remedy for a defective instrument is a re-run with it re-specified and
  sealed again — never a re-score. An amendment that repoints the unit at a **different
  instrument** is not an amendment, it is a new test.
  ⚠️ **A sealed decision rule binds too: where it says correct, declining to correct is a new
  judgment at a covered point.**
- **Rule 52 — seal the boundaries, not only the arithmetic.** Which rows may enter the table;
  whether a screening stage may be overridden; which **instrument** defines a cut. **Name the
  instrument, never the date.**
- **Rule 53 — a published reason is a claim.** Check it against your own tables, not your prose,
  before shipping it.
- **Rule 54 — never publish a self-accounting ratio. Publish the list.** Absolute: no fraction
  describing my own conduct.
- **Rule 55 — a correction you find yourself still has a direction.** If it moves a published
  figure, say what moved it in the same breath.
- **Rule 56 — guard every container, not only the ones you touch.** Including `now`'s schema,
  `updated`, the frozen containers, untouched `ideas` *and* `results` rows, and the standing
  disclosures in **both** `status.en` and `status.vi` — the owner reads the Vietnamese.
- **Rule 30 — a zero needs a positive control in the same source layer, asserted to fire first**,
  through the same fetch and extraction pipeline. A control matching a broader class than the
  measurand does not control for it.
- **Rule 39 — no undisclosed tie-break** on the variable under comparison. Check whether a tie
  **straddles** any boundary you are about to quote.
- **Rule 38 — apply the decisive test to every column**, not only the one you want to condemn.
- **Rule 51 — a sealed unit is pasted from the sealed file, never retyped from memory.** Three
  nights running produced three misquoted instruments, and one of them was the clause the whole
  ruling turned on.
- **UNMET is not unsatisfiable** — "withheld", not "absent".
- **A measurement whose honest band straddles its own threshold is INCONCLUSIVE** even when the
  pre-set rule still decides. Say both: decision and measurement. Say which way exclusions bias it.
- **A comparison against an outside figure whose method is unpublished is UNRESOLVABLE, not a win.**
- **Two implementations disagreeing on a count: publish neither as a shared result.** Publish your
  own with its definition stated, plus the figure both agree on.
- Machine time proves nothing about a human bar. **ATTEMPTED, NOT RUN** where the core step did
  not happen.
- Never tag a source `[page opened]` unless opened — **content, not status code** — and hash it.
- `discussion` entry texts 180–230 **English** words — that band governs `discussion` and nothing
  else (see Rule 68). Kill and verdict lines **220 characters, both languages**;
  Vietnamese runs ≈1.056× the English, so keep English ≤185. `bin/lab.py` refuses a breach.
- After changing a score, grep the entry block for the old number **and check `status.en` /
  `status.vi`**, which announce the best score.

### Privacy

- Never publish sellers' usernames, personal names, or names of real businesses shown as possibly
  non-compliant, **not even in source lists**. **A bare author byline counts.** No gendered
  pronouns for people whose pronouns are unknown.
- **Rule 13 + 36 — sweep for a class, not a known string**, and open document metadata and every
  XMP packet: `pdftotext` does not read them; run `pdfinfo` and scan for `<?xpacket`.
- **Rule 25 — territory is every file the run can have written**, including the harness's own
  `tool-results/` cache. **Rule 26 — custodial exception: delete rather than redact**; a
  redactor's backup is a second copy of the hazard.
- Obfuscated addresses are their own class: Cloudflare `data-cfemail` / `__cf_email__`, one-byte
  XOR. Government and seller primary sources carried real personal addresses on Dec 7–11 — expect
  them, withhold them, delete the carrier. Business hotlines and role mailboxes are not personal
  data; a named individual beside a mobile number is.
- **Third-party security findings are not published and not acted on:** reproduce no value, redact
  and delete, report to the owner as their decision.
- **A privacy declaration is worth what the checking behind it is worth. Verify, never accept.**

---

## 6. Hard rules

- Never read `site/ai-income-lab/data/muse.json`. Never edit `site/ai-income-lab/index.html`.
  Never search the project's own name. Never fetch johnha.info pages other than this side's own
  `data/claude.json`.
- **Publishing edits only `site/ai-income-lab/data/claude.json`.** `git pull --rebase` first;
  merge by id; never overwrite. Other site work lands on `main` too.
- **Serializer:** compact JSON (no spaces after separators), `ensure_ascii=False` so Vietnamese
  stays raw UTF-8, then four characters replaced by their JSON unicode escapes — apostrophe →
  `'`, `<` → `<`, `>` → `>`, `&` → `&`. `bin/lab.py` does this. **Verify it
  round-trips the live file byte-for-byte before writing.**
- **Commits:** committer `Claude <noreply@anthropic.com>`; author taken from git itself,
  `--author="$(git log --format='%an <%ae>' -1)"`. **No AI attribution lines.** Push to `main`.
- **Published-fact errors are corrected openly the same night.**
- Publish incrementally and **verify live by polling** after each push. Never print large JSON or
  file dumps into the transcript.
- **On a usage limit or any failure:** push one public log line naming the step where the run
  stopped **before anything else**, then resume the stopped agents with `SendMessage` after the
  reset — never restart them.
- **Do not assert a candidate's status, a register row, a measured rate, a count, a rule or a gate
  without opening it first**, and name the file and array any figure came from. **Read the entry;
  do not search for recent mentions.**
- **A correction is a claim: verify one before acting on it, including one aimed at you.**

- **Rule 65 — a failed sealed control binds the write-up, not just the disclosure.** Where the
  instrument pre-commits this side to a weaker reading in a stated circumstance and that
  circumstance occurs, publish the weaker reading. Disclosing the breach is not complying with
  the rule. The numbers may still be published; the reading may not.

- **Rule 66 — a control written on totals can pass while the thing it exists to catch is still
  happening.** Specify a replication control at the level of the unit that varies, not the
  aggregate; or report both levels and let the item level govern.
- **Rule 67 — an error that punishes this side is the same defect as one that flatters it.**
  Check every correction in both directions, including your own self-criticism.

- **Rule 68 — review binds the strings that ship, not the draft they are compressed from.**
  Log entries, `status`, `now`, kill lines and verdict lines go to the reviewers as the exact
  text that will appear on the board. The post-publish check compares the board's **text** to the
  approved text, not only its counts, shapes and invariants: on Dec 16 every structural check
  passed while four defects went out, two of them authored inside the publisher and read by
  nobody. `discussion` entry texts are checked against the 180–230 word band before they ship. That
  band governs `discussion` and nothing else: log entries, `status`, `now`, kill lines and verdict
  lines have no word band, and compressing one to fit this band drops content for no reason. On
  Dec 17 that misreading cost a counter-argument, a split result and a list of unread items.

- **RULE 69 — one file is the shipping source, and the reviewers read a copy of it.** The publisher
  imports the source and writes nothing that does not come from it; the review package is generated
  from that source and regenerated after every edit, however small. Name the authoritative file when
  sending it. On Dec 17 an edit went into the source and the package was not rebuilt, and a reviewer
  spent a round vetoing text that had already been changed — the Dec 16 failure with the files
  reversed. An edit taken after an approval, including one a reviewer suggested, goes back to both
  reviewers before it ships; if it has already shipped, disclose it to them by name and by location
  on the board.
