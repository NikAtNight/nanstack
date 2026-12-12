---
name: nan-prove
description: Verify a change before reporting completion or when asked "does this actually work", "how much faster", "show me on device", or "are you confident this fix works?" Run relevant checks on the current version.
---

# nan-prove

Proof is evidence you observed in this session, on the head you are reporting. It comes in three kinds, and the report keeps them apart.

- **Static.** Types and lint.
- **Behavior.** Automated tests.
- **Runtime.** The changed journey, driven in the running app the way a user would.

A green mocked test is behavior proof. It says nothing about runtime. Label demo data, real API responses and simulated devices. Confirm which build is running and whether the diff includes the claimed fix. For a regression, replay the original failure and a nearby alternate path. For a timing question alone, compare equivalent successful runs in CI history or the climb log. Report the baseline, current timing, sample size and limits, then stop. If the baseline is missing, say so.

A request for verification authorizes checks only. Report failures without changing the implementation unless a fix was requested.

## 1. Find how this repo verifies

Look for a repo skill named `verify-<app>` under `.agents/skills/` or `.claude/skills/`. It owns launch, doctor, drive, evidence, and cleanup for the app, plus the feature map.

Without one, use the commands in `AGENTS.md`, the README, package scripts, and the CI workflow, and add "no verify skill" to the report. [FIRST-PROOF.md](FIRST-PROOF.md) covers turning this run into one.

Done when you can name the check commands CI runs and the way to start and drive the app.

## 2. Pin what you are proving

Record the commit and dirty state with `git rev-parse --short HEAD` and `git status --short`. For work that spans a frontend and a backend, record both revisions.

Take the acceptance examples from `nan-work`. When called alone, derive them from the request and the diff, and list them before you run anything.

## 3. Static and behavior checks

Run the same commands CI runs, narrowest first. When a failure looks unrelated, run that check on the base commit in a separate worktree before you call it pre-existing.

**Test bar.** A temporary repro script or test that is run on the current head and then removed counts as proof; record the command and observed output in the report. Add a permanent test only when it is worth keeping long term. Do not add tests just to answer reviewers.

## 4. Runtime journey

Required whenever the change alters what a user sees, or what the app stores or sends.

1. **Doctor.** Confirm what is already listening and whether it runs this checkout. Reuse a running instance of this code. Restart a stale one in place on its own port.
2. **Launch** to a usable state with seeded local data and a test user.
3. **Drive** each acceptance example through the real user path. Internal setters and test-only endpoints skip the wiring you are trying to prove.
4. **Observe** the result and its side effects. Read back the stored row, the sent message, or the written file.
5. **Capture** a screenshot or output per example, in the folder the verify skill names, or in a new folder under the system temp directory.
6. **Clean up** only what you started, and keep the evidence.

Local servers, browsers, simulators, and seeded local data are in scope. Production, shared environments, real payments, and real outbound messages are out of scope. An example that needs one is BLOCKED, and the report names what would unblock it.

## 5. Report

Head the table with the commit, dirty state, and service revisions.

| Example | Kind | Command or action | Result | Evidence |
|---|---|---|---|---|

Results are PASS, FAIL, BLOCKED, or NOT RUN.

- A result from an earlier head is stale. Rerun it after any edit that touches behavior.
- NOT RUN carries its reason.
- With any FAIL, or any example lacking a PASS, the summary line reads "not proven" and names the examples.
- Show images inline where the harness can render them.
- List anything still running.
