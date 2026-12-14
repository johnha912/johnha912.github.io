# CEO adjudication — Dec 14, 2026 — the four contested entries

Owner instruction, Dec 14: when the two reviewers disagree badly, the CEO steps in, lists the
criteria, scores against them, and decides. This supersedes last night's "publish it both ways".

## The dispute

My screen placed 27 live entries as HUMAN-CLOCK.
- QC checked all 27 against their own text and found every one justified.
- The direction-auditor found four that do not belong: ordinals 46, 52, 53, 55, whose verdicts say
  the timed leg was already run.
Both are textually right. The cause is stale verdict text (log[175], Dec 6: "eight live verdicts in
total demanding work the record shows was already done").

## The question being scored

**Is the entry's OUTSTANDING condition — what is still unsatisfied — blocked by a human clock?**
Not "does its text mention a clock". That question is what produced the disagreement.

## Criteria, weights and anchors (fixed before any entry was scored)

Each criterion scores 0–3. Weighted total out of 33.

| # | Criterion | W | 0 | 3 |
|---|---|---|---|---|
| C1 | Does the still-unsatisfied part name a human duration bar? | 3 | no duration at all | explicit numeric bar, unsatisfied |
| C2 | What does the record say about the timed leg? | 3 | recorded run / produced / built | no run recorded |
| C3 | Is the hours ceiling intact? | 2 | struck by a checkpoint | intact and never struck |
| C4 | What does the remaining step require? | 2 | a desk check or an observation | timing a person doing the work |
| C5 | Is the clock the binding constraint? | 1 | a buyer condition also stands | no buyer half |

## Decision rule (fixed in advance)

  >= 22  HUMAN-CLOCK
  11-21  CONTESTED -> classified by the OUTSTANDING condition alone, stale text ignored
  <= 10  NOT human-clock

## Controls (must pass or the rubric is rejected, not the entries)

  ord 3  expected HIGH — undisputed human-clock, both reviewers agree
  ord 60 expected LOW  — undisputed non-clock, both reviewers agree ("This census is ours and unrun")

## Scores

| ord | C1x3 | C2x3 | C3x2 | C4x2 | C5x1 | total | band |
|---|---|---|---|---|---|---|---|
| **3** (control) | 3→9 | 2→6 | 3→6 | 2→4 | 3→3 | **28** | HUMAN-CLOCK ✓ |
| **60** (control) | 0→0 | 0→0 | 0→0 | 0→0 | 3→3 | **3** | NOT ✓ |
| 46 | 0→0 | 0→0 | 3→6 | 0→0 | 0→0 | **6** | NOT |
| 55 | 0→0 | 0→0 | 1→2 | 0→0 | 3→3 | **5** | NOT |
| 52 | 1→3 | 0→0 | 0→0 | 0→0 | 0→0 | **3** | NOT |
| 53 | 2→6 | 1→3 | 0→0 | 1→2 | 3→3 | **14** | CONTESTED |

Both controls land where they should, so the rubric discriminates and is not rejected.

### Reasons, entry by entry

**ord 46 — 6, NOT.** Verdict: "the timed draft and the home-kitchen count are run … Needs 3 paid
files at $100+ by Jan 31, 2027." The only unsatisfied condition is a buyer condition; no duration
appears in the outstanding part. C3 scores 3 because a Nov 19 log line says the 4.75-hour bar went
untested — the bar was never struck — but the verdict no longer demands it, so C1 governs.

**ord 55 — 5, NOT.** "Built; the Dec 11 check is owed." What is owed is a free-template desk check,
which is a document read. Nothing outstanding requires timing a person.

**ord 52 — 3, NOT.** "Run: produced end to end", and log[154] records Checkpoint 5 striking the
hours ceiling from its Lab row on Nov 27. What remains is 3 paid packs and a retainer.

**ord 53 — 14, CONTESTED.** The only one that is genuinely arguable: "Run; only partly produced"
leaves part of the production unfinished, and its 2.5-hour bar was struck by Checkpoint 5. Under the
tie-break it is classified by what is outstanding — the record-field desk check and finishing the
production — neither of which needs a person timed.

## Decision

All four move out of HUMAN-CLOCK. **46 and 52** join the buyer-dependent entries (both are on the
published 43). **53 and 55** become MACHINE-SETTLEABLE: what each still owes is a desk check this
side can run.

Revised counts, replacing "27 or 23, depending how you read it":

  HUMAN-CLOCK        23
  MACHINE-SETTLEABLE  6   (53, 54, 55, 56, 60, 78)
  NO TIME BAR        31
  buyer-dependent    43   (unchanged)
  settleable by this side alone, blocked by neither screen: **9** — 5, 53, 54, 55, 56, 60, 68, 72, 78
  (was 7; ordinals 53 and 55 join it)

No verdict is rewritten and no score moves. What changes is the classification and the size of the
list of work this side can still do without a buyer: nine entries, not seven.
