---
name: nan-ship
description: Handle explicit requests to commit, push, open a PR or merge. Perform only the named actions. Use nan-resume for readiness questions and nan-stack for planning.
---

# nan-ship

Check [authority](../nan-work/SKILL.md#authority) before each action. Skip unrequested steps. "Commit and push" ends after the push. "Merge when green" on an existing PR starts with readiness. "Is it ready to merge?" only checks current state.

## 1. Gate

The `nan-prove` report for the current head has no FAIL, and every BLOCKED or NOT RUN is explained. Without that report, run `nan-prove` first.

Before committing, confirm the task worktree and branch. Read `git status --short` and stage explicit paths, leaving unrelated changes alone.

## 2. Commit

Before drafting commit messages or a PR title or body, check the repo's `AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING.md`, any parent workspace `AGENTS.md` and workspace skills, and any documented PR or commit conventions. Look for `.github/pull_request_template.md` and other PR templates in `.github/`, the repo root, and `docs/`, including `PULL_REQUEST_TEMPLATE/` directories. Follow the applicable repo rules and template, including any rules about which sections to omit. Use this skill's defaults only where the repo has no rule.

Make small ordered commits in the repo's message style, read from recent history. For a bug with a test, the failing test lands before the fix.

## 3. Push

For a requested push, check the destination and push only the intended branch. Verify its remote head. Never infer a rebase or force-push from a push request. Reprove after any authorized branch update.

## 4. Open the PR

From the worktree you used for the change, confirm the current branch and intended base. Check for an existing PR for that head branch first. Where the repo has no title rule, follow the style of its merged PRs.

When the repo has no PR body rules, use:

- **Problem**, in the user's words.
- **Change**, in a few lines.
- **Proof**, with the acceptance table and anything unproven.
- **`Verification:`**, a one-line statement of what was actually run and observed on the current head (for example, `Verification: ran python3 -I check.py (ok) and verified the updated flow locally`).

Include the one-line `Verification:` line even when a repo PR template is used, unless the repo's rules explicitly forbid it.

Read the title and body for secrets and private details before submitting. Open a real PR so review bots run, unless the repo or workspace rules say to open drafts; then open a draft. Use the host's PR tool only when it targets this worktree and branch. If the tool is unavailable, the branch is already published and the host permits a CLI, run `gh pr create --head <branch> --base <base>` (passing `--draft` when repo or workspace rules require a draft) from the worktree with the prepared title and body. Verify the opened PR has the intended head, base, and draft state.

## Stacked PRs

Use [nan-stack](../nan-stack/SKILL.md) to confirm parent branches and landing order. After a parent lands, check each dependent base before any authorized update. Reprove and review affected diffs after a restack. Ask before rewriting published history.

## 5. Watch only when needed

Use [babysit-pr](../babysit-pr/SKILL.md) when asked to monitor or when checks gate a requested merge. Opening a PR alone ends with its link and current state. Monitoring does not authorize fixes or replies.

## 6. Readiness

All of these hold on the latest commit:

- Proof covers every change in the diff.
- Required checks are green.
- Each review thread is fixed or answered, and no review requests changes.
- The branch is up to date with the base and the host reports it mergeable.

Report readiness without changing state for a status request. Merge only when explicitly asked and the gate passes. Verify the host reports the intended head merged, then clean up only your merged worktree and branch.

Report the completed actions, relevant PR link, commit, checks and remaining blockers. Ask only when progress requires a decision or permission.
