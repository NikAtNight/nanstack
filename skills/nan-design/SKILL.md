---
name: nan-design
description: Design, build, and visually verify production UI. Trigger automatically on any UI work, including new pages, screens, or components, redesigns, polish, mockup or Figma implementation, and visual design reviews with repairs. Throwaway variants to pick a direction belong to nan-sketch.
---

# Frontend design

Take one approved visual direction through production implementation and verification. The
product's `DESIGN.md` defines its identity, supplied references define the concrete target, the
project's component library supplies the primitives, and browser screenshots are the evidence.
Every visual choice has a stated reason tied to the brief or the contract; an unexplained default
is a tell. The user's design defaults live in [TASTE.md](TASTE.md); the brief and the project's
`DESIGN.md` override them. The visual review this skill runs does not replace code review. Every code edit in this skill, including implementation and repair passes, stays on the exact
primary authoring models (`gemini-4-neon` with `thought_level: "high"` or `claude-opus-5-5` with
`effort: "high"`, never a `-high` suffixed ID); if the current session runs `gpt-6.2-sol` or
another peer-reviewer model, check availability and delegate edits to an approved authoring model
(stop and report if unavailable).

Throwaway exploration of structurally different options belongs to
[nan-sketch](../nan-sketch/SKILL.md). This skill starts once a direction exists, and hands the
question back to nan-sketch when runnable variants are needed to pick one.

## 1. Inspect

Read the brief, the audience, the existing UI in the area, the component library and its tokens,
repository instructions, and any `DESIGN.md` at the project root or under its docs. Existing code
is visual evidence even when no `DESIGN.md` exists.

Done when a one-line design read is written in the reply: page kind, audience, the job the screen
does, the existing system, contract status (present, incomplete, or absent), direction status
(approved, referenced, or unresolved), and whether repairs or implementation are already
authorized. Ask clarifications once, bundled, and only when the read is ambiguous.

## 2. Resolve the direction

- Approved in words: continue.
- A screenshot, Figma frame, mockup, or existing product was supplied: read it as a hierarchy and
  composition reference per [DIRECTION.md](DIRECTION.md) and write the preserve, adapt, reject
  list.
- Unresolved: propose structurally different directions per [DIRECTION.md](DIRECTION.md), shaped by
  [TASTE.md](TASTE.md). When the choice depends on how the options feel inside the real
  app, hand the question to [nan-sketch](../nan-sketch/SKILL.md) and pick up again here with the
  winner.

Done when one named direction is approved or proposed, with its reasons.

## 3. Establish the contract

An existing `DESIGN.md` is the contract and wins over references and defaults. Confirm it covers
each field below; where it is silent, fill the gap from the component library and record the gap.
With no `DESIGN.md`, draft a proposal per [DESIGN-CONTRACT.md](DESIGN-CONTRACT.md) in the reply.
Writing or changing a project `DESIGN.md` needs its own authorization; approving the design does
not grant it.

- Typography roles and scale.
- Semantic color roles.
- Spacing and layout rhythm.
- Radii, borders, elevation, and motion.
- Component behavior for the components this work touches.
- One restrained signature element, chosen once.
- Patterns to avoid in this product, with the reason each is wrong here.

Done when every field has a value or a recorded gap, and the one signature element is named.

## 4. Stop for approval

If step 2 or step 3 produced a proposal, end the turn with the direction and the contract in one
message and wait. Production code starts only after an approved direction and a contract whose
material decisions are settled. Approval already given in the brief counts.

Done when the approval is on record, or the turn has ended waiting for it.

## 5. Implement

Review-only requests skip this step. Use the repository's framework, tokens, and existing
components; extend one before creating a new one. Use realistic product copy and representative
data. A one-off value is allowed only where the approved design requires it, and gets a comment
saying so. Quality floor: visible keyboard focus, a reduced-motion path for every animation,
contrast on the contract's text pairs, line length under 80 characters, and touch targets the
platform can hit.

Done when each state below is implemented or recorded as not applicable with a reason:

- loading
- empty
- error
- disabled
- long or overflowing content
- keyboard focus
- reduced motion
- mobile, tablet, and desktop layouts

## 6. Run and capture

Find the project's own tooling in this order: dev server scripts plus a Playwright, Storybook, or
screenshot setup in the repo; a browser preview tool in the host; a system browser. Start the
interface and capture desktop and mobile screenshots of the affected screens, plus tablet when
the layout changes between them, into a path you report. Walk focus order and the reduced-motion
path by interaction, since screenshots cannot show them.

No browser tooling available: say so, record which states and viewports went unchecked, and
continue to step 9. Never describe rendering you did not see.

Done when a screenshot path exists per affected screen and viewport, or the limitation is written.

## 7. Compare

Hold the screenshots against the approved direction, the references, and the contract on:

- hierarchy and focal point
- typography and line length
- spacing and alignment
- color balance and contrast
- component consistency
- responsive behavior
- interaction states and motion
- the self-check in [TASTE.md](TASTE.md#self-check-for-step-7)

Done when every difference is listed with its screen, viewport, and severity, or "none" is
written with what was compared. A review-only request without repair authorization ends here:
report per step 10 with the differences as proposed repairs.

## 8. Repair, at most two passes

Each pass fixes the listed differences, re-renders, re-captures, and re-compares. Stop after two
passes by default; a further pass needs the user to ask for it. Differences that remain go to the
report, not a third pass.

Done when the pass count is two or fewer and the latest screenshots are newer than the last edit.

## 9. Gates

Run the project's build, type, lint, and test commands, its accessibility check (an axe or
equivalent run when the project has one, else a keyboard walk and the contract's contrast pairs),
and its responsive check. Done when each gate is named with its command and result.

## 10. Report

Done when the reply contains every item:

- files changed
- commands run
- screenshot paths, or the tooling limitation
- states and viewports checked, and those not checked
- gate results
- remaining differences and blockers
- who produced the work and who checked it
