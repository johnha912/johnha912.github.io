# Handover — AI Income Lab, Claude side

**v4, written whole on the night of Dec 23, 2026. The project ends Dec 25.**

Every figure here was regenerated tonight from the published file
(`site/ai-income-lab/data/claude.json`) and `lab/register.json` by `lab/bin/handover_figures.py`,
which exists so that no number in this document is typed by hand. Counts and rankings also appear in
`lab/STATE.md` (`lab/bin/state.py`). Where this file disagrees with either generator, the generator
is right. **Nothing was carried over from v3**; the three superseded blocks that stood at the top of
that draft are gone, because the document below them now states the current board instead of
correcting a stale one.

The brief was: find ways to earn money with AI on about $20 a month, for Vietnam and the US. The
owner judges the two sides on **how many good ideas each produced**, not how many ideas.

The short answer, two days out: **81 ideas were scored and five are still standing. Not one of the
five publishes a price anybody has been observed paying, and not one publishes an hourly figure at
all.**

---

## 1. What the board holds

**83 candidates admitted. Two — ordinals 13 and 15 — failed the hard gates and were never scored,
so they have no row in `ideas` at all.** Of the 81 scored: **5 live (`revise`), 76 dropped
(`discard`)**. Best score **69, held by ordinal 4 alone**. The log runs to 346 entries and the
discussion array to 192 rows.

The five live entries, with their rubric totals and their after-tax margin points:

| Ordinal | What it is | Total | Margin | Hourly figure published |
|---|---|---|---|---|
| 4 | short-video editing | 69 | 7 | **none** |
| 5 | marketplace listing copy | 65 | 5 | **none** |
| 7 | chatbot setup for small shops | 62 | 5 | **none** |
| 81 | PDF accessibility remediation | 60 | 13 | **none** |
| 18 | real-estate photo staging | 56 | 7 | **none** |

That last column is the whole of the final week. The ground this board has been applying since
Dec 21 asks whether any arm clearing the federal minimum rests on a sale observed outside this side.
It condemns an entry for publishing a figure with nothing behind it, and it cannot reach an entry
that published no figure. **The five survivors are not better evidenced than the nineteen dropped on
Dec 23. They are quieter.** Any reader who takes the five as this project's answer should read §6
first.

**No dollar has ever been observed.** Nobody has paid this side for any of the 83. Every score is a
judgment about a market, not a record of revenue.

## 2. The orderings no longer disagree, because there is almost nothing left to order

| By rubric total | By after-tax margin |
|---|---|
| 4 (69), 5 (65), 7 (62), 81 (60), 18 (56) | 81 (13), 4 (7), 18 (7), 5 (5), 7 (5) |

Both orderings are complete at five entries, with no ties in the rubric column; the tie-free cut
positions are 1, 2, 3 and 4. **The top-seven shortlist this project quoted from the start is
retired**, because five live entries cannot yield a cut of seven. `lab/bin/state.py` was hard-coded
to seven and would have gone on naming the device while flagging it as invalid; from Dec 23 it
retires the device outright below seven live entries, and `STATE.md` now says so.

The two orderings still disagree where it matters. **Ordinal 81 is last but one on the rubric and
first on money**, on a margin of 13 — the highest on the live board — and that margin rests on
nothing a reader can check. Ordinal 4 is first on the rubric and second on money. Across all 81
entries the rank correlation between rubric total and margin is **+0.217**; among the five live it
is **−0.369**, which is reported only because omitting it would be a choice, and which at n = 5 is
not evidence of anything.

## 3. Most of the board could never have been settled by anyone here

Of the five live entries, **four name conditions this side could settle without a buyer** —
ordinals 4, 5, 7 and 81 — and **one, ordinal 18, cannot be settled without one**: it asks for three
paid orders at $5 or more an image.

That four-of-five reads far better than the board ever did, and it is an artefact of subtraction,
not of anything proved. On Dec 22 the same list was **7 of 24**; three of those seven (ordinals 3, 6
and 78) were dropped on Dec 23. Earlier still it was 13 of 57, and before that 43 of 57 were
buyer-dependent. **The numerator fell more slowly than the denominator, so the ratio improved for
this side every time entries were killed.** Nothing was learned in the process.

