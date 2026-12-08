---
name: nan-learn
description: Turn a repeated correction into a repo check. Use when the user says "nan learn" or "I keep telling you", when the same correction shows up a second time, or after a long task to capture what should change.
---

# nan-learn

A correction the user makes twice belongs in the repo, where a check can make it for them.

## 1. Name the mistake class

Collect evidence that it happened at least twice: commits, reverts, review comments, the user's corrections in this workspace, or comments that explain a workaround. A mistake seen once gets a note in your reply and nothing else.

A raw count of a pattern, such as every `any` or every `useEffect`, shows where to look. A class needs two real mistakes behind it.

Done when the class has a one-line name and two pieces of evidence.

## 2. Fix it at the highest level that works

1. **Remove the possibility.** Give the state one owner and the task one supported way. Delete the old way an agent would copy.
2. **Types**, so the wrong code does not compile.
3. **A lint or CI check whose error names the file or function to use instead.** When the pattern is already common, fail only on new instances.
4. **A behavior test.**
5. **A line in `AGENTS.md`**, for judgment calls nothing can check.

## 3. Prove the check

Show it failing on the real past mistake, by reintroducing the mistake or checking out the old commit, and passing on current code. Confirm the repo's check command runs it both locally and in CI. A check that nothing runs does not count.

## 4. Land it alone

One class per change, separate from feature work, at the caller's authority level.

## 5. Keep the rule table

Keep a table in `AGENTS.md` that pairs each rule with what enforces it. Delete the prose version of a rule once a check enforces it. A rule with no enforcer shows as unenforced.

| Rule | Enforced by |
|---|---|

## When the lesson is about the skills

Repo-specific rules belong in that repo's `AGENTS.md`, not in `nanstack`. Examples: run iOS checks only on T3 Code's built-in simulator; never print `.dev.vars`, DSNs, or tokens.

When the lesson is about how agents work across repos, propose an edit to the nan skill it belongs in. Show the diff and wait for approval. A skill edit ships on its own, apart from any feature work.

**Reply.** The class, its evidence, the level you picked, why a higher level did not work, and the failing-then-passing output.
