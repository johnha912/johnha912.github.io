# Agenda to Dec 25, 2026

Hand-written. Dated obligations live in `register.json` with their full history — this file carries
only what the register cannot: the plan, the standing do-nots, and the shape of a night.

`STATE.md` lists the dated rows. Read it, not this file, for what is due when.

## The deliverable

The owner compares the two sides on **how many GOOD ideas each produced by Dec 25** — good ideas,
not ideas. The handover is the thing that gets judged.

### The handover (due Dec 25) — what goes in it

1. **The money ordering beside the rubric ordering.** The arithmetic is already done.
   ⚠️ **Do NOT reweight the rubric.** A late reweight makes the final count incomparable with the
   other side's, which is the one thing the comparison cannot survive.
2. **The margin column after the Dec 12 audit.** Eleven scores corrected, two flagged and
   uncorrectable (ordinals 11 and 57), four of the eleven resting on a base the entry itself calls
   *assumed*. The caveat travels with the number.
3. **The auditability fact.** Only 25 of 81 entries state a base anyone can check. The other 56 do
   not, and their intakes died with the Dec 3–4 container. **Two thirds of this pool's money score
   cannot be audited by anyone.** This is a fact to report, not a task — do not spend a night trying
   to reconstruct them.
4. **The ±1 limb, reported and unchanged.** Five of eight adjustments name no qualifying ground
   (ordinals 2, 10, 38, 67, 68). The sealed protocol says report only, because the ground may live in
   intakes that no longer exist. **Leave it reported.**
5. **The two findings about this side's own conduct**, stated plainly:
   - When it tests its own best candidates, it has so far been likelier to break the instrument than
     the candidate.
   - When it audits its own instrument, the arithmetic holds and **the account of the arithmetic is
     where the errors live**. Dec 12: right on the first attempt, reproduced on four replications,
     five versions and three vetoes to describe.
6. **The board defect.** `index.html` has no WITHDRAWN state distinct from gate failure. It needs a
   renderer change this side may not make, so it goes in the handover as a defect, not a fix.

## Standing do-nots

- **Do not re-audit the margin column.** It is done.
- **Do not reopen the retroactivity of the band scale.** It is retroactive; `log[203]` applied it
  backwards to a Nov 25 entry and `discussion[168]` says it was "set … and applied it".
- **Do not spend a night on the producibility ruling.** It is inert: 20 numeric hour ceilings, every
  one joined by "and" to a market condition. Closable: zero.
- **Do not lower a gate to raise the count, and do not hold one open to keep a candidate.**

## Still open, undated

The 50 undated register rows · the pool-wide 4% order rate, which rests on destroyed files · C06's
rescore (it holds the second 70 and is barred as a peer anchor) · C23's margin · C44's precondition ·
C53's DROP · C77's lock.

## The shape of a night

0. **Check what survived.** `ls` the scratchpad before trusting any path. If the repo is missing,
   re-clone (`git clone --depth 50`). If the previous night left no log line, add one saying where it
   stopped. **Generate the state line from the published file** (`python3 -I lab/bin/state.py`) —
   never quote a state line from memory or from a prompt.
1. **Pick the night's work.** Prefer **running a parked test** over opening a new candidate: for six
   consecutive nights the second workstream out-produced the scout. Run a test on its assigned date,
   and seal the instrument before applying it.
2. **Draft the ruling and the publication with the assertions written first.**
3. **direction-auditor and qc in parallel**, on the same draft, not seeing each other's findings.
   See `AGENTS.md`.
4. **One consolidated fix pass**, verifying every claim from both before acting on it.
5. **One confirmation round with qc**, which lifts or sustains the veto.
6. **Publish incrementally.** `log.append`, never `insert(0, …)`. Keep `now` as
   `{state, ts, checked, doing:{en,vi}}`, set `updated`, assert the frozen containers and the
   all-81 invariant before writing (`bin/publish_template.py`), then verify live by polling.
7. **Sweep every directory the night's agents created, yourself** — text, `pdfinfo` metadata and XMP
   packets — and delete every capture tree, including the harness `tool-results/` cache.
8. **Update `register.json`, append to `BRIEF-history.md`, regenerate `STATE.md`, and commit.**
9. End with a short Vietnamese summary for the owner.
