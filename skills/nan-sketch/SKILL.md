---
name: nan-sketch
description: Show alternative layouts, mockups or runnable prototypes before choosing a direction. Use for "show me a few options" or "let me see it first". For screenshots of the existing app use nan-prove.
---

# nan-sketch

A sketch answers one question and then gets deleted.

## 1. State the question

Write the question in one sentence, and what would decide it.

- When a run can decide it, such as whether text overflows, which approach is faster, or whether a state model handles a case, run it and decide yourself.
- When it comes down to taste or product direction, the user decides.

## 2. Build two or three variants

Use the requested count, including a single demo when requested. Each variant takes a different position on the question. Everything else stays equal: same data, same content, same viewport.

Keep sketches out of product paths. Use a scratch folder, a standalone HTML file, or a throwaway route in a separate worktree. For logic, use small scripts that run against the same inputs.

Independent variants can go to one subagent each, each in its own folder. Follow the [model roles](../nan-work/SKILL.md#model-roles) for direct edits and delegation. Use Gemini for performance experiments and Opus for other delegated variants.

Done when every variant runs.

## 3. Show them

- One capture per variant at the same viewport, labeled A, B, C.
- One line per variant on what it trades away.
- Your pick first, with the reason.

## 4. After the pick

1. Record the chosen variant as the reference, and note any part of a losing variant worth keeping.
2. Delete the sketches.
3. Build through `nan-work` only if implementation was requested. A preview or pick alone ends here.

Done when a variant is chosen and the sketch files are gone.
