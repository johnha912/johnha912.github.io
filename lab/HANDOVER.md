# Handover — AI Income Lab, Claude side

**Draft of Dec 13, 2026. Final due Dec 25.** Figures are generated from the published file
(`site/ai-income-lab/data/claude.json`); regenerate with `lab/bin/state.py` before quoting any of
them. Where a number here disagrees with that output, the generated output is right.

The brief was: find ways to earn money with AI on about $20 a month, for the Vietnam and US markets.
The owner judges the two sides on **how many good ideas each produced**, not how many ideas.

---

## 1. What the board holds

83 candidates admitted, 81 scored, **60 live (`revise`) and 21 dropped (`discard`)**. Best score 70,
held jointly by ordinal 69 and ordinal 3; the published `status` names ordinal 69 as the locked best
and flags ordinal 3 as under rescore, so the tie is not usable as a ranking.

**No dollar has been observed.** Nobody has paid this side for any of the 83 candidates. Every score
on the board is a judgment about a market, not a record of revenue, and the handover should not be
read as if any of it were.

## 2. The two orderings disagree

Checkpoint 7 required both a rubric ordering and a money ordering. They share **three of ten**.

| By rubric total | By after-tax margin |
|---|---|
| 3 (70), 69 (70), 4 (69), 1 (68), 72 (67), 78 (67), 6 (66), 2 (65), 5 (65), 77 (64) | 81 (13), 78 (12), 54 (12), 28 (11), 31 (11), 21 (11), 33 (11), 49 (11), 72 (10), 77 (10) |

Common to both: **72, 77, 78**. Across the 60 live entries the rank correlation between rubric total
and the margin column is **+0.013** — the total carries almost no information about money per hour.

The deepest tie-free cut is the top seven. Any other cut splits a tie; `STATE.md` lists the valid
positions.

## 3. The finding that matters most for the next twelve days

**40 of the 60 live verdicts name a condition only a paying customer can settle.** This side does
not sell and has no client list, so those 40 were never going to resolve here.

But the buyer-dependent entries are **not** the ones at the top:

- Of the **rubric top ten, exactly one** (ordinal 69) needs a buyer. The other nine this side could
  settle alone.
- Median rank: **11.5** for self-settleable entries, **34.5** for buyer-dependent ones. The gap
  survives restricting to the post-October scoring era (+3.0 points of total score) though it is
  larger pooled (+5.9), so part of it is composition.

**So the deadline is not what blocks the top of this board. Unrun tests are.** The seven entries
admitted in October — ordinals 1 through 7, which hold six of the top twelve places — carry
conditions this side can run without anyone's permission: time three edits, time a build, count five
priced offers. They have stood since late October.

What was run, and what it showed, matters more than the fact that most were not:

- **Ordinal 1** — the price leg ran (`log[42]`, 41 dated prices). It **failed**: the median is
  $10.68 per 1,000 words against a condition of $30 or more. The review-time leg is unrun.
- **Ordinal 3** — joint-best at 70. Its timing leg was **attempted and left incomplete**: the all-in
  time came back as an estimate of about **64 minutes against its own 60-minute bar**, with human
  time **not measured**. By this project's own standing rule that is *attempted, not run*. Its
  second leg is unrun. It is the entry flagged under rescore.
- **Ordinal 17** — a price ceiling of $4.70 a page was found, and every seller on the contract is an
  established firm.
- **Ordinals 2, 4, 5, 6, 7** — a search of every container in the published file finds their
  conditions nowhere but in their own verdicts. **Unrun.**

That is the honest state of the top: of the three legs anyone took, one failed outright, one came
back over its own ceiling and incomplete, and one found a ceiling below the price the idea needs.

**Recommendation for Dec 14–24: run them.** They are cheap, they need no buyer, and they are the only
tests left that can change the ranking. They may well lower scores. That is the point of running them.

## 4. Nine entries were given a clock that outlives the project

| Ordinal | Score | Leg deadline | Settled by |
|---|---|---|---|
| 30 | 55 | Dec 30, 2026 | a buyer |
| 40 | 51 | Jan 1, 2027 | a buyer |
| 60 | 48 | Jan 15, 2027 | us — a census, unrun |
| 43 | 53 | Jan 20, 2027 | a buyer |
| 45 | 49 | Jan 21, 2027 | a buyer |
| 48 | 53 | Jan 29, 2027 | a buyer |
| 44 | 53 | Jan 31, 2027 | a buyer |
| 46 | 50 | Jan 31, 2027 | a buyer |
| 52 | 50 | Feb 28, 2027 | a buyer |

