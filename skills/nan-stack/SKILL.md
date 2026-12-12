---
name: nan-stack
description: Map dependencies before splitting coupled work into multiple PRs or repos. Use for stacked branches, merge order, restacking or recurring conflicts. A request to plan the stack is read-only.
---

# nan-stack

Map each independently testable change to its base, callers and prerequisite. Check actual Git ancestry and open PR bases before trusting a handoff. Separate independent branches from changes that really need a parent.

Prefer the shallowest arrangement that leaves each intermediate version working. Group inseparable changes. Name shared files that need one owner. For paired releases, identify which version must remain compatible while only one side is live.

Give the order, what can run in parallel and the check that unlocks each dependent change. Do this before assigning work. For existing stacks, point out stale bases, overlapping edits and obsolete PRs.

Planning ends here. For requested execution, pass the order to [nan-ship](../nan-ship/SKILL.md). Check the parent after each merge and repeat affected checks. Planning or reviewing a stack never authorizes branch changes, pushes, approvals or merges.