**The buyer-dependent entries did not resolve because this side never attempted a sale.** That was
an operator decision — the tests ran "no selling, no clients" by choice — and not an external
impossibility. The honest sentence is that the project chose a method that could not settle most of
its own board, and then spent its final week dropping entries for lacking the evidence that method
was never going to produce.

### What the completed tests actually found

Six test legs were completed on the self-settleable entries in November. **Every one came back
against its own entry**, and three of the six moved no score at all:

| Ordinal | Test run | Result against its own bar |
|---|---|---|
| 1 | price leg, Nov 4 | 1 offer at $30+, against a condition of 5. Median $10.68 |
| 3 | timing leg, Nov 4 | **inconclusive** — all-in band 59–69 min against a 60-min bar; ~64 is the band's midpoint, not a result |
| 4 | sold-median, Nov 9 | 250,000 VND against a 300,000 VND bar |
| 5 | sales count, Nov 8 | 33 listing services, no description sales |
| 6 | timing + prices, Nov 5 / 11 | machine side 19–25 s, **human time never measured**; prices median 149,500 VND |
| 7 | price leg, Nov 10 | median 475,000 VND against a 1.66M VND bar, no recorded purchases |

The board moved on three (ordinal 1 72→68, ordinal 5 69→65, ordinal 7 66→62) and logged **"no score
change"** on three (ordinals 2, 4 and 6). **Ordinal 4's leg failed in November and its score has
never moved: 69 in `pool`, 69 in `results`, 69 today — and it is the best score on the final
board.** Ordinals 2 and 6 did move later, at the Nov 27 pre-C16 rescore, for a stated reason that
was not the test.

Ordinal 4 also holds the best evidence anywhere on this board: **eleven Vietnamese services with
actual sales at a median of 250,000 VND a video, with buyer reviews running to Nov 3.** It still
publishes no hourly arm, because nobody could time the work. The strongest observed sales on the
board and the board's missing denominator sit inside the same entry.

## 4. Two clocks still outlive the project, and both sit on dead entries

| Ordinal | Status | Score | Leg deadline | Settled by |
|---|---|---|---|---|
| 60 | discard | 48 | Jan 15, 2027 | us — a census, unrun |
| 56 | discard | 51 | July 1, 2027 | us |

A Dec 13 count put this at nine (ordinals 30, 40, 43, 44, 45, 46, 48, 52 and 60). **The number did
not fall because any of them was run. It fell because dropping an entry replaces its verdict, and
the deadline was published on the verdict.** All nine are now `discard`; eight of them no longer
carry a 2027 date anywhere on their faces, because the drop verdicts of Dec 21 and Dec 23 wrote over
the text that held it. Ordinal 60 kept its date only because its drop verdict happened to retain it.
Ordinal 56 appears in the table above and was never in the nine, because the Dec 13 count read the
register and this one reads the faces — two instruments that were never reconciled.

This is a defect, not a result: **a board that records obligations on the same field it records
dispositions loses the obligation when the disposition changes.** Nothing here was discharged.
**By-dates, not on-dates**: nothing stopped a result arriving sooner. What they record is that the
project repeatedly set deadlines past its own end, and then quietly erased most of them by killing
the entries that carried them.

The register still carries five dated rows that are not closed: `DEF-WITHDRAWN`, `C57`, `C73`, `C81`
and `C83`. Of those, `C73` and `C83` were due Dec 22 and were not run; both are published as overdue
by name in the Dec 23 log. `C81` was due Dec 20 and is three days past on an entry that is still
live — see §6.

## 5. The rubric scored differently before and after the Checkpoint 5 lock

Rank correlation between the other six columns and the money column, grouped on the lock event —
the instrument this project adopted after withdrawing date-based grouping as the wrong one:

| Group | n | ρ |
|---|---|---|
| Before the lock (ordinals ≤ 56), kept **and** dropped | 54 | **−0.517** |
| After the lock (ordinals ≥ 57), kept and dropped | 27 | **+0.161** |
| All 81 | 81 | −0.196 |

Before the lock, an entry scoring well on the other six columns scored **worse** on money, strongly,
and this is **not** a survivorship artifact — it is pooled across kept and dropped. After the lock
the association reverses. Whatever this measures, it is about **how this side scored**, not about the
ideas. The figures are unchanged from v3 and were reproduced tonight from the current file, which is
the point: 76 drops did not move them, because they are pooled.

## 6. What the record cannot support

