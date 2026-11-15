---
name: nan-ship
description: Take proven work to an open PR or a merge, within stated authority. Use when the user says "nan ship", asks to open a PR and get it green, or asks to merge or land proven work.
---

# nan-ship

Calling this skill grants commit, push of this task's branch, and an open PR. Merging needs the user to have said merge or land for this work. Deploys stay with the user.

## 1. Gate

The `nan-prove` report for the current head has no FAIL, and every BLOCKED or NOT RUN is explained. Without that report, run `nan-prove` first.

On the default branch, create a branch before anything else. Read `git status --short` and stage explicit paths, leaving unrelated changes alone.

## 2. Commit

Make small ordered commits in the repo's message style, read from recent history. For a bug with a test, the failing test lands before the fix.

## 3. Rebase

Rebase onto the latest base branch. When the rebase touched files that affect behavior, rerun `nan-prove`.

## 4. Open the PR

Check for an existing PR on this branch first. Title it the way the repo titles merged PRs, and say why the change matters.

The body has three parts:

- **Problem**, in the user's words.
- **Change**, in a few lines.
- **Proof**, with the acceptance table and anything unproven.

Read the title and body for secrets and private details before submitting. Open a real PR so review bots run.

## 5. Drive it to green

Wait with the `babysit-pr` skill when it is installed, and with the harness's PR watcher otherwise. Fix a real CI failure at its cause. Give each review comment one outcome: fixed, dismissed with a written reason, or asked back to the user. Reprove after any fix that changes behavior. Use `--force-with-lease` on this branch only, after a rebase.

## 6. Readiness

All of these hold on the latest commit:

- Proof covers every change in the diff.
- Required checks are green.
- Each review thread is fixed or answered, and no review requests changes.
- The branch is up to date with the base and the host reports it mergeable.

At `pr`, leave the PR open, confirm auto-merge is off, and report it ready. At `merge`, use the repo's merge method through branch protection as configured, stay until the host reports it merged, then remove the branch and worktree you created.

## Ask the user

Use the harness's question tool when you cannot prove the change, when readiness cannot pass, or when the next step is outside your authority. Put the PR link, the blocker, and the options in the question, with your pick first.

**Reply.** The PR link, head SHA, check and review state, the proof, each decision you made, and what remains.
