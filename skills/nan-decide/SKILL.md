---
name: nan-decide
description: Weigh product or architecture tradeoffs when asked "should we", "is it worth it", "what do we gain", or before an expensive commitment. Give a recommendation without starting implementation.
---

# nan-decide

Start with the decision and who would notice it. Separate a problem observed today from a forecast. For a scaling concern, find the current load and the first measured limit.

Compare leaving things alone, the smallest existing solution and the proposed change against the same criteria. Include what each costs to maintain, what it risks breaking and how hard it is to undo. Skip options the evidence rules out.

Recommend one choice. Give the strongest reason against it, the cheapest check that might change your answer and a concrete condition for revisiting it. When no change is justified, say when to look again.

A request for advice ends with the answer. If implementation was also requested, carry the decision and stop condition into the plan before splitting work. Use [nan-council](../nan-council/SKILL.md) for an independent panel or a scored judgment.
