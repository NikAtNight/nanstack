---
name: nan-climb
description: Improve one number toward a target through a loop of single changes, each measured and then kept or reverted. Use when the user says "hill climb" or "nan climb", asks to get a score or metric up or down to a target, or wants a slow suite, page, or query made faster over several tries.
---

# nan-climb

One change, one measurement, keep or revert. A gain counts only when it is larger than the instrument's own wobble.

Calling this skill grants local commits on a branch named `climb/<metric>`, because every kept change needs a commit to revert to. Pushing and opening a PR go through the `nan-ship` skill.

## 1. Pin the climb

Write these before touching anything:

- **Metric.** One number, and which direction is better.
- **Instrument.** What produces the number. See the two kinds below.
- **Target.** The user's number when they give one.
- **Budget.** The most attempts you will make. Default 10 for a measured metric and 5 for a judged one.
- **Gate.** The checks that must stay green on every kept change, including the task's acceptance examples.

| Kind | Instrument | Examples |
|---|---|---|
| Measured | One command that prints the number | Suite time, bundle size, p50 latency, Lighthouse score, query count |
| Judged | The `nan-council` skill in grade mode with a frozen rubric | Design quality of a screen, clarity of a document |

When the user's complaint has no number yet, reproduce it first. "The API tests are slow" becomes "the API suite takes 22 minutes on this machine", from a run.

## 2. Freeze the instrument and measure its wobble

Measured: run the command at least five times on unchanged code. Record the median as the baseline and the range as the wobble. Confirm the run counted its errors and did the work, since a fast failure looks like a win.

Judged: write the rubric and the evidence recipe, then score the unchanged baseline twice with two separate fresh panels. The larger difference between the two panels, per criterion and in total, is the wobble.

After this step the command, the rubric, and the evidence recipe do not change. A climb with a changed instrument starts over.

Done when you can state the baseline and the wobble as two numbers.

## 3. Open the log

Keep one row per attempt at `$(git rev-parse --git-dir)/nan-climb.tsv`, which stays out of the working tree:

```
id  hypothesis  change  before  after  delta  gate  verdict
```

Read it before each attempt.

## 4. Loop

1. **Hypothesis.** Name the mechanism and what it should move. "The suite rebuilds the database per file, so one shared setup should cut minutes" is a hypothesis. "Try caching" is a guess. For a judged metric, name the rubric criterion the change targets.
2. **One change**, as small as the hypothesis allows.
3. **Measure** with the frozen instrument, and run the gate. A judged measurement uses a fresh panel that has seen no earlier score.
4. **Keep** the change when the gain is larger than the wobble and the gate is green, and commit it alone. Otherwise **revert** it in full.
5. **Log** the row either way.

Independent hypotheses can run in parallel, each in its own worktree, each measured against the same baseline.

## 5. Plateaus

After two reverts in a row, change the kind of idea. Reread the code or the evidence, combine two near misses, or try something larger. Correctness and simplicity outrank the number. A gain that breaks behavior gets reverted, and a simpler version that scores the same is worth keeping.

## 6. Stop

Stop when the target is met, the budget is spent, or the ideas left are not worth their cost. The target stays where the user put it. Stopping short is reported as stopping short.

For a judged metric, show the user the before and after captures at the end. The panel's score is evidence for them, and the call is theirs.

## Report

- Metric, target, and instrument.
- Baseline to final, with the wobble beside it.
- Attempts kept and reverted, and each kept change in one line.
- The log path and the branch.
- The best idea you did not try.
