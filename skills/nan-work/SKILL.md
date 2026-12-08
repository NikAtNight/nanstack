---
name: nan-work
description: Default workflow for any coding task, including bug fixes, features, refactors, UI changes, and investigations. Trigger automatically on coding requests without waiting for "nan" or "with nanstack".
---

# nan-work

Own one task from request to proof. Every branch ends at the same gate. The `nan-prove` skill reports each acceptance example, and you report done only for the ones that passed.

## 1. Pin the task

Open your first reply with these four lines, then keep working. If the repo or workspace rules require a plan and a stop for approval before code, post that plan after these lines and stop.

- **Goal.** The user's problem in your own words, and who notices when it is solved.
- **Acceptance.** One to five examples a user or a command can observe. "A monthly plan upgrades to yearly and the next invoice shows the yearly price" is an example. "Billing works" is a wish.
- **Scope.** The smallest change you expect to make, and what stays untouched.
- **Authority.** The level from the Authority section.

A business rule you had to guess is an open line. Pricing, permissions, and what a status means are business rules. Ask each open line once through the harness's question tool, with your recommended answer first, and carry on with everything that does not depend on the answer.

For a fully specified one-line edit, one sentence covering goal and acceptance is enough.

Done when all four lines are written and every acceptance example names what will be observed.

## 2. Pick one branch

**Branch check.** Before the first edit, confirm the worktree and branch belong to this task. Refuse to edit on `main` (or the default branch) or in the main checkout; fetch the latest `main` and start a new worktree and task branch off it first.

Read the matching file and follow its steps in order.

| The request is | Branch |
|---|---|
| A question about how or why something works, with no change asked | [investigate](playbooks/investigate.md) |
| Something that worked, or should work, and does not | [bug](playbooks/bug.md) |
| New or changed behavior | [feature](playbooks/feature.md) |
| A change the user will judge by looking at it | [ui](playbooks/ui.md) |
| A structure change that keeps behavior the same | [refactor](playbooks/refactor.md) |

A feature with new screens runs the feature branch first, then the ui branch for the screens.

Two requests go to their own skills. A judgment call with no run that could settle it goes to `nan-council`. A request to move one number toward a target goes to `nan-climb`.

## 3. Prove

Run the `nan-prove` skill against the acceptance examples from step 1. An edit after a proof resets it, so prove the final head.

**Test bar.** A temporary repro that is run on the current head and then removed counts as proof. Add a permanent test only when it is worth keeping long term. Do not add tests just to answer reviewers.

Done when every acceptance example has a result of PASS, FAIL, BLOCKED, or NOT RUN with a reason.

## 4. Review when the change is risky

Run the `nan-review` skill when the diff touches money, authentication or permissions, tenant scoping, a migration, concurrent writes, or a frontend and backend that must change together. Other changes go straight to step 5.

## 5. Ship to your authority level

At the end of `nan-work`, you may run `nan-ship` automatically to commit, push the task branch, and open a PR unless the user asked to keep changes local. At `local`, leave the work uncommitted. Merging always requires explicit user words for that work.

## 6. Report

- The goal, restated in one line.
- What changed, as a list of files with one line each.
- The proof table from `nan-prove`.
- **Skills used.** Which nanstack skills were actually invoked and whether each helped, plus any skipped and why.
- Each decision you made for the user, and each open line still waiting.
- Anything left running.

Write "not proven" beside any example without a PASS.

## Authority

| Level | The user said | You may |
|---|---|---|
| `local` | User asked to keep changes local or not open a PR | Edit files, run checks, run the app locally, leave work uncommitted |
| `pr` | Default at the end of `nan-work`, or user said "open a PR", "ship it", "stop at the PR" | Also commit, push this task's branch, and open a PR through `nan-ship` |
| `merge` | User explicitly said "merge it" or "land it" for this work | Also merge once the readiness gate in `nan-ship` passes |

Deploys, production data, deleting data, and anything outside the repo stay with the user at every level. Ask through the question tool.

## Model roles

- **Code authoring.** Use exact model IDs `gemini-4-neon` (`thought_level: "high"`, current default) or `claude-opus-5-5` (`effort: "high"`). Never use a `-high` suffixed model ID. Keep all code-writing work and coding subagents on these two models.
- **Code review and council scoring.** Use `gpt-6.2-sol` (`reasoningEffort: "high"`, `serviceTier: "priority"` fast mode) for `nan-review` and as a scoring reviewer on `nan-council`. Never use `gpt-6.2-sol` to write or edit code.
- **Availability check.** Before any delegated run, verify each exact model ID is available; if one is unavailable, stop and report instead of switching to a guessed ID.
- **No self-grading.** The model that wrote the code never scores it in `nan-council` or `nan-climb`. If it must sit anyway, mark it as the author and count its score for reference only.
- **Peer reviewers and tiebreak.** Every other available model, including `cursor/grok-4.7@500k`, is only a peer reviewer or optional tiebreak seat on `nan-council`, never a code writer. Never route through a provider labeled for a client account.

## When the user corrects you

Fix it. If a check could have caught the mistake, or you have now seen the same correction twice in this repo, offer the `nan-learn` skill at the end of your report. Repo-specific rules belong in that repo's `AGENTS.md`, not in `nanstack` (see `nan-learn`).