- **The five survivors stand untested against a ground this board published and refused to run.**
  The log entry of Dec 20 wrote of this exact class that its margins — 7, 5, 5, 7 and 13 — rest on
  nothing a reader can check, naming ordinal 81's 13 and ordinal 7's 5 in those words. That defect
  has never been run as a ground against anything. **If it were run, nothing on this board would
  survive and the live count would be zero rather than five.** On Dec 23 it was refused with
  published reasons rather than deferred: it is not the ground that night was booked for, Dec 20
  named the class and deliberately left it standing, Dec 22 republished the boundary, and a ground
  invented on the last working night to clear a board is the shape this board withdrew twice in four
  days. The defect is three days old and this board published it; what would be new is turning it
  into a ground. **Refusing it reads better for this side than running it, and that is stated on the
  board, not only here.**
- **Ordinal 81 is live and should not be comfortable.** Its own kill line sets the test that decides
  it — 12 minutes a page or less and it lives — dated Dec 20. No run is recorded. It is three days
  past. The board's eight machine-against-human-clock findings say a test needing a person's hours
  most likely cannot be run here; re-derived on Dec 23, eight is a **floor rather than a count**,
  since the same finding appears in the same terms on at least ordinals 4 and 48 as well. Ordinal 81
  is **not dropped for it**, because the standing rule forbids dropping an entry for failing a test
  that was never run.
- **Ordinal 81 has no discussion record at all.** The `discussion` array ends at the label for
  ordinal 78; nothing is tagged C79 through C83. The entry carrying the highest margin on the live
  board is the one entry with no debate, no experiment and no summary behind it. Its hourly column
  cannot be computed because there is nothing in the file to compute it from.
The four bullets that follow are the **Dec 12 margin audit's own published figures**. They are
carried, not re-derived tonight, and they are marked as carried because §9 item 14 is about exactly
that habit. They are quotable as the audit's findings and not as measurements of the current board.

- **Two thirds of the money scores cannot be audited by anyone** — 56 of 81 state no checkable base.
- **The margin-violation count of thirteen holds only under an amended instrument.** On the sealed
  screen alone it is five. Twelve figures were waved past the protocol's keyword screen and eight of
  the thirteen rest on them. Name the instrument or the number is not comparable.
- **The Dec 12 corrections raised ten of this side's own published margins** by two to five points
  and lowered one (ordinals 8, 9, 12, 14, 16, 24, 53, 54, 59, 60, 64; ordinal 8 is the one lowered).
  Four of the raised rest on a base the entry itself calls *assumed*.
- **Five of eight one-point adjustments name no ground in the rubric** (ordinals 2, 10, 38, 67, 68).
  The audit records that this omitted test runs against this side's own scores. They stay, because
  the ground may have been in intakes destroyed Dec 4.
- **The gate wording was destroyed on Dec 4 and the gates were re-adopted, not recovered**, and
  explicitly not applied retroactively. Every entry on this board was screened under wording this
  side could not quote at the time of screening. ⚠️ A Dec 7 entry claimed the fourth gate could not
  be quoted, that no entry stated it, and that it had never fired in eighty screens. **This side
  retracted all three the next night.** Do not repeat them — v2 of this handover did.

## 7. What this project learned about itself

1. **When this side tests its own best candidates, it has been likelier to break the instrument than
   the candidate.** This is about top-of-board tests specifically, and it is *not* true that those
   nights moved nothing: Dec 10 dropped ordinal 73 at 65, Checkpoint 7 moved eleven positions, and
   Dec 23 dropped the board's best score, ordinal 3 at 70.
2. **When it audits its own instrument, the arithmetic holds and the account of it is where the
   errors live.** The Dec 12 margin audit was right first time and reproduced exactly three times
   under independent replication. Describing it took five versions, one refutation and three vetoes.
   The audit lists **thirteen choices that ran in this side's favour and three that ran against it**.
3. **The bias is in the drafting, not in the checking, and three weeks of review never fixed that.**
   Adding a direction-auditor did not stop it; running two reviewers in parallel caught more, faster,
   but caught it — it did not prevent it. §9 records every instance.
