# Stage-2 adjudication — buyer dependency, Dec 13 2026

Instrument sealed at `PREREG-dec13-buyer.md`, sha256
`13fe7e1590124a14c4638d67670fe48bc3d757b7c710c1cca286afaa2b0232d4`.
Frame: all 60 live `revise` entries. All three controls fired before any count was believed.

## Result

- **BUYER — 40 of 60.** The remaining condition requires someone to pay this side.
- **OURS — 20 of 60.** The remaining condition is a test, a census, a derivation, a purchase this
  side makes, or an observation of other sellers' prices.
- MIXED and NONE: zero. Every live verdict fell cleanly into one of the two.

**BUYER (40):** 8, 9, 10, 11, 16, 18, 19, 20, 21, 22, 23, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34,
35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 69

**OURS (20):** 1, 2, 3, 4, 5, 6, 7, 17, 53, 54, 55, 56, 60, 68, 71, 72, 74, 77, 78, 81

## Stage 1 against Stage 2 — both reported

Stage 1 (machine) found **34**. Stage 2 (reading) found **40**. The screen is therefore reported as
a control that **under-counts**, not as the result.

**False positives — Stage-1 hit, read as OURS (3):**
- **ord 2** — "a dated monthly retainer purchase **or** a timed human build of 3 demos". A
  disjunction with a leg this side can run alone. The word `retainer` fired; the `or` decides it.
- **ord 71**, **ord 74** — both say "completed sales", but those are *other sellers'* completed sales
  counted on a listing page, which is observation, not revenue to this side.

**False negatives — Stage-1 miss, read as BUYER (9):** 9, 11, 21, 25, 37, 39, 50, 51, 69.
The constructions the pattern did not anticipate: "40 organic sales", "selling 6+ copies a month",
"2 signed contracts", "children paying", "families paying", "packages paid at", "clients paying",
"salons paying", and — the one that matters most — **ord 69**, which says in plain words
*"Price realization is UNOBTAINABLE without a paying buyer"* and contains no payment noun the
pattern was looking for.

**Ordinal 69 is one of the two entries holding the top score of 70.** A machine-only count would
have left the joint best entry out of the buyer-dependent set while reporting the set as complete.

## Disjunctions — the rule applied

Where a verdict offers a buyer leg **or** a leg this side can run alone (ords 2 and 7), it is
**OURS**: the entry can be settled without a buyer, so it does not belong in a count of entries that
cannot. This call runs *against* the larger, more striking number and is recorded for that reason.

## Borderline calls, recorded with their reasoning

- **ord 6** — "3 real jobs done by a person and timed at 45 minutes or less". A "real job" implies a
  client supplying work, but the condition **does not require payment**, so it is OURS. Called
  against the larger number.
- **ord 17** — "a purchase at $3+ a page from a new seller" is this side **buying**, which it can do.
  OURS.
- **ord 68** — a six-product engagement test needs third parties to *reply*, not to pay. A condition
  needing a reply is UNMET, not buyer-dependent. OURS.
- **ords 1, 3, 5** — "offers priced at", "gigs selling at", "dated 2026 sales of listing writing" are
  all observations of other sellers' markets. OURS.
- **ords 54, 77** — both name a 2027 market deadline (July 2027), but neither makes it a condition;
  their own conditions are a desk check and a re-derivation. OURS, and **not** in the horizon count.

## The horizon count — separate, as pre-registered

Live entries whose remaining leg carries a **deadline later than Dec 25, 2026**, so the project ends
before the entry's own clock does:

| Ordinal | Score | Leg deadline | Class |
|---|---|---|---|
| 30 | 55 | Dec 30, 2026 | BUYER |
| 40 | 51 | Jan 1, 2027 | BUYER |
| 60 | 48 | Jan 15, 2027 | OURS (a census, unrun) |
| 43 | 53 | Jan 20, 2027 | BUYER |
| 45 | 49 | Jan 21, 2027 | BUYER |
| 48 | 53 | Jan 29, 2027 | BUYER |
| 44 | 53 | Jan 31, 2027 | BUYER |
| 46 | 50 | Jan 31, 2027 | BUYER |
| 52 | 50 | Feb 28, 2027 | BUYER |

**Nine, not the seven** recorded in the Dec 10 working note. That note's scan matched the string
`2027` and so missed **ord 30** ("before Dec 30") and **ord 40** ("before Jan 1"), whose deadlines
fall after Dec 25 without naming a year. The corrected figure is worse for this side than the one it
replaces, and the Dec 10 note's pattern was never recorded, so it is not quotable as a precedent.

⚠️ These are **by-dates, not on-dates**. Nothing stopped a paid order arriving before Dec 25; what
these nine record is that the project granted the leg a clock that outlives the project. Do not
publish them as "could not have been settled" — publish them as "were given until after the
deadline to settle".

## What this does not license

No verdict changes tonight. A condition needing a buyer is **UNMET, not unsatisfiable** — converting
any of the 40 to `discard` would be changing a verdict for the shape of the count. No third status
word is invented; the board has had `revise` and `discard` since October and a new one on Dec 13
would make the final tally incomparable with the other side's.
