# nanstack

Describe the outcome in your own words. The agent chooses the relevant skills from your request and the conversation. A question gets an answer. A request to change something gets a scoped change and verification.

## Quick start

Use Git and Bash on macOS or Linux. Python 3 runs the checks.

```bash
git clone https://github.com/NikAtNight/nanstack.git
cd nanstack
python3 -I check.py
./install.sh
```

The installer links all 18 skills into Claude Code (`~/.claude/skills`), Codex (`~/.codex/skills`) and [Gemini CLI](https://geminicli.com/docs/cli/skills/) (`~/.gemini/skills`). The Antigravity CLI reads that Gemini folder too. For the [Antigravity app or IDE](https://antigravity.google/docs/skills), use `./install.sh --antigravity` in place of the last command. It uses `~/.gemini/config/skills` for Gemini. Pick one location to avoid duplicates.

Keep the checkout in place. Rerun the same command to pick up new skills. If a name already points elsewhere, including to an older checkout, the installer lists conflicts and stops before writing any links. It leaves your agent instructions alone.

Start a new session in a project and ask "Should we switch databases?" Expect a recommendation from `nan-decide` with no edits. If your host only lists skill names, add this line to your agent instructions and restart the session.

> For software tasks, use `nan-work` to route the request and follow only the skills that match the user's intent. Reassess on follow-ups. Skill selection never grants permission to act.

## Skills

| Skill | Job |
|---|---|
| [`nan-work`](skills/nan-work/SKILL.md) | Pins goal, acceptance, scope, and authority, then runs one branch: investigate, bug, feature, ui, or refactor |
| [`nan-decide`](skills/nan-decide/SKILL.md) | Weighs a proposal against reuse and leaving things alone |
| [`nan-challenge`](skills/nan-challenge/SKILL.md) | Tests competing explanations on comparable evidence |
| [`nan-simplify`](skills/nan-simplify/SKILL.md) | Finds duplicate controls, flows or code and checks what removal would cost |
| [`nan-parity`](skills/nan-parity/SKILL.md) | Compares old and new behavior before changing a shared path |
| [`nan-personas`](skills/nan-personas/SKILL.md) | Tests assumptions across roles, devices and user choices |
| [`nan-stack`](skills/nan-stack/SKILL.md) | Maps branch dependencies, compatibility and landing order |
| [`nan-prove`](skills/nan-prove/SKILL.md) | Runs the repo's checks and the changed user journey on the current head |
| [`nan-review`](skills/nan-review/SKILL.md) | Independent challenge of a risky change, with each finding labeled proven or argued |
| [`nan-sketch`](skills/nan-sketch/SKILL.md) | Throwaway variants so you pick from running things |
| [`nan-resume`](skills/nan-resume/SKILL.md) | Rebuilds the real state of in-flight work and lists what waits on you |
| [`nan-learn`](skills/nan-learn/SKILL.md) | Turns a repeated correction into a repo check |
| [`nan-ship`](skills/nan-ship/SKILL.md) | Takes proven work to an open PR or a merge |
| [`babysit-pr`](skills/babysit-pr/SKILL.md) | Watches CI and reviews, with separate permission for fixes or publication |
| [`nan-council`](skills/nan-council/SKILL.md) | Multi-model panel for judgment calls a run cannot settle: a grade, a pick, or a plan critique |
| [`nan-climb`](skills/nan-climb/SKILL.md) | Improves one number toward a target, one measured change at a time |
| [`unslop`](skills/unslop/SKILL.md) | Writing pass for every reply, doc, PR, ticket, and commit: short, plain, no AI tells |
| [`nan-design`](skills/nan-design/SKILL.md) | Design, build, and visually verify production UI once a direction exists |

## Try the routing

In a fresh session, ask which skills would apply to each example without executing it. Check both the choice and where the agent would stop. Explicit skill names still work.

| Request | Expected response |
|---|---|
| "Why is this run still short?" | `nan-challenge` checks whether the two recordings are independent. No edits. |
| "Should we switch databases?" | `nan-decide` compares costs and gives a reason to revisit the decision. |
| "Show me three simpler headers first." | `nan-sketch` shows alternatives and waits. `nan-design` takes over when asked to build. |
| "Rebuild this without changing the API. Does it work for both roles?" | `nan-work` uses `nan-parity` and `nan-personas` before implementation, then `nan-prove`. |
| "How much faster is CI?" | `nan-prove` measures the change. "Get CI under 45 seconds" uses `nan-climb`. |
| "Is this stack ready to merge?" | `nan-resume` checks status and `nan-stack` checks dependencies. No merge or watch. |
| "Commit and push this." | `nan-ship` stops after verifying the remote head. No PR. |

## Watch T3 Code with the owl

With Node.js 22 or later and the T3 Code CLI, open a spare terminal pane and run this from the nanstack checkout.

```bash
./nanstack owl --project /path/to/your/project
```

Use `./nanstack owl --thread ID` to follow one thread. With no flags, the owl follows `T3CODE_THREAD_ID` when set, or the current directory's T3 project. It finds the CLI through `T3CODE_CLI_PATH`, then `~/.t3/bin/t3`, then your `PATH`. The skill installer leaves the owl in the checkout.

The owl checks T3 every few seconds. In project view, requests for input come first, then active work, then the latest result. "Turn complete" means T3 finished a turn. After a minute of inactivity the owl sleeps until work resumes. It reads thread status and titles without requesting messages. Reply and approve in T3.

Press Space to pause motion while status keeps updating, or Q to quit. Redirect output or set `NO_COLOR=1` for a single plain-text snapshot.

## What each repo owns

The skills hold no app-specific detail. A repo supplies three things:

- **One check command**, the same locally and in CI.
- **A `verify-<app>` skill** at `.agents/skills/verify-<app>/`, with launch, doctor, drive, evidence, cleanup, and a feature map. The template is in [`skills/nan-prove/templates/verify`](skills/nan-prove/templates/verify/SKILL.md), and [FIRST-PROOF.md](skills/nan-prove/FIRST-PROOF.md) says when to write it.
- **A rule table in `AGENTS.md`** pairing each rule with the check that enforces it. `nan-learn` maintains it.

## Authority

A skill can run automatically without granting any extra permissions. Changes stay local and uncommitted by default. Name each Git, publishing or deployment action you want. See [authority](skills/nan-work/SKILL.md#authority).

## Model roles

The current session leads. To assign specialists, put the roles you want in the instructions your host reads, such as `AGENTS.md`, `CLAUDE.md` or `GEMINI.md`. Replace the placeholders with model IDs and effort settings your host supports. Leave out any role that should use its [default](skills/nan-work/SKILL.md#model-roles).

```text
Use <model-id> for performance work and <model-id> for other delegated tasks.
Use <model-id> with high effort for independent code review.
Use <model-a>, <model-b> and <model-c> for the council.
```

You can work solo. Independent review requires a separate agent. A [council](skills/nan-council/SKILL.md) grade needs at least two distinct models that did not write the work. If a required model is unavailable, the agent reports which step it could not run.

[Judged climbs](skills/nan-climb/SKILL.md) use the same council and half-point scores. Passing requires a median of at least 9.0, no open high-severity findings, and all high and medium findings fixed or justified. Two consecutive median drops end the climb.

## Check

```bash
python3 -I check.py
python3 -I test_install.py
```

The first command checks skill metadata, relative links and prose. The second tests both install modes in temporary home directories. The optional GitHub watcher in `babysit-pr` also needs an authenticated GitHub CLI (`gh`) when the host has no native watcher.

Run `node --test test_owl.cjs` to check the optional owl without a running T3 session.

## License and credit

Original nanstack work uses the [MIT License](LICENSE). Parts of [TASTE.md](skills/nan-design/TASTE.md) adapt Anthropic's [frontend-design](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/frontend-design) under the [Apache License 2.0](LICENSES/Apache-2.0.txt).

The approach and `unslop` adapt [pstack](https://github.com/cursor/plugins/tree/main/pstack) by poteto (MIT). `babysit-pr` (including `scripts/pr-wait`) adapts [tstack](https://github.com/t3dotgg/tstack) (MIT), and `nan-ship`, `nan-review`, and `nan-council` build on ideas from `full-send`, `sol-loop`, and `council` in `tstack`. See [NOTICE](NOTICE) for full license attributions.
