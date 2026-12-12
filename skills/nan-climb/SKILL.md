---
name: nan-climb
description: Run measured iterations when asked to hit a performance target, improve a score until it passes or keep optimizing one metric. A one-off benchmark, diagnosis or grade does not start a loop.
---

# nan-climb

One change, one measurement, keep or revert. A gain counts only when it is larger than the instrument's own wobble.

Work in an isolated task worktree. Keep local snapshots of your own edits between attempts. Use commits only when explicitly authorized. Never discard unrelated edits or rewrite published history.

## 1. Pin the climb

Write these before touching anything:

- **Metric.** One number, and which direction is better.
- **Instrument.** What produces the number. See the two kinds below.
- **Target.** The user's number when they give one. For a judged climb, the default pass gate is a median of 9.0 or higher across the non-author scoring seats with no open high-severity findings.
- **Budget.** The most attempts you will make. Default 10 for a measured metric and 5 for a judged one. Use the user's explicit budget when given. For "until it passes", continue while there are promising experiments within authorized time and cost limits. Report any remaining gap when progress stops.
- **Gate.** The checks that must stay green on every kept change, including the task's acceptance examples. For a judged climb, every reviewer's high and medium findings must be fixed or explicitly justified, and no high-severity finding may stay open. One strict reviewer's score is not a veto when the median across scoring seats is 9.0 or higher.

| Kind | Instrument | Examples |
|---|---|---|
| Measured | One command that prints the number | Suite time, bundle size, p50 latency, Lighthouse score, query count |
| Judged | The `nan-council` skill in grade mode with a frozen rubric | Design quality of a screen, clarity of a document |

When the user's complaint has no number yet, reproduce it first. "The API tests are slow" becomes "the API suite takes 22 minutes on this machine", from a run.

## 2. Freeze the instrument and measure its wobble

Measured: use comparable historical runs for hosted CI. Label local timings as estimates of hosted performance. Never trigger paid runs, commits or pushes without permission. For a local baseline, run the command at least five times on unchanged code. Record the median as the baseline and the range as the wobble. Confirm the run counted its errors and did the work, since a fast failure looks like a win.

For a judged climb, write the rubric and the evidence recipe. Use [nan-council](../nan-council/SKILL.md) in grade mode with scores from 1.0 to 10.0 in 0.5 steps. Exclude the planned editor and any authors before scoring the baseline. Score it twice with the same independent models in fresh contexts. The larger difference between the two baseline panels, per criterion and in total, is the wobble.

Keep the same scoring models across rounds. If a scorer becomes unavailable, returns no valid scores after one retry, or becomes an author, pause scoring. Once an eligible panel is available, re-score the retained version and any candidate still eligible to ship, remeasure wobble, and reset the drop streak before counting a gain.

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
2. **One change**, as small as the hypothesis allows. Follow the [model roles](../nan-work/SKILL.md#model-roles). Give performance improvements to Gemini and other delegated edits to Opus.
3. **Measure** with the frozen instrument, and run the gate. A judged measurement uses a fresh non-author panel that has seen no earlier score, taking the median across scoring seats (excluding any author reference score).
4. **Keep** the change when the gate is green and either the gain is larger than the wobble or the candidate meets the target (including the judged pass gate of 9.0 or higher with no open high-severity findings and all high and medium findings fixed or justified), and save the result. Track the best passing version. Otherwise undo only this attempt. Check completion against the retained version.
5. **Log** the row either way.

Independent hypotheses can run in parallel, each in its own worktree, each measured against the same baseline. Use the same model rules for each worker.

## 5. Plateaus and churn stop

After two reverts in a row, change the kind of idea. Reread the code or the evidence, combine two near misses, or try something larger. Correctness and simplicity outrank the number. A gain that breaks behavior gets reverted, and a simpler version that scores the same is worth keeping.

**Churn stop (judged climb).** A round counts as a drop when its scoring-seat median is lower than the version it changed (the prior kept head, or the preceding round when changes were not reverted). If the median drops two rounds in a row, stop climbing immediately. The churn stop takes precedence over the plateau rule. Retain the best version that clears the behavior and findings gates. If none qualifies, report the blocker. Use `nan-ship` only for explicitly requested actions.

## 6. Stop

Stop when the target is met, the churn stop triggers, the budget is spent, or the ideas left are not worth their cost. For a judged climb, the pass gate is met when the median across non-author scoring seats is 9.0 or higher with no open high-severity findings and every reviewer's high and medium findings fixed or explicitly justified. The target stays where the user put it. Stopping short is reported as stopping short.

For a judged metric, show the user the before and after captures at the end. The panel's score is evidence for them, and the call is theirs.

## Report

- Metric, target, and instrument.
- Baseline to final, with the wobble beside it, and the best-scoring version with the stop reason when a churn stop triggered.
- Attempts kept and reverted, each kept change in one line, and for judged climbs every high and medium finding's disposition (fixed or justified).
- The log path and the branch.
- The best idea you did not try.
