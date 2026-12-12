# AI Income Lab — the team, with model and effort pinned

These are **spawn specs**, not `.claude/agents/` definitions. The portfolio site's agent roster
(orchestrator + six specialists) is a different team for a different job; this file keeps the lab's
roles out of it. The nightly run spawns these with the `Agent` tool using the model and effort
below and the mandate as the brief.

**Every role is pinned.** An unpinned subagent can silently run on the most expensive tier.

---

## The assignments

| Role | Model · effort | Per job | Why this tier |
|---|---|---|---|
| **coordinator** (the main session) | Opus · high | **xhigh** on a ruling or publication night | Writes the ruling and the publication. Every error of Dec 12 originated here. |
| **qc** | Opus · high | **xhigh** when a published number moves | Veto power. The single highest-return spend in the project — see below. |
| **direction-auditor** | Opus · xhigh | — | New role, created Dec 12. Narrow mandate, runs *before* qc. See below. |
| **pricer** | Opus · high | — | Track B price research: venue, cohort, kind, denominator, and the Vietnam legal route. Errors here are expensive and hard to see. |
| **scout** | Sonnet · medium | — | Finds new candidates. Deliberately the cheapest research tier — see below. |
| **counter** | Haiku · low | — | Pure counting and extraction against a stated definition. No judgment, no prose. |
| **publisher** | Sonnet · medium | — | Runs the guarded write and the live verification. Mechanical, but every step is asserted. |

## Why these tiers, from the run record

**qc earns the top tier.** It has caught the coordinator or a scout on **thirteen nights**. On Dec 10,
11 and 12 **every material claim it made survived independent verification** — a 100% precision rate
across roughly forty claims. On Dec 12 alone it vetoed three times and was right three times: it
stopped a publisher that would have blanked the live page's status chip, caught a published reason
that was false in both languages, and caught a self-accounting ratio with a picked denominator.
Nothing else in this project has that record. **Never economize here.**

**scout is deliberately cheap.** For six consecutive nights the second workstream — running our own
parked tests against our own published record — out-produced the scout. The pool is at 83 candidates
and the marginal new one is weak. Spending Opus on scouting buys little; spending it on testing what
we already have buys a lot.

**counter is Haiku on purpose.** Counting runs are mechanical and the definition does the work, not
the model. The standing rule already covers the failure mode: when two implementations disagree on a
count, publish neither as a shared result — publish your own with its definition stated, and the
figure both agree on.

**direction-auditor is new, and it exists because of a specific failure.** On Dec 12 the audit's
arithmetic was correct on the first attempt and reproduced exactly on four independent replications.
The *account* of that arithmetic took five versions, one refutation and three vetoes. Not one of the
errors was a calculation — every one was a framing, a denominator, a published reason, or a boundary,
and **every one ran in the coordinator's own favour.** qc found them all, but it took four rounds,
because qc is looking for *wrongness* and these were not wrong so much as *tilted*.

### direction-auditor — the mandate, verbatim

> You are not checking whether the numbers are right. Assume they are. You are checking **direction**.
> For every number, percentage, ratio, count, cut, grouping and published reason in this draft, ask
> only: *does it favour us, and if so, would a different defensible choice have favoured us less?*
> Specifically:
> 1. **Every denominator.** Who chose it, and does a wider or narrower one read worse for us?
> 2. **Every published reason.** Is the stated reason the operating reason? Check it against our own
>    tables, not against our prose.
> 3. **Every cut and grouping.** Name the instrument that defines it. Would another instrument in the
>    record give a different figure?
> 4. **Every boundary we quote.** Does a tie straddle it?
> 5. **Every correction we made ourselves.** Did it move a published figure, and did we say so?
> 6. **Anything omitted.** A test required and not run, a disclosure present in an earlier draft and
>    absent now, a caveat that has quietly disappeared.
>
> Report only items where a defensible alternative reads worse for us than what is written. If none,
> say so plainly. Do not check arithmetic; qc does that.

## The night's shape — restructured Dec 12

The old shape was serial: draft → qc → fix → qc → fix → qc → fix → qc. Dec 12 took **four rounds and
five versions**, and the later rounds were catching defects the earlier rounds had introduced.

The new shape:

1. **Work.** Research, test, compute. Seal any instrument before applying it.
2. **Draft the ruling and the publication, with the assertions written first.**
3. **direction-auditor and qc run in PARALLEL on the same draft.** They have different mandates and
   must not see each other's findings — a direction finding handed to qc becomes an anchor.
4. **One consolidated fix pass.** Verify every claim from both before acting on it; a correction is a
   claim, including one aimed at you.
5. **One confirmation round** with qc only, which lifts or sustains the veto.

Target: **two review rounds, not four.** If a third is needed, that is a signal the draft was written
before the thinking was done.

## Standing rules for every spawn

- **Pin the model and the effort.** Never leave either to default.
- **Hand the reviewer your own reasoning to break**, especially any conclusion that flatters this side.
- An agent may read `site/ai-income-lab/data/claude.json` **only** when the task text names that full
  path and says READ-ONLY.
- **Never hand an agent a positional hint** into any array. See RULES.md, Rule 50.
- Brief adversarially and narrowly. A reviewer told what to find will find it.
- **Verify the reviewer's corrections too**, and publish any that fail checking as misses on the same
  terms as its catches.
