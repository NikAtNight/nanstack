---
name: nan-learn
description: Prevent repeated QA kickbacks, recurring bugs and repeated corrections. Use for "how do we stop this happening again?" or to extract reusable decisions from prior work.
---

# nan-learn

On a second rejection, group the failures by the assumption they share. Restate what the feature must preserve and what should be excluded. For example, a missing export field may call for a check that every field has a copy, omit or substitute decision.

For advice, report the shared cause, supporting examples, proposed check and what it would catch. Stop before implementation and label the check untested. Implement it only within an authorized change. Keep unrelated policy changes out of the patch.

For repeated successful decisions, compare the original assumption, the user's correction, the evidence and the outcome. Test the proposed rule against a different case and name an exception. Reuse the existing skill or repo check that owns the decision. Keep one-off preferences in the conversation.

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

When the lesson is about how agents work across repos, propose an edit to the nan skill it belongs in. Apply it only when the user requested a skill update. Otherwise show the proposed change. A skill edit ships on its own, apart from any feature work.

**Reply.** The class, its evidence, the level you picked, why a higher level did not work, and the failing-then-passing output.
