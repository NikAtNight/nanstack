---
name: nan-resume
description: Reconstruct pending work for "where are we", "is this merged", "what is left", readiness checks and continuing a branch or thread. Status questions only read state.
---

# nan-resume

A summary is a lead. The branch is the truth. This skill reads and reports. It changes nothing except the recovery record.

## 1. Gather facts by command

- `git status --short --branch`, `git worktree list`, `git stash list`
- `git log --oneline <base>..HEAD`, and which commits are unpushed
- Open PRs for these branches, with checks, review threads, and mergeability
- Servers and containers this work started that are still up
- The recovery record at `$(git rev-parse --git-dir)/nan-resume.md`, when one exists
- The prior thread, handoff, or ticket, read as a lead

For merge readiness use [the readiness checks](../nan-ship/SKILL.md#6-readiness) on the current PR head. Report missing evidence without starting a watch or changing the branch.

## 2. Reconcile claims against facts

For each item a summary calls done, find the commit and the check evidence on the current head. Label each item:

- **verified**: the evidence is on this head
- **claimed**: stated, with no evidence found
- **stale**: the evidence is from an earlier head

## 3. Map dependencies

Note which branch or PR stacks on which, the paired frontend and backend revisions, and which migrations the local database has applied.

## 4. Report

- **State.** One paragraph.
- **Work items.** A table of item, branch or PR, state, and proof label.
- **Waiting on you.** Each decision with its options, your pick first, the evidence, and the risk. The user decides from the reply alone.
- **Next actions.** What you would do, in order.

For a single status question, check just the relevant branch or PR and answer directly. Use the full table for a handoff.

## Pausing

When the user pauses the work or hands it off, write the recovery record to `$(git rev-parse --git-dir)/nan-resume.md`. That path stays out of the working tree.

```
Goal:
Acceptance:
Branch and base:
Head:
Done, with proof:
In flight, uncommitted:
Next action:
Open decisions:
Depends on:
Still running:
```
