---
name: babysit-pr
description: Watch a PR when asked to monitor CI or reviews, or while checks gate a requested merge. A one-time status question goes to nan-resume. Monitoring alone never authorizes changes.
---

# babysit-pr

Watch through CI and reviews. Never merge, enable auto-merge or close a PR in this skill. Follow [authority](../nan-work/SKILL.md#authority) for any separate action. In watch-only mode, report actionable failures or conflicts and stop there. The fix, reply, push and restack instructions below apply only to explicitly authorized actions.

## 1. Waiting

Never write a custom watcher, polling loop, or `sleep` loop. Use one watcher per PR: `watch_pull_request` in T3 Code, or `scripts/pr-wait` everywhere else. Never run both on the same PR, because every watcher on a GitHub account shares one rate limit.

### In T3 Code: `watch_pull_request`

Handle existing checks and comments first, then call `watch_pull_request` and end your turn. T3 Code wakes you when a check fails, required checks pass, someone comments or reviews, or the branch conflicts.

- **Only the owning thread watches.** If you are a delegated child task, never call `watch_pull_request`. Do not watch PRs you are not working on.
- **A wake is news, not a merge decision.** Check readiness yourself, and never merge or enable auto-merge.
- **Unwatch before handing back.** Call `unwatch_pull_request` whenever you stop (ready, blocked, or asking the user a question) so the thread returns to the user's inbox.
- **Rate-limit recovery.** If watching stops with an unreadable error, check `gh api rate_limit --jq .resources.graphql` before retrying. Never re-watch in a tight loop.

### Everywhere else: `scripts/pr-wait`

Run `scripts/pr-wait` from this skill's directory using its absolute path:

```bash
pr-wait <pr> [--repo owner/name] [--until ready|green|any-change]
```

It prints one line per real event and exits 0 when `--until` is met (or the PR merges), 1 when action is needed (failed required check, conflicts, unresolved threads, behind base, or PR closed), and 2 on bad input or an existing watcher.

- `ready` (default): required checks green, review bots finished on the head, and no unresolved threads.
- `green`: required checks only, including "watch until CI passes".
- `any-change`: exit on the first event.

Restart `pr-wait` after pushing, after handling exit 1, and after resuming. With either watcher, if an event needs no action, stay quiet and end your turn. Never post filler such as "still waiting".

## 2. GitHub rate limits

`gh pr view`, `gh pr checks`, and `gh pr create` use GraphQL. When GraphQL quota is low, use REST instead: `gh api repos/<owner>/<repo>/pulls/<n>` for PR details and `gh api repos/<owner>/<repo>/commits/<sha>/check-runs` for checks.

## 3. CI failures and review comments

Act only on checks and comments newer than the latest push. Verify every bot or human finding against the source before changing code.

- Fix real CI failures and real bugs at their cause. Distinguish repo failures from infrastructure flakes.
- Follow the [model roles](../nan-work/SKILL.md#model-roles) for fixes. Use Gemini for performance improvements and Opus for other delegated fixes.
- Follow the test bar: a temporary repro that you run and then remove counts as proof. Commit a permanent test only when it is worth keeping long term. Do not add tests just to answer reviewers; decline unneeded test asks with a written reason citing the testing bar.
- Read `.macroscope/check-run-agents/*.md` when present before replying to Macroscope findings. CodeRabbit is advisory: fix real bugs it catches, but never wait on it or hold readiness for it.
- Reply with a written reason when dismissing false positives or declining out-of-scope suggestions, and resolve bot threads once answered. List declined follow-ups in the report.
- Re-run `nan-prove` after any fix that changes behavior, then verify any authorized push before resuming. Ask before rewriting published history.

## 4. Base branch and stacked PRs

Watch for changes on the PR's base branch and report when the branch is `BEHIND` or `DIRTY` (`watch_pull_request` reports conflicts only, so check `BEHIND` yourself before calling the PR ready).

For authorized updates to stacked PRs:

- Each PR's base is its parent branch in the stack. Only the bottom PR targets `main` or the default branch.
- Stacks land bottom-up. When a lower PR merges, rebase the next PR onto the updated base, update its base branch if needed, and re-push.
- After any restack or fix on a lower PR, rebase dependent upper PRs onto their updated parent branch, re-run `nan-prove`, and re-review every affected PR (`nan-review` and review bots) before reporting the stack ready.

If an overlapping PR makes this PR obsolete, stop monitoring, unwatch, and report it to the user. Never close the PR.

## 5. Hand off

Stop at the requested condition on the latest head. For CI only, check required jobs on each wake and unwatch when green even if reviews are pending. For full readiness use [nan-ship](../nan-ship/SKILL.md#6-readiness). Report any blocker that needs user action.

Call `unwatch_pull_request` in T3 Code before replying. Confirm the current head and report the PR URL, checks, reviews, authorized fixes and any remaining blockers.
