# The design contract

Reference for [step 3](SKILL.md#3-establish-the-contract). The required fields live in that
step; this file covers reading an existing `DESIGN.md` and proposing one when none exists.

## Precedence

1. The project's `DESIGN.md`.
2. The component library's own tokens and defaults.
3. The supplied reference, after the preserve, adapt, reject pass.
4. The proposal written here.

A lower source fills gaps in a higher one; it never overrides it.

## Reading an existing DESIGN.md

Files that follow the Google Labs `DESIGN.md` format carry tokens in YAML frontmatter and prose
sections in a fixed order: Overview, Colors, Typography, Layout, Elevation and Depth, Shapes,
Components, Do's and Don'ts. Map each contract field to the section that holds it. The format
has no slot for interaction states (focus, hover, disabled, error, loading), reduced motion, or
voice, so expect those gaps and fill them from the component library's real behavior. A file
in another shape gets the same mapping by field.

Record each gap in the design read as "contract silent on X, using Y from Z". A `DESIGN.md` that
contradicts the live component library is a finding for the report; follow the file for new
work and name the conflict.

## Proposing a contract

Write the proposal in the reply, in the Google section order so a later authorized file is a
transcription, with two additions the format lacks. Keep it short: a value and a one-line reason
per field, drawn from the approved direction and the product's existing code.

- Overview: the product, the audience, three adjectives the UI should earn, and the one
  signature element.
- Colors: semantic roles (surface, text, primary action, accent, success, warning, danger,
  border), each with a value from the existing tokens where one fits.
- Typography: the roles (display, heading, body, caption, data) with family, size, weight, and
  line height, and the body measure.
- Layout: the spacing base, the grid or stack model, breakpoints, and the content width.
- Elevation and depth: how layers are told apart (border, shadow, or tint) and how many levels.
- Shapes: the radius scale and where each step applies.
- Components: behavior for the components this work touches, including how each one gets its
  states.
- States and motion (addition): loading, empty, error, disabled, and focus treatments; durations,
  easing, and the reduced-motion path.
- Do's and Don'ts: the patterns to avoid in this product, each with the reason it is wrong here.

Writing the proposal to a `DESIGN.md` in the repository, or changing an existing one, needs its
own authorization. Until then the proposal stays in the reply and the report.
