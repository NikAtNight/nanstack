---
name: nan-simplify
description: Find what can be removed or reused when a screen feels busy, a diff looks overbuilt, flows repeat, or the user asks "why do we need both?" or "can we use what we have?"
---

# nan-simplify

Name the job each item does. Compare the same role, state and entry point. A second control that reaches the same action may be necessary when the first is inaccessible.

- For a screen, check what is already visible before adding a summary, label, action or step. Keep information that changes a decision. Check empty states, small screens and keyboard access.
- For code, trace callers and compare the existing component, endpoint or helper against the required behavior. Look for a redundant source of state or an unused abstraction. Avoid combining similar-looking code with different permissions or lifecycles.

Recommend the smallest change and say what users would lose. For an audit, stop there. When editing, remove only proven duplication in scope and check both the retained path and its callers. A line-count target never justifies losing behavior or coverage.