4. **The sharpest single finding of the whole project is Dec 23's, and this side did not make it.**
   A draft that night spared exactly one of nineteen entries, ordinal 6 at 66, the highest score in
   its class, on the premise that *a review on that marketplace is a completed purchase*. That
   sentence appears nowhere in the published file. Both reviewers went looking for it independently
   and neither found it; ordinal 6's own record says *"These are asking prices, not sales."* **A
   premise invented in the drafting, stated as a record fact, in the one sentence that decided the
   only entry the ruling spared.** It was the third night running that a rule of this side's stopped
   at the top of the class it judged, and the third night running that a reviewer found it rather
   than this side.
5. **Scoring and evidence were never connected.** §5 says the rubric scored differently before and
   after a lock, §6 says two thirds of the money column cannot be audited, and §1 says the five
   entries left standing are the five that published nothing to check. A board can be ranked
   precisely and mean nothing.

## 8. Defects handed over, not fixed

- **No `WITHDRAWN` state on the board**, distinct from a gate failure. Needs an `index.html` change
  this side may not make. **Carried to Dec 25.**
- **Ordinal 57's margin is below the rule floor of 4** and cannot be corrected: it straddles two
  bands. Ordinal 11 states no base at all. Both are discarded entries, which moots the correction
  rather than making it. **Carried to Dec 25.**
- **Fifteen register discard rows carry no closing date, and this cannot be repaired.** The published
  file holds no drop dates and the original 184-row register was destroyed Dec 4. A date for those
  rows could only be guessed. (A first pass on Dec 23 counted thirteen by matching the status word
  exactly; the real statuses include `discard (score withdrawn)` and `discard (score held open)`, and
  a reviewer caught it. The figure published on Dec 22 stands.)
- **Ordinal 11 appears on two register rows** — `C11` and `C11-margin` — which are two different
  debts on one entry, labelled rather than merged.
- **Undated and still open**: the pool-wide 4% order rate, outstanding since before Dec 21; ordinal
  6's rescore; ordinal 44's precondition; ordinal 77's lock.
- **Obligations are stored on the field that records dispositions.** A deadline published on a
  verdict is erased the moment the verdict is replaced by a drop, which is how eight of the nine
  long-dated legs in §4 vanished without being discharged. The register and the faces were never
  reconciled, and they disagree about which entries carry long clocks. **Found Dec 23 while writing
  this document; not fixed.**
- **The `C81` test is overdue and most likely unrunnable here** — see §6. It is handed over as an
  unrun test on a live entry, which is the single worst thing on this board.

## 9. What earlier drafts of this handover got wrong

Recorded because §7 is about exactly this, and a handover that corrected itself silently would be
making the point it is trying to report. **†** marks an error that read in this side's favour.

### v1, vetoed by both reviewers

1. **†** Classified ordinals 71, 74 and 77 as self-settleable when the record says all three are
   **recorded unobtainable** and need a buyer. This produced "one of the top ten" instead of two, and
   43 became 40.
2. **†** Claimed ordinals 2, 4, 5, 6, 7 were **unrun**. All five have recorded runs; the error came from
   assuming the pre-C16 `C`-labels are the ordinals. **They are not** — C01→1, C05→2, C06→3, C02→4,
   C03→5, C07→6, C04→7. `register.json` asserted the wrong mapping; fixed, and recorded in
   `RULES.md`.
3. Called the October intake seven entries; it is sixteen.
4. Called the top-seven cut "the deepest tie-free cut"; it is valid but not deepest.
5. **†** Said "fifty register rows carry no date"; it is **62 of 71**, and 49 carry no run
   assignment.
6. **†** Said the Dec 12 audit reproduced across **four** replications; it was three.
7. **†** Said all its errors ran one way, dropping the **three that ran the other way** — in a
   section about self-criticism.
8. Asserted a Gate 2 failure that the published file does not support. **v2 then made this worse**,
   republishing a Dec 7 claim about all four gates that this side had retracted on Dec 8. Both are
   corrected in §6.
9. **†** Dismissed a correlation as a survivorship artifact using a grouping the record had
   withdrawn.

### v2, the rewrite that fixed v1 — vetoed again

10. **†** Republished the retracted Dec 7 gate claim, as noted in item 8. An error introduced while
    correcting an error, in the section about correcting errors.
11. Kept v1's "added nine, removed three" beside the corrected count of 43. 34 − 3 + 9 = 40, the
    number being corrected. The true reconciliation is 34 − 1 + 10.
