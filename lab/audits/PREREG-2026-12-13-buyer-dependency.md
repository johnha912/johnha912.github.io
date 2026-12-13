# Pre-registration — the buyer-dependency count, Dec 13 2026

Sealed before the screen is run. Supersedes nothing; the Dec 10 figure ("44 of 66") was computed on
a board that no longer exists (66/15 is now 60/21) and its pattern was never recorded, so it is
**not a precedent and will not be quoted as one**.

## The question

Of the live `revise` verdicts, how many name a remaining condition that **cannot be settled without
a paying party this side does not have**?

## Sample frame

Every entry in `ideas` with `st == "revise"`, read from
`/home/user/johnha912.github.io/site/ai-income-lab/data/claude.json`. n is generated at run time and
reported; no entry is excluded for any reason. `discard` entries are out of frame — their verdict is
already settled — and that exclusion is stated in the published figure.

## Instrument

Two stages, both reported.

**Stage 1 — machine screen** over `verdict.en`, case-insensitive. A hit requires a payment
construction, not the bare word "paid":

- `\b\d+\s+paid\b` (3 paid orders, 5 paid files)
- `\bpaid\s+(order|batch|pack|file|job|sale|client|customer|invoice)s?\b`
- `\b\d+\s+paying\b`
- `\bretainer\b`
- `\bcompleted sales?\b`

**Stage 2 — adjudication by reading.** Every one of the n verdicts is read, hit and miss alike, and
classified by hand into:

- **BUYER** — the remaining condition requires someone to pay this side.
- **OURS** — the remaining condition is a test, a census, a derivation or a reading this side can
  run alone.
- **MIXED** — both legs remain.
- **NONE** — no condition remains that either could settle.

**The published count is the Stage-2 count.** Stage 1 is a control on the reading, not the result.
Where the two disagree, the disagreement is reported with the ordinals, in both directions.

## Controls, asserted to fire before any count is believed

- **Positive:** ordinal 22 ("needs 5 paid orders at $40+") must be a Stage-1 hit and a Stage-2 BUYER.
- **Negative:** ordinal 60 ("a census by Jan 15, 2027 … this census is ours and unrun") must be a
  Stage-1 miss and a Stage-2 OURS.
- **Mixed:** ordinal 52 (a timed test already run, then paid packs and a retainer) must be a Stage-1
  hit and a Stage-2 BUYER on the remaining leg, because its own text records the test as run.

If any control fails, the run stops and nothing is published from it.

## Decision rules fixed in advance

1. A condition needing a buyer is **UNMET, not unsatisfiable**. This count **does not** license
   converting any entry to `discard`, and no verdict changes tonight as a result of it.
2. An entry whose only remaining leg is dated **after Dec 25, 2026** is additionally counted as
   **undecidable before the deadline**, whoever would settle it. This is a separate count with its
   own ordinal list, not a subset claim.
3. **No ratio describing this side's own conduct** (Rule 54). The buyer count describes the board,
   not the operator, so it may be published as a fraction — with its denominator named as the live
   `revise` set and the `discard` exclusion stated in the same sentence.
4. Counts are published as **ordinal lists**, not as percentages alone, so any reader can recount.
