---
name: nan-ship
description: Take proven work to an open PR or a merge, within stated authority. May open a PR automatically at the end of nan-work unless the user asked to keep changes local; merging always requires explicit user words for that work.
---

# nan-ship

Calling this skill, or reaching the end of `nan-work` when the user has not asked to keep changes local, grants commit, push of this task's branch, and an open PR. Merging always requires explicit user words ("merge it", "land it") for this work. Deploys stay with the user.

## 1. Gate

The `nan-prove` report for the current head has no FAIL, and every BLOCKED or NOT RUN is explained. Without that report, run `nan-prove` first.

On the default branch, create a branch before anything else. Read `git status --short` and stage explicit paths, leaving unrelated changes alone.

## 2. Commit

Before drafting commit messages or a PR title or body, check the repo's `AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING.md`, any parent workspace `AGENTS.md` and workspace skills, and any documented PR or commit conventions. Look for `.github/pull_request_template.md` and other PR templates in `.github/`, the repo root, and `docs/`, including `PULL_REQUEST_TEMPLATE/` directories. Follow the applicable repo rules and template, including any rules about which sections to omit. Use this skill's defaults only where the repo has no rule.

Make small ordered commits in the repo's message style, read from recent history. For a bug with a test, the failing test lands before the fix.

## 3. Rebase

Rebase onto the latest base branch. When the rebase touched files that affect behavior, rerun `nan-prove`.

## 4. Open the PR

From the worktree you used for the change, confirm the current branch and intended base. Check for an existing PR for that head branch first. Where the repo has no title rule, follow the style of its merged PRs.

When the repo has no PR body rules, use:

- **Problem**, in the user's words.
- **Change**, in a few lines.
- **Proof**, with the acceptance table and anything unproven.
- **`Verification:`**, a one-line statement of what was actually run and observed on the current head (for example, `Verification: ran python3 -I check.py (ok) and verified the updated flow locally`).

Include the one-line `Verification:` line even when a repo PR template is used, unless the repo's rules explicitly forbid it.

Read the title and body for secrets and private details before submitting. Open a real PR so review bots run, unless the repo or workspace rules say to open drafts; then open a draft. Use the T3 PR tool only when it targets this worktree and branch. Otherwise, push this branch and run `gh pr create --head <branch> --base <base>` (passing `--draft` when repo or workspace rules require a draft) from the worktree with the prepared title and body. Verify the opened PR has the intended head, base, and draft state.

## Stacked PRs

- Each PR's base is its parent branch in the stack. Only the bottom PR targets the default branch.
- The stack lands bottom-up. After a lower PR merges, rebase the next PR onto the updated base, update its PR base if needed, and push with `--force-with-lease`.
- After any restack or fix on a lower PR, rebase dependent upper PRs onto their updated parent branch, rerun `nan-prove`, and re-review every affected PR (`nan-review` and review bots) before reporting it ready.

## 5. Drive it to green

Wait with the `babysit-pr` skill (`babysit-pr` never merges, enables auto-merge, or closes PRs), or with the harness's PR watcher if `babysit-pr` is unavailable. Fix a real CI failure at its cause. Give each review comment one outcome: fixed, dismissed with a written reason, or asked back to the user. Reprove after any fix that changes behavior. Use `--force-with-lease` on this branch only, after a rebase.

## 6. Readiness

All of these hold on the latest commit:

- Proof covers every change in the diff.
- Required checks are green.
- Each review thread is fixed or answered, and no review requests changes.
- The branch is up to date with the base and the host reports it mergeable.

**Push before reporting.** Unpushed commits mean not done. Before any progress or done report, push the branch and confirm the PR head SHA matches local `HEAD`.

At `pr`, leave the PR open, confirm auto-merge is off, and report it ready. At `merge`, use the repo's merge method through branch protection as configured, stay until the host reports it merged, then remove the branch and worktree you created.

## Ask the user

Use the harness's question tool when you cannot prove the change, when readiness cannot pass, or when the next step is outside your authority. Put the PR link, the blocker, and the options in the question, with your pick first.

**Reply.** The PR link, head SHA, check and review state, the proof, each decision you made, and what remains.