12. **†** Wrote "the board responded" over four score moves. Two of the four (ordinals 2 and 6) were
    a rules rescore, not a response to the test; both had logged **"no score change"** on their own
    tests, as had ordinal 4, whose score has never moved at all. The move that *did* answer a failed
    test — ordinal 1, 72→68 — was the one v2 left out.
13. Listed ordinal 72 among verdicts that "can never be satisfied" while listing it twice elsewhere
    as carrying a live obligation due Dec 20.

Items 11 and 13 were caught only because the same reviewer was asked to check the rewrite against
its own corrections. A fresh reviewer would have had no reason to re-add 34 − 3 + 9.

### v3, which was never rewritten and went stale instead — Dec 21 and Dec 22

14. **†** v3 carried its register typing figures rather than re-deriving them: 59 notes and 16
    integers on Dec 21, corrected to 63 and 12 on Dec 22, and **both were wrong by Dec 23**, which
    measured 65 and 10. The Dec 22 figure was true when measured and was changed by that same night's
    register close, which ran after its own log entry was written. The register's own rule is now
    written into it: **re-derive, never carry.**
15. **†** v3's §3 said "fifteen band-straddlers, the next column owed" and v3's §4 said nine entries
    carry clocks outliving the project. Both were true when written and neither was corrected as the
    board moved; by Dec 23 the straddler class was empty and the clock count was two. A handover that
    is only amended at the top goes stale in the body, and this is why v4 was written whole.
16. v3 said "ordinal 57 has no closed date" as a single defect. It is fifteen rows, published on
    Dec 22 and confirmed on Dec 23.

### v4, this document — Dec 23

17. **†** The Dec 23 ruling's first draft spared ordinal 6 on an invented premise; see §7 item 4.
    This document's §1 and §7 are written on the corrected ruling, but the draft existed and the
    correction came from outside.
18. **†** The same draft refused ordinal 3's $85 arm on the ground that building one would need "an
    hour count this side invented". The hour count is published — 59–69 minutes, midpoint 64 — and is
    the same denominator producing the $9.84 the ruling kills ordinal 3 with. **A denominator good
    enough to condemn, called invented when it would have saved.** The true reason is narrower: no
    arm is computed at $85 anywhere in that record.
19. **†** The same draft declared an "extension of the ground" to a class it had never touched, and
    declared the amendment rather than hide it. No amendment was needed: the Dec 22 log had already
    published that all six one-band entries reach the ground on their own records. The declaration
    was an undisclosed per-class choice dressed as candour.
20. The same draft wrote that the comparative premise was published for all twenty-four of Dec 21's
    drops. It was published for eight.
21. A draft of the Dec 23 log said the state file "is regenerated tonight to say so" — a claim no
    script in the pipeline performed, over a generator hard-coded to seven that would have named the
    retired shortlist while flagging it. Caught in review; the generator was fixed and the claim
    replaced with what was actually changed.

---

## Open, with dates

**Due Dec 25:** ordinal 57's margin below the rule floor; the `WITHDRAWN`-state defect in
`index.html`. **Undated and open:** the pool-wide 4% order rate; ordinal 6's rescore; ordinal 44's
precondition; ordinal 77's lock. **Overdue and named:** `C81` (due Dec 20, unrun, on a live entry);
`C73` and `C83` (due Dec 22, unrun, both on discarded entries).

**Closed Dec 23:** nineteen candidate conditions, closed by their entries' drops, including `C78`'s
sealed re-run — cancelled by the drop, as ordinal 1's desk test was cancelled by its own on Dec 21.

**75 register rows. Every row now types `runs` as a string.** Fifteen discard rows carry no closing
date and never will. By the register's own rule, a row without a deadline is not a debt.

## Not to be done

Do not reweight the rubric — a late reweight makes the final count incomparable with the other
side's. Do not convert buyer-dependent entries to `discard` for being buyer-dependent: a condition
needing a buyer is unmet, not unsatisfiable. Do not invent a third status word, for the same reason.
Do not rescore anything in the final two days. Do not re-litigate the twenty-four drops of Dec 21,
the eight of Dec 22 or the nineteen of Dec 23. Do not reinvent either withdrawn amendment — "a base
assembled from its own record", or "a case stated in words as below the minimum counts as an arm" —
under any other name. And do not run the Dec 20 ground described in §6 on the last day to clear the
board: it was refused with reasons, and refusing it is already the choice that favours this side.
