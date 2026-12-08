---
name: nan-sketch
description: Build throwaway variants so the user picks from running things. Use when the user says "sketch", "show me options", or "nan sketch", or when a layout, interaction, or state model has no reference to follow.
---

# nan-sketch

A sketch answers one question and then gets deleted.

## 1. State the question

Write the question in one sentence, and what would decide it.

- When a run can decide it, such as whether text overflows, which approach is faster, or whether a state model handles a case, run it and decide yourself.
- When it comes down to taste or product direction, the user decides.

## 2. Build two or three variants

Each variant takes a different position on the question. Everything else stays equal: same data, same content, same viewport.

Keep sketches out of product paths. Use a scratch folder, a standalone HTML file, or a throwaway route in a separate worktree. For logic, use small scripts that run against the same inputs.

Independent variants can go to one subagent each, each in its own folder. Keep all code writing, both direct edits and subagents, on the primary authoring models (`gemini-4-neon` on `high` or `claude-opus-5-5` on `high`). If the current session runs `gpt-6.2-sol` or another peer-reviewer model, delegate the edits to an approved authoring model. Never delegate code writing to `gpt-6.2-sol` or to peer-reviewer models.

Done when every variant runs.

## 3. Show them

- One capture per variant at the same viewport, labeled A, B, C.
- One line per variant on what it trades away.
- Your pick first, with the reason.

## 4. After the pick

1. Record the chosen variant as the reference, and note any part of a losing variant worth keeping.
2. Delete the sketches.
3. Build the real thing through `nan-work`.

Done when a variant is chosen and the sketch files are gone.
