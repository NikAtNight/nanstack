---
name: nan-council
description: Manual only; invoke only when the user says "council" or "nan council", asks for a council grade or multi-model judgment panel, or when nan-climb runs a judged round. Multi-model panel for judgment calls a run cannot settle, such as design quality, a pick between options, or a plan.
---

# nan-council

Two scoring reviewers and an optional tiebreak judge the same evidence without seeing each other, each in a fresh context. The model that wrote the code never scores it. The council is for questions of judgment. A code diff goes to the `nan-review` skill, where findings get proven by a run.

## 1. Frame the question

Write one sentence saying what the council decides, and pick the mode.

| Mode | The user wants | Members return |
|---|---|---|
| `grade` | A quality read on a design, screen, document, or brand asset | A score per rubric criterion, each with what they saw |
| `pick` | A choice between named options | One pick, the reason, and what would change their mind |
| `critique` | A plan or decision stress-tested before work starts | The weakest assumption, what breaks if it is wrong, and a cheaper test of it |

Fix what you already know is wrong before convening. The council's time goes to what you could not see yourself.

## 2. Freeze the rubric (grade mode)

Write the criteria before anyone scores. Use the user's list when they give one. Otherwise propose four to seven criteria that fit the subject, such as hierarchy, spacing, typography, color, interaction, and consistency for a screen.

Each criterion gets one line saying what a 3.0, a 6.0, and a 9.0 look like. Reviewers score each criterion in 0.5 steps from 1.0 to 10.0, not whole numbers. The rubric stays the same for every round, so scores can be compared across rounds.

Done when a member could score from the rubric alone without asking what a criterion means.

## 3. Build one evidence pack

Every member judges the same files. For a UI, capture each screen at 390 and 1440 pixels wide, in light and dark when the app has both, and list the paths. For options, give each option the same treatment. For a plan, give the plan and the facts it rests on.

Leave out your own opinion, earlier scores, and the other member's output. A member who knows the last score tends to move toward it.

## 4. Convene

Start the scoring seats in parallel, read-only, at high reasoning or thought effort unless the user names members. Use exact model IDs (`gemini-4-neon` with `thought_level: "high"`, `claude-opus-5-5` with `effort: "high"`, `gpt-6.2-sol` with `reasoningEffort: "high"` and `serviceTier: "priority"` fast mode, and `cursor/grok-4.7@500k`); never use a `-high` suffixed model ID. Before a run, check each planned model ID is available via `orchestrator_capabilities` (or the harness's model list). If a required model is unavailable, stop and report it instead of switching to a guessed ID.

First identify every model that wrote or edited the work under review. No contributing author takes a scoring seat:

- **Gemini 4 Neon (`gemini-4-neon`) wrote it:** `claude-opus-5-5` (`effort: "high"`) and `gpt-6.2-sol` (`reasoningEffort: "high"`, `serviceTier: "priority"` fast mode) take the scoring seats.
- **Claude Opus 5.5 (`claude-opus-5-5`) wrote it:** `gemini-4-neon` (`thought_level: "high"`) and `gpt-6.2-sol` (`reasoningEffort: "high"`, `serviceTier: "priority"` fast mode) take the scoring seats.
- **Both `gemini-4-neon` and `claude-opus-5-5` contributed:** `gpt-6.2-sol` (`reasoningEffort: "high"`, `serviceTier: "priority"` fast mode) and `cursor/grok-4.7@500k` or another available non-author peer model take the scoring seats.
- **No model authored it (external design, doc, or plan):** `gemini-4-neon` (`thought_level: "high"`) and `claude-opus-5-5` (`effort: "high"`) take the primary seats, with `gpt-6.2-sol` (`reasoningEffort: "high"`, `serviceTier: "priority"` fast mode) eligible as an additional scoring seat.

`gpt-6.2-sol` is strictly review-only and never writes code, but it sits on the council as a scoring reviewer. When a Cursor route exists, `cursor/grok-4.7@500k` may sit in a demoted optional tiebreak seat. Other available models may join as peer reviewers when asked, never as code writers.

In T3 Code, resolve models with `orchestrator_capabilities` and start each with `delegate_task`. Elsewhere use the harness's subagent tool. Prefer a provider instance that serves `cursor/` models for the `cursor/grok-4.7@500k` tiebreak seat. Never seat a member through a provider labeled for a client account. With no Cursor route for the optional tiebreak seat, run the two scoring seats and say so in the report.

If a required scoring model is unavailable, stop and report it rather than guessing an ID or silently substituting from the same family. If any contributing author model must sit anyway by explicit user request, mark it as the author in the report and count its score for reference only, never toward the median or any pass gate.

While they work, keep off the files they are reading. Check each result against the evidence as it arrives.

The brief, filled in:

```
Read-only. Leave files, commits, and PRs untouched. Start no subagents.
Question: <the one sentence>   Mode: <grade|pick|critique>
Evidence: <paths>
Rubric: <criteria with their 3.0 / 6.0 / 9.0 lines>      (grade mode)

grade:    for each criterion give a score from 1.0 to 10.0 in 0.5 steps and
          the observation behind it, naming the file and what you saw. Label
          each finding [high|medium|low]. Then list the three changes you
          expect to raise the total most, largest first, each tied to a
          criterion and severity. Give no overall score.
pick:     name one option, the reason, and what evidence would change your mind.
critique: name the weakest assumption, what breaks if it is wrong, and the
          cheapest way to test it before building.
A score with no observation does not count. "Nothing to change" is a valid answer.
```

## 5. Read the results

- Drop any score that came without an observation, and say you dropped it. If a seated scoring reviewer returns zero valid criterion scores, retry that seat once; if it still produces none, report the failed seat rather than silently dropping it from the panel.
- Exclude any author reference score from the panel median and from any pass gate.
- Compute each scoring seat's round score as the arithmetic mean of its valid criterion scores.
- Take the panel score as the median of the seated non-author scoring seats' round scores. With two scoring seats, that is their mean. When the optional Grok tiebreak seat is convened alongside them, include Grok in the three-seat median.
- A gap of three or more points between any two scoring seats on one criterion is a split. Show both observations and take no average.
- Check each suggested change against the rubric. A change tied to no criterion is scope creep, and it goes on a separate list.

## 6. Report

Grade mode:

| Criterion | Scoring seat 1 | Scoring seat 2 | Grok (tiebreak) | Note |
|---|---|---|---|---|

If the author sat for reference only, place it in a separate column labeled author, reference only, and exclude it from the median.

Then report the median across scoring seats, all high and medium findings with their status (fixed or justified), the changes the scoring seats agreed on, the changes only one asked for, the splits, and your recommendation. Name each member's model as the harness reports it.

Pick and critique modes: each member's answer in two lines, where they agree, where they differ, and your recommendation.

Scores stay in the reply. They never go on a pull request.

## Rounds

A new round follows real changes. It uses the same rubric, a fresh evidence pack, and fresh members with no memory of the last round. Report rounds side by side.

One round is the default. For a run of rounds chasing a target score, use the `nan-climb` skill, which measures how much the panel's scores wobble before trusting a gain.

Taste is the user's. A high score they dislike is a wrong rubric.