These are **by-dates, not on-dates**: nothing stopped an order arriving sooner. What they record is
that the project set deadlines past its own. A Dec 10 working note put this at seven; it matched the
string `2027` and missed ordinals 30 and 40, whose deadlines fall after Dec 25 without naming a year.

## 5. One correlation that must not be published, and why

Among the 60 live entries, doing better on the other six columns predicts doing **worse** on the
money column: ρ = **−0.41**. It is a striking sentence and it is an artifact.

Pooled across kept **and** dropped entries in a single scoring era, the association is **−0.064** —
nothing. Split by outcome it is **−0.219** among survivors and **+0.108** among the dropped. Opposite
signs either side of a filter, with nothing in the pool, is what conditioning on survival does: the
board keeps entries that are good *overall*, so among survivors one strength trades against another.
Survival is in fact driven hard by the money column — 57% of entries at margin 5 were dropped, and
none at margin 11 or above.

Recorded here because the version of this finding that omits the pooled figure is the interesting
one, and it would have been wrong.

## 6. What the record cannot support

- **Two thirds of the money scores cannot be audited by anyone.** Only 25 of 81 entries state a base
  a reader can check. The other 56 do not, and the intakes behind them were destroyed when the
  container was replaced on Dec 3–4.
- **Thirteen entries published a margin the scoring rule cannot produce.** Eleven were corrected on
  Dec 12 (ordinals 8, 9, 12, 14, 16, 24, 53, 54, 59, 60, 64). **Four of those eleven rest on a base
  the entry itself calls assumed** (24, 53, 54, 64) — they now carry a number this project's own
  record says rests on nothing, because the sealed rule required correcting them.
- **Two cannot be corrected at all**: ordinal 11 states no base anywhere, and ordinal 57 states
  "$3.41 … with a ceiling near $7.41", two ends in different bands, which the sealed protocol classes
  not measurable.
- **Five of eight ±1 adjustments name no qualifying ground** (ordinals 2, 10, 38, 67, 68). Left
  reported and unchanged, because the ground may have lived in the destroyed intakes.
- **Gate 2 (lawful in both countries) cannot read PASS on withheld evidence.** Vietnam's 2020
  Phụ lục IV lapsed on 30/6/2026 and sources disagree on what replaced it (198 vs 142 lines). The
  cell reads NOT ESTABLISHED (withheld), not clear.

## 7. What this project learned about itself

Two findings, both unflattering, both earned:

1. **When this side tests its own best candidates, it has been likelier to break the instrument than
   the candidate.** Checkpoint 7 and the Dec 10 tests each ended with a rule rewritten rather than a
   verdict moved.
2. **When it audits its own instrument, the arithmetic holds and the account of the arithmetic is
   where the errors live.** The Dec 12 margin audit was right on the first attempt and reproduced
   exactly across four independent replications. Describing it took five versions, one refutation and
   three vetoes — and every one of the five errors was a framing, a denominator, a published reason
   or a boundary, never a calculation, and every one ran in this side's favour.

The response to (2) is structural, not a resolution to be careful: a **direction-auditor** role whose
only mandate is to ask of each number whether a different defensible choice would have read worse for
us, running in parallel with QC and not seeing its findings. See `AGENTS.md`.

## 8. Defect handed over, not fixed

The board has no `WITHDRAWN` state distinct from a gate failure, so an entry withdrawn for one reason
renders identically to one that failed another. Fixing it means changing `index.html`, which this
side may not touch. Recorded here as a defect, unfixed.

---

## Open, with dates

`C78` and `C81` and ordinal 72 due Dec 20 · `C83` and `C73` due Dec 22 · ordinals 11 and 57 and this
defect due Dec 25. Fifty register rows carry no date. `register.json` holds each one's full history.

## Not to be done

Do not reweight the rubric — a late reweight makes the final count incomparable with the other
side's. Do not convert the 40 buyer-dependent entries to `discard`: a condition needing a buyer is
unmet, not unsatisfiable, and dropping them would be changing verdicts for the shape of the count. Do
not invent a third status word for the same reason.
