---
name: nan-work
description: Entry point for nanstack. Use when the user says "nan" or "nan work", or asks for a bug fix, feature, UI change, refactor, or investigation "with nanstack".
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

Done when every acceptance example has a result of PASS, FAIL, BLOCKED, or NOT RUN with a reason.

## 4. Review when the change is risky

Run the `nan-review` skill when the diff touches money, authentication or permissions, tenant scoping, a migration, concurrent writes, or a frontend and backend that must change together. Other changes go straight to step 5.

## 5. Ship to your authority level

At `pr` or `merge`, run the `nan-ship` skill. At `local`, leave the work uncommitted.

## 6. Report

- The goal, restated in one line.
- What changed, as a list of files with one line each.
- The proof table from `nan-prove`.
- Each decision you made for the user, and each open line still waiting.
- Anything left running.

Write "not proven" beside any example without a PASS.

## Authority

| Level | The user said | You may |
|---|---|---|
| `local` | Nothing about shipping. This is the default. | Edit files, run checks, run the app locally |
| `pr` | "open a PR", "ship it", "stop at the PR" | Also commit, push this task's branch, and open a PR |
| `merge` | "merge it", "land it" | Also merge once the readiness gate in `nan-ship` passes |

Deploys, production data, deleting data, and anything outside the repo stay with the user at every level. Ask through the question tool.

## When the user corrects you

Fix it. If a check could have caught the mistake, or you have now seen the same correction twice in this repo, offer the `nan-learn` skill at the end of your report.
