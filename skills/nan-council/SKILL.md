---
name: nan-council
description: Two-model panel for judgment calls a run cannot settle, such as design quality, a pick between options, or a plan. Use when the user says "council" or "nan council", asks for a grade or second opinions on a design, or when nan-climb needs a judged score.
---

# nan-council

Two or three members judge the same evidence without seeing each other: one from Anthropic, one from OpenAI, and one on a Cursor model when a route to Cursor exists. The council is for questions of judgment. A code diff goes to the `nan-review` skill, where findings get proven by a run.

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

Each criterion gets one line saying what a 3, a 6, and a 9 look like. The rubric stays the same for every round, so scores can be compared across rounds.

Done when a member could score from the rubric alone without asking what a criterion means.

## 3. Build one evidence pack

Every member judges the same files. For a UI, capture each screen at 390 and 1440 pixels wide, in light and dark when the app has both, and list the paths. For options, give each option the same treatment. For a plan, give the plan and the facts it rests on.

Leave out your own opinion, earlier scores, and the other member's output. A member who knows the last score tends to move toward it.

## 4. Convene

Start both members in parallel, read-only, at high reasoning effort, on the latest flagship model from each provider unless the user names members. In T3 Code, resolve models with `orchestrator_capabilities` and start each with `delegate_task`. Elsewhere use the harness's subagent tool. Prefer a provider instance that serves `cursor/` models for the Cursor seat. Never seat a member through a provider labeled for a client account. Gemini stays off the council. With no Cursor route, run two members and say so in the report.

When a member cannot be reached, say so and run with one. A substitute from the same family as the other member is not a second opinion.

While they work, keep off the files they are reading. Check each result against the evidence as it arrives.

The brief, filled in:

```
Read-only. Leave files, commits, and PRs untouched. Start no subagents.
Question: <the one sentence>   Mode: <grade|pick|critique>
Evidence: <paths>
Rubric: <criteria with their 3 / 6 / 9 lines>            (grade mode)

grade:    for each criterion give a score from 1 to 10 and the observation
          behind it, naming the file and what you saw. Then the three changes
          you expect to raise the total most, largest first, each tied to a
          criterion. Give no overall score.
pick:     name one option, the reason, and what evidence would change your mind.
critique: name the weakest assumption, what breaks if it is wrong, and the
          cheapest way to test it before building.
A score with no observation does not count. "Nothing to change" is a valid answer.
```

## 5. Read the results

- Drop any score that came without an observation, and say you dropped it.
- A gap of three or more points between any two members on one criterion is a split. Show both observations and take no average.
- Check each suggested change against the rubric. A change tied to no criterion is scope creep, and it goes on a separate list.

## 6. Report

Grade mode:

| Criterion | Anthropic member | OpenAI member | Cursor member | Note |
|---|---|---|---|---|

Then the changes both members asked for, the changes only one asked for, the splits, and your recommendation. Name each member's model as the harness reports it.

Pick and critique modes: each member's answer in two lines, where they agree, where they differ, and your recommendation.

Scores stay in the reply. They never go on a pull request.

## Rounds

A new round follows real changes. It uses the same rubric, a fresh evidence pack, and fresh members with no memory of the last round. Report rounds side by side.

One round is the default. For a run of rounds chasing a target score, use the `nan-climb` skill, which measures how much the panel's scores wobble before trusting a gain.

Taste is the user's. A high score they dislike is a wrong rubric.
