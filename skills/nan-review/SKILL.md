---
name: nan-review
description: Independent challenge of a risky change, with each finding labeled proven or argued. Use when the user says "nan review", asks what a diff could break, or when nan-work flags a change touching money, auth, tenancy, migrations, concurrency, or paired services.
---

# nan-review

A fresh reviewer tries to break the change. The review produces findings. Fixes happen afterward by an authoring model (`gemini-4-neon` with `thought_level: "high"` or `claude-opus-5-5` with `effort: "high"`), and only when the caller has authority to edit. Reviewers never write code.

## 1. Pin the scope

Use the scope the user names. Otherwise use the diff from the merge base with the base branch through the working tree, untracked files included. Record the base SHA and reuse the same diff command every round.

Write the intent in one or two sentences, the acceptance examples, and what is out of scope.

## 2. Start one reviewer

Use one reviewer with fresh context, defaulting to `gpt-6.2-sol` (`reasoningEffort: "high"`, `serviceTier: "priority"` fast mode). Use exact model IDs (`gemini-4-neon` with `thought_level: "high"`, `claude-opus-5-5` with `effort: "high"`, `gpt-6.2-sol` with `reasoningEffort: "high"` and `serviceTier: "priority"`); never use a `-high` suffixed model ID. `gpt-6.2-sol` is strictly review-only (code review in `nan-review` and scoring in `nan-council`) and must never be delegated to write or edit code.

Before starting a run, check with `orchestrator_capabilities` (or the harness's model list) that the exact model ID is available, then start it with `delegate_task` in T3 Code or the harness's subagent tool elsewhere. Never route through a provider labeled for a client account. If the planned model is unavailable, stop and report it instead of switching to a guessed ID. When an additional peer review is requested, pick an available cross-family peer reviewer such as the other primary authoring model if different from the author, `cursor/grok-4.7@500k`, or `claude-sonnet-5-5`.

Send this brief, filled in:

```
Review only. Leave files, commits, and PRs untouched. Start no subagents.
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

Give each finding one disposition: fixed, disagreed with evidence, or declined as out of scope. Declined findings go on a follow-up list.

When fixing, make the smallest change and prove it with a run. A temporary repro that is run and then removed counts as proof. Add a permanent test only when it is worth keeping long term; do not add tests just to answer reviewers.

## 4. Rounds

Two rounds at most. A third is for an open blocker in money, auth, tenancy, data loss, or concurrency. Later rounds get the open ids and the code changed since the last round. Stop when a round returns only nits. A timeout or an empty reply is a failed round, and the report says so.

## Small diff mode

For "what could this break" on a small change, find the one fact the change is safe because of. Prove that fact with a script that calls the real code, and paste what it printed. An unproven fact is reported as unproven.

## Report

| Id | Severity | Proven or argued | Disposition |
|---|---|---|---|

Add the rounds run, the reviewer model as the harness reports it, the follow-up list, and how many findings changed behavior.
