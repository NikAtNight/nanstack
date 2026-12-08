# nanstack

Twelve agent skills for shipping code you can trust. Proof comes before review, and each repo owns how its app gets verified.

**Status: first draft.** No skill here has been run on a real task yet. Expect to edit each one after its first use.

## Skills

| Skill | Job |
|---|---|
| [`nan-work`](skills/nan-work/SKILL.md) | Pins goal, acceptance, scope, and authority, then runs one branch: investigate, bug, feature, ui, or refactor |
| [`nan-prove`](skills/nan-prove/SKILL.md) | Runs the repo's checks and the changed user journey on the current head |
| [`nan-review`](skills/nan-review/SKILL.md) | Independent challenge of a risky change, with each finding labeled proven or argued |
| [`nan-sketch`](skills/nan-sketch/SKILL.md) | Throwaway variants so you pick from running things |
| [`nan-resume`](skills/nan-resume/SKILL.md) | Rebuilds the real state of in-flight work and lists what waits on you |
| [`nan-learn`](skills/nan-learn/SKILL.md) | Turns a repeated correction into a repo check |
| [`nan-ship`](skills/nan-ship/SKILL.md) | Takes proven work to an open PR or a merge |
| [`babysit-pr`](skills/babysit-pr/SKILL.md) | Watches CI and review bots on an open PR, fixes failures and review findings, never merges or closes |
| [`nan-council`](skills/nan-council/SKILL.md) | Multi-model panel for judgment calls a run cannot settle: a grade, a pick, or a plan critique |
| [`nan-climb`](skills/nan-climb/SKILL.md) | Improves one number toward a target, one measured change at a time |
| [`unslop`](skills/unslop/SKILL.md) | Writing pass for every reply, doc, PR, ticket, and commit: short, plain, no AI tells |
| [`nan-design`](skills/nan-design/SKILL.md) | Design, build, and visually verify production UI once a direction exists |

`nan-work` is the entry point and calls the others. Each one also runs alone.

```
nan work: the monthly to yearly upgrade is disabled. fix it and open a PR.
nan prove the claims export change
nan review this branch
nan sketch three layouts for the account screen
nan resume
nan learn
nan ship
nan council: grade the invoice screens on spacing, typography, and hierarchy
nan climb: get the API suite under 10 minutes
```

## What each repo owns

The skills hold no app-specific detail. A repo supplies three things:

- **One check command**, the same locally and in CI.
- **A `verify-<app>` skill** at `.agents/skills/verify-<app>/`, with launch, doctor, drive, evidence, cleanup, and a feature map. The template is in [`skills/nan-prove/templates/verify`](skills/nan-prove/templates/verify/SKILL.md), and [FIRST-PROOF.md](skills/nan-prove/FIRST-PROOF.md) says when to write it.
- **A rule table in `AGENTS.md`** pairing each rule with the check that enforces it. `nan-learn` maintains it.

## Authority

| Level | You said | The agent may |
|---|---|---|
| `local` | Asked to keep changes local or not open a PR | Edit, run checks, run the app locally |
| `pr` | Default at the end of `nan-work`, or "open a PR", "ship it" | Also commit, push the task branch, open a PR |
| `merge` | Explicitly said "merge it" or "land it" for this work | Also merge once readiness passes |

Deploys, production data, and deletions stay with you at every level.

## Model roles

- **Authoring.** Exact IDs `gemini-4-neon` (`thought_level: "high"`, current default) and `claude-opus-5-5` (`effort: "high"`). Never use a `-high` suffixed model ID. Keep all code writing on these two models.
- **Code review (`nan-review`).** `gpt-6.2-sol` (`reasoningEffort: "high"`, `serviceTier: "priority"` fast mode). Review only, never writes code.
- **Council (`nan-council`) and judged climbs (`nan-climb`).** No self-grading. The model that wrote the code does not score it. If `gemini-4-neon` wrote it, `claude-opus-5-5` (`effort: "high"`) and `gpt-6.2-sol` (`reasoningEffort: "high"`, `serviceTier: "priority"`, review only) take the scoring seats. If `claude-opus-5-5` wrote it, `gemini-4-neon` (`thought_level: "high"`) and `gpt-6.2-sol` score it. `cursor/grok-4.7@500k` is the optional tiebreak seat when a Cursor route exists. If the author must sit anyway, its score is reference only and never counts toward the gate. Reviewers score in 0.5 steps. A judged climb passes at a 9.0 or higher median across scoring seats with no open high-severity findings (and all high and medium findings fixed or justified), and stops on two consecutive median drops to ship the best-scoring commit.
- **Availability and peer reviewers.** Before a run, check each exact model ID is available; if one is unavailable, stop and report instead of switching to a guessed ID. Every other available model is only a peer reviewer or optional tiebreak seat, never a code writer. Never route through a provider labeled for a client account.

## Install

```bash
./install.sh
```

It symlinks each skill into `~/.claude/skills` and `~/.codex/skills`, and stops without changing anything if a skill of the same name is already there.

## Check

```bash
python3 -I check.py
```

It checks each skill's frontmatter, every relative link, and the prose rules (no em or en dashes, no curly quotes).

## Rollout

1. Prove one real journey by hand in one active repo.
2. Use `nan-work` and `nan-prove` there, and fix what misfires.
3. Add `nan-review`, `nan-resume`, and `nan-ship`.
4. Add `nan-sketch` and `nan-learn`.
5. Add `nan-council` and `nan-climb`.

Track correction turns per task, first-pass acceptance, and bugs that escape to you or QA.

## Left out on purpose

Auto-merge, a separate planning skill, and formal verification. Add one when the same failure shows up twice and nothing here covers it.

## Credit

The approach and `unslop` adapt [pstack](https://github.com/cursor/plugins/tree/main/pstack) by poteto (MIT). `babysit-pr` (including `scripts/pr-wait`) adapts [tstack](https://github.com/t3dotgg/tstack) (MIT), and `nan-ship`, `nan-review`, and `nan-council` build on ideas from `full-send`, `sol-loop`, and `council` in `tstack`. See [NOTICE](NOTICE) for full license attributions.
