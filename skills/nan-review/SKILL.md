---
name: nan-review
description: Review a diff, branch or PR for concrete bugs, regressions and risks. Use for "what could break", "review this branch", or changes involving payments, auth, tenancy, migrations, concurrency or paired services.
---

# nan-review

A fresh reviewer tries to break the change and reports findings without editing files. Review the actual change before giving a verdict. A verdict stays in the reply. Posting reviews or approvals requires explicit authorization. The caller handles authorized fixes afterward using the [model roles](../nan-work/SKILL.md#model-roles).

## 1. Pin the scope

Use the scope the user names. Otherwise use the diff from the merge base with the base branch through the working tree, untracked files included. Record the base SHA and reuse the same diff command every round.

Write the intent in one or two sentences, the acceptance examples, and what is out of scope.

## 2. Start one reviewer

Check the [model and High setting](../nan-work/SKILL.md#model-roles), then start Claude Opus 5.5 in a fresh context. The reviewer must be a separate agent, even if Opus wrote the change. In T3 Code, start the reviewer with `delegate_task`. Elsewhere use the host's subagent tool.

If the user requests another opinion, choose a different model from the same table that did not write the change. Keep both reviews independent and read-only.

Send this brief, filled in:

```
Review only. Leave files, commits, and PRs untouched. Start no subagents.
Apply the unslop skill to your final message.
Repo: <abs path>  Base: <sha>
Intent: <intent>  Acceptance: <examples>  Out of scope: <scope>
Checks already run: <results>
See: git diff <base> [-- <paths>]; git status --short (read untracked files).

Find where the intended case is wrong, where a caller breaks, or where the diff
does not match the intent. Read the surrounding code, and look where grep stops:
the JSON an API returns, a database column, a feature flag, another repo that
consumes this.

Try to prove each finding by running something: a failing test, a repro script,
or command output. Label each finding:
  proven  = the command you ran and the output it printed
  argued  = file:line reasoning, plus the run that would settle it
Security and concurrency findings may be argued. Skip style.
blocker = the intended case is wrong. should = a real bug callers will hit.
nit = everything else. No findings is a valid result.

Reply:
VERDICT: APPROVE or CHANGES
R1 [blocker|should|nit] [proven|argued] <file>:<line> <claim>. Fix: <suggestion>
```

## 3. Triage every finding

- **Proven.** Rerun the command yourself. Keep the finding when the output shows the failure and the failure breaks the intent.
- **Argued.** Check the reasoning against the code. Keep it when you cannot refute it, and leave it labeled argued.

Report each finding as confirmed, disputed with evidence or outside scope. Stop after the report for review-only requests. Only the caller can apply an authorized fix.

When fixing, make the smallest change and prove it with a run. A temporary repro that is run and then removed counts as proof. Add a permanent test only when it is worth keeping long term; do not add tests just to answer reviewers.

## 4. Rounds

Two rounds at most. A third is for an open blocker in money, auth, tenancy, data loss, or concurrency. Later rounds get the open ids and the code changed since the last round. Stop when a round returns only nits. A timeout or an empty reply is a failed round, and the report says so.

## Small diff mode

For "what could this break" on a small change, find the one fact the change is safe because of. Prove that fact with a script that calls the real code, and paste what it printed. An unproven fact is reported as unproven.

## Report

| Id | Severity | Proven or argued | Disposition |
|---|---|---|---|

Add the rounds run, the reviewer model as the harness reports it, the follow-up list, and how many findings changed behavior.
