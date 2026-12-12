---
name: nan-parity
description: Compare an existing or planned port, rebuild or migration against the original flow. For whether to migrate, use nan-decide. Use for "same as the old app", "without API changes", or "will this affect existing users?" before editing shared code.
---

# nan-parity

Find the reference version that predates the change. Trace a real journey through both versions, including callers outside the new UI. Check product decisions for intended differences.

1. List what must stay the same, what should change and who must remain unaffected. Include roles, request and response shapes, saved data and side effects when relevant.
2. Compare the same inputs on both paths. For an authorized change, capture existing behavior in a focused check before editing. For a review, use read-only evidence and report gaps.
3. Reuse the existing contract where it fits. Keep new behavior in the narrowest path. Preserve old clients and shared services unless a change was explicitly requested.
4. Repeat the comparison with the final code. Check the unaffected path too. A matching screenshot cannot establish that the same API supplied the data.

Report intended differences, regressions and unverified cases separately. Flag a required contract change before expanding scope.
