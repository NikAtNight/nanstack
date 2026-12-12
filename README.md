# nanstack

Describe the outcome in your own words. The agent chooses the relevant skills from your request and the conversation. A question gets an answer. A request to change something gets a scoped change and verification.

## Skills

| Skill | Job |
|---|---|
| [`nan-work`](skills/nan-work/SKILL.md) | Pins goal, acceptance, scope, and authority, then runs one branch: investigate, bug, feature, ui, or refactor |
| [`nan-decide`](skills/nan-decide/SKILL.md) | Weighs a proposal against reuse and leaving things alone |
| [`nan-challenge`](skills/nan-challenge/SKILL.md) | Tests competing explanations on comparable evidence |
| [`nan-simplify`](skills/nan-simplify/SKILL.md) | Finds duplicate controls, flows or code and checks what removal would cost |
| [`nan-parity`](skills/nan-parity/SKILL.md) | Compares old and new behavior before changing a shared path |
| [`nan-personas`](skills/nan-personas/SKILL.md) | Tests assumptions across roles, devices and user choices |
| [`nan-stack`](skills/nan-stack/SKILL.md) | Maps branch dependencies, compatibility and landing order |
| [`nan-prove`](skills/nan-prove/SKILL.md) | Runs the repo's checks and the changed user journey on the current head |
| [`nan-review`](skills/nan-review/SKILL.md) | Independent challenge of a risky change, with each finding labeled proven or argued |
| [`nan-sketch`](skills/nan-sketch/SKILL.md) | Throwaway variants so you pick from running things |
| [`nan-resume`](skills/nan-resume/SKILL.md) | Rebuilds the real state of in-flight work and lists what waits on you |
| [`nan-learn`](skills/nan-learn/SKILL.md) | Turns a repeated correction into a repo check |
| [`nan-ship`](skills/nan-ship/SKILL.md) | Takes proven work to an open PR or a merge |
| [`babysit-pr`](skills/babysit-pr/SKILL.md) | Watches CI and reviews, with separate permission for fixes or publication |
| [`nan-council`](skills/nan-council/SKILL.md) | Multi-model panel for judgment calls a run cannot settle: a grade, a pick, or a plan critique |
| [`nan-climb`](skills/nan-climb/SKILL.md) | Improves one number toward a target, one measured change at a time |
| [`unslop`](skills/unslop/SKILL.md) | Writing pass for every reply, doc, PR, ticket, and commit: short, plain, no AI tells |
| [`nan-design`](skills/nan-design/SKILL.md) | Design, build, and visually verify production UI once a direction exists |

## Try the routing

In a fresh session, ask which skills would apply to each example without executing it. Check both the choice and where the agent would stop. Explicit skill names still work.

| Request | Expected response |
|---|---|
| "Why is this run still short?" | `nan-challenge` checks whether the two recordings are independent. No edits. |
| "Should we switch databases?" | `nan-decide` compares costs and gives a reason to revisit the decision. |
| "Show me three simpler headers first." | `nan-sketch` shows alternatives and waits. `nan-design` takes over when asked to build. |
| "Rebuild this without changing the API. Does it work for both roles?" | `nan-work` uses `nan-parity` and `nan-personas` before implementation, then `nan-prove`. |
| "How much faster is CI?" | `nan-prove` measures the change. "Get CI under 45 seconds" uses `nan-climb`. |
| "Is this stack ready to merge?" | `nan-resume` checks status and `nan-stack` checks dependencies. No merge or watch. |
| "Commit and push this." | `nan-ship` stops after verifying the remote head. No PR. |

## What each repo owns

The skills hold no app-specific detail. A repo supplies three things:

- **One check command**, the same locally and in CI.
- **A `verify-<app>` skill** at `.agents/skills/verify-<app>/`, with launch, doctor, drive, evidence, cleanup, and a feature map. The template is in [`skills/nan-prove/templates/verify`](skills/nan-prove/templates/verify/SKILL.md), and [FIRST-PROOF.md](skills/nan-prove/FIRST-PROOF.md) says when to write it.
- **A rule table in `AGENTS.md`** pairing each rule with the check that enforces it. `nan-learn` maintains it.

## Authority

A skill can run automatically without granting any extra permissions. Changes stay local and uncommitted by default. Name each Git, publishing or deployment action you want. See [authority](skills/nan-work/SKILL.md#authority).

## Model roles

GPT-6.3 Astra on High leads by default and can edit code directly. Gemini 4 Neon handles performance improvements. Claude Opus 5.5 handles all other delegated work, including code review. See [model roles](skills/nan-work/SKILL.md#model-roles) for exact IDs and High settings.

The [council](skills/nan-council/SKILL.md) uses all three models. Authors never score their own work. If Astra wrote the change, Gemini and Opus score it. A grade needs at least two independent scores.

[Judged climbs](skills/nan-climb/SKILL.md) use the same council and half-point scores. Passing requires a median of at least 9.0, no open high-severity findings, and all high and medium findings fixed or justified. Two consecutive median drops end the climb.

## Install

```bash
./install.sh
```

It symlinks each skill into `~/.claude/skills` and `~/.codex/skills`, and stops without changing anything if a skill of the same name is already there.

If the host only lists skill names, add this line to its agent instructions and start a new session.

> For software tasks, use `nan-work` to route the request and follow only the skills that match the user's intent. Reassess on follow-ups. Skill selection never grants permission to act.

## Check

```bash
python3 -I check.py
```

It checks each skill's frontmatter, every relative link, and the prose rules (no em or en dashes, no curly quotes).

## Credit

The approach and `unslop` adapt [pstack](https://github.com/cursor/plugins/tree/main/pstack) by poteto (MIT). `babysit-pr` (including `scripts/pr-wait`) adapts [tstack](https://github.com/t3dotgg/tstack) (MIT), and `nan-ship`, `nan-review`, and `nan-council` build on ideas from `full-send`, `sol-loop`, and `council` in `tstack`. See [NOTICE](NOTICE) for full license attributions.
