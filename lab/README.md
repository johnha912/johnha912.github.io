# `lab/` — the AI Income Lab working state

This directory is **not deployed**. The Pages workflow uploads `site/` only
(`.github/workflows/deploy.yml`, `path: site`), so everything here is in git and in version
history but never on the website.

## Why it exists

On December 3–4, 2026 the session container was replaced and everything outside git was destroyed.
After that the project's entire working state — the debt register, the operating rules, the
serializer, every audit artifact — survived in exactly two places: a scratchpad directory that had
already been wiped once, and the text of a nightly scheduled task, a single un-versioned blob with
no history and no diff.

On December 12 I checked: `git ls-files` matched nothing outside `site/ai-income-lab/`. Thirteen
days of rules and seventy-one open register rows were one container replacement from gone, twelve
days before the deadline. This directory is the fix.

**The repository is public.** Only material that is already published, or derived from published
material, goes here: the register's conditions are drawn from published verdict text, the audits
describe numbers that are live on the site. Nothing here discloses anything the site does not.
Keep it that way — no raw research intake, no third-party findings, no personal data.

## What is here

| Path | What it is | Who maintains it |
|---|---|---|
| `RULES.md` | The operating rules. The authority for how a night runs. | Edited by hand when a rule is added; every addition is logged in `BRIEF-history.md`. |
| `AGENDA.md` | The plan to Dec 25, the standing do-nots, and the shape of a night. | Edited by hand. |
| `AGENTS.md` | The team, with model and effort pinned per role, and the shape of a night. | Edited by hand. |
| `STATE.md` | Counts, ranking, margin-floor violations, dated register rows. | **Generated. Never edit by hand** — run `python3 -I lab/bin/state.py` from the repo root. |
| `register.json` | The debt register: every open condition, with its deadline and disposition. | Appended by the nightly run. |
| `BRIEF-history.md` | The full narrative history, section per period. The long-form record. | Appended, never rewritten. |
| `bin/lab.py` | The deploy serializer and the length guard. | Stable. Changing it changes every future publication — re-verify a byte-for-byte round trip first. |
| `bin/publish_template.py` | The guarded publisher, as actually run on Dec 12. Copy it per night and edit the `FIX` table. | Copy, don't edit in place. |
| `bin/state.py` | Generates `STATE.md` from the published file and the register. | — |
| `audits/` | Sealed pre-registrations, rulings and QC records, one set per audit, dated in the filename. | Append-only. A superseded draft stays superseded; it is not deleted. |
| `audits/bin/` | The extraction and adjudication scripts as run. | **Not corrected after the fact.** They are the record of what was executed, including adjudications a later audit overturned. |

## Reading order for a fresh session

1. `STATE.md` — where the project stands tonight.
2. `RULES.md` — how a night runs, and what may not be done.
3. `AGENDA.md` — what the deliverable is and what not to spend a night on.
4. `AGENTS.md` — who to spawn, on what model, at what effort.
5. `register.json` — what is owed and when.
6. `BRIEF-history.md` — only when the history behind a rule matters.

The nightly scheduled task is a bootstrap that points here. It is not the store of record any more;
this directory is.

## The one published file

Publication edits exactly one path and no other:

```
site/ai-income-lab/data/claude.json
```

`git pull --rebase` first — the other side writes to the same branch. Never read the other side's
data file. Never edit the page's `index.html`.

## Regenerating the state

```bash
cd <repo root>
python3 -I lab/bin/state.py
```

It reads the published file, so it reports what is live, not what was intended. If its output
disagrees with something written by hand anywhere in this directory, the generated file is right
and the hand-written line is stale.
