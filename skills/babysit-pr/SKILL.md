---
name: babysit-pr
description: Monitor an open pull request through CI and review bots, fix failures and review findings on the branch, re-push, and report state. Use when the user asks to monitor, watch, or babysit a PR, or when nan-ship waits for checks and reviews. Never merges, enables auto-merge, or closes PRs.
---

# babysit-pr

Watch an open PR through CI checks and review bots, fix real failures and findings on the branch, re-push, and report readiness. This skill NEVER merges, NEVER enables auto-merge, and NEVER closes a PR. Merging and closing always stay with the user.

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
- `green`: required checks only, when the repo has no review bots.
- `any-change`: exit on the first event.

Restart `pr-wait` after pushing, after handling exit 1, and after resuming. With either watcher, if an event needs no action, stay quiet and end your turn. Never post filler such as "still waiting".

## 2. GitHub rate limits

`gh pr view`, `gh pr checks`, and `gh pr create` use GraphQL. When GraphQL quota is low, use REST instead: `gh api repos/<owner>/<repo>/pulls/<n>` for PR details and `gh api repos/<owner>/<repo>/commits/<sha>/check-runs` for checks.

## 3. CI failures and review comments

Act only on checks and comments newer than the latest push. Verify every bot or human finding against the source before changing code.

- Fix real CI failures and real bugs at their cause. Distinguish repo failures from infrastructure flakes.
- Keep all code edits on the exact primary authoring models (`gemini-4-neon` with `thought_level: "high"` or `claude-opus-5-5` with `effort: "high"`, never a `-high` suffixed ID). If the current session runs `gpt-6.2-sol` or another peer-reviewer model, check availability and delegate edits to an approved authoring model; stop and report if unavailable.
- Follow the test bar: a temporary repro that you run and then remove counts as proof. Commit a permanent test only when it is worth keeping long term. Do not add tests just to answer reviewers; decline unneeded test asks with a written reason citing the testing bar.
- Read `.macroscope/check-run-agents/*.md` when present before replying to Macroscope findings. CodeRabbit is advisory: fix real bugs it catches, but never wait on it or hold readiness for it.
- Reply with a written reason when dismissing false positives or declining out-of-scope suggestions, and resolve bot threads once answered. List declined follow-ups in the report.
- Re-run `nan-prove` after any fix that changes behavior, then push the updated branch (`--force-with-lease` on this branch only, after a rebase) and resume watching.

## 4. Base branch and stacked PRs

Watch for changes on the PR's base branch and rebase when the branch is `BEHIND` or `DIRTY` (`watch_pull_request` reports conflicts only, so check `BEHIND` yourself before calling the PR ready).

For stacked PRs:

- Each PR's base is its parent branch in the stack. Only the bottom PR targets `main` or the default branch.
- Stacks land bottom-up. When a lower PR merges, rebase the next PR onto the updated base, update its base branch if needed, and re-push.
- After any restack or fix on a lower PR, rebase dependent upper PRs onto their updated parent branch, re-run `nan-prove`, and re-review every affected PR (`nan-review` and review bots) before reporting the stack ready.

If an overlapping PR makes this PR obsolete, stop monitoring, unwatch, and report it to the user. Never close the PR.

## 5. Hand off

Stop when required checks are green, review threads are resolved or answered, no review requests changes, and the branch is up to date and mergeable (or when blocked on a user decision).

Call `unwatch_pull_request` in T3 Code before replying. **Push before reporting:** unpushed commits mean not done, so push the branch and confirm the PR head SHA matches local `HEAD` before any progress or done report. Confirm auto-merge is off. Never merge or close the PR. Report the PR URL, head SHA, check and review state, fixes pushed, dismissed or deferred comments, and what waits on the user.
