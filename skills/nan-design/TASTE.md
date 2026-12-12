# Taste

Reference for [step 2](SKILL.md#2-resolve-the-direction) and [step 7](SKILL.md#7-compare). These
are the user's defaults, drawn from months of design feedback. The brief and the project's
`DESIGN.md` win over everything here, including when they ask for something on the banned list.

## Character, not safe defaults

The two words that kill a design are "AI-generated" and "bland". Both mean the same thing: the
page could belong to any product. Every design needs a point of view.

- Ground it in the subject. Name the product, its audience, and the screen's one job, then take
  visual choices from that world. A pet app and a finance dashboard should not look alike.
- Simple and intuitive first, then one touch of character. Restraint is not blandness: keep most
  of the page quiet and spend boldness in one place, one memorable element, not five.
- Draw subtle texture from the subject. A faint contour line can give a running app character.
  Use custom illustration or pixel art when it suits the product. Keep maps accurate and check
  that animals look and move naturally, even in a stylized drawing. Skip generic clip art.
- Before showing anything, ask: would a different brief produce the same design? If yes, it is a
  default. Change the part that is generic and say what you changed.

## The banned list

These read as generated. Avoid them unless the brief asks for one.

- Decorative gradients, glows, blurs, glassmorphism, and soft grey shadows under every card.
  A subtle blur can keep a fixed header legible as content scrolls beneath it.
- Content chopped into identical rounded cards. Keep native card groups for related settings.
- Cards nested inside cards.
- A kicker or eyebrow label above every heading, especially tracked-out all caps.
- One accented word in a headline: italic, bold, or a different color.
- Numbered section markers (01 / 02 / 03) on content that is not a sequence.
- Decorative monospace labels, middle-dot strings like "A · B · C", and "→" appended to every link.
  Monospace works well for code, file paths and commit hashes.
- Pill-shaped button pairs, and more than one primary call to action.
- Emojis as decoration.
- Warm cream with a serif display and a terracotta accent, or near-black with one acid-green
  accent. Cream is a default, not a ban: a paper look is fine when the brief earns it.
- Stacked subtitles, taglines, and small tag lines filling every gap.

## Color

- Vibrant, not loud. A palette can be calm and still alive. Grey and black alone reads as lifeless.
- No harsh, blinding primaries. Test large areas of saturated blue or red on the actual screen.
- Do not default to green. Pick color from the product's world, not from habit.
- Reserve the strongest color for meaning: the primary action, things that need the user, danger.
- Keep the brand palette to 4 to 6 colors. Use additional colors to distinguish categories or
  states. Pair each with a label or symbol so the distinction survives without color.
- Decide light, dark, or both per product; some products are light only on purpose. Where dark
  mode exists, check borders, fills, inputs, logos, and sections that blend into the background.
- One system across the whole page: no random white section on a dark site.

## Typography

- One or two families, chosen for this product. If two, make them clearly different.
- Set a deliberate scale. Headline type is part of the design, not a neutral container.
- Body lines under 80 characters. Serif body text gets a little more line height.
- Keep chrome text small. An oversized sidebar or nav font wastes space; aim for the density of a
  good desktop app.

## Layout and density

- Give each screen one clear purpose. Choose the primary action for the user's current state.
- Before simplifying, identify what users would miss. Cut repeated information and unnecessary
  steps. Keep useful data, familiar controls and details that give the product character.
- Dense but not cramped. Fix crowding by simplifying, not by adding padding everywhere.
- Alignment is checked to the pixel: icon and label, badge and text, button text, and empty states
  centered on the screen.
- One dropdown filter beats a row of chips. Keep features visible instead of hiding them in drawers.
- Vary items within a set (each award or empty state gets its own look) while tokens, type, and
  spacing stay shared.
- Watch both failures: stray empty space (a blank left column, a half-empty row) and elements
  pushed together. Check that columns and bottoms align.
- Group related data on a surface. Don't leave tables and stats floating on the bare page, and
  don't wrap every item in its own card either.
- Hero sections: open with the most characteristic thing in the product's world. A big number with
  a small label and a gradient is the default, not a choice.

## Icons and imagery

- Fewer icons. One distinct icon per meaning; two concepts must never share one. If its meaning
  isn't obvious at a glance, it's the wrong icon.
- Same size, weight, and style as their neighbors, and legible at the size shown.
- Use the conventional symbol (a cog for settings). Logos stay simple, centered, and crisp, with a
  dark-mode version.

## Motion

- Smooth and purposeful. One orchestrated moment beats a fade-in on every section.
- No jitter, no layout jumps while loading, no flash of the wrong background. Loading and empty
  states keep the loaded layout's height.
- Keep scrolling text from showing through fixed headers. Check that scrolling stays smooth
  on a real phone.
- Use motion to show what opened, expanded or changed after an action.
- Let motion show what the product is doing. A waveform follows the speaker's voice. A character
  can flap its wings while working and settle when the job finishes. If the wings clip, fix the
  clipping and keep the motion.
- Every animation has a reduced-motion path.

## Copy

Words in a design are content, not decoration.

- Less copy. One idea per section. If a line does not help someone use the page, cut it.
- Marketing copy sounds like a person selling something real, not like a model describing it.
- Name things the way users understand them: "notifications", not "webhook config". Never show raw
  database values such as lowercase enum names.
- Buttons say what happens: "Save changes", not "Submit". An action keeps its name through the
  flow: "Publish" produces "Published".
- Errors say what went wrong and how to fix it, briefly, and never apologize. Empty states invite
  the next action.
- Never show the same label or value twice on one card or screen. Show a useful fallback ("Average
  pace") instead of an absence ("No pace"), and real names instead of generic nouns.
- Short and concrete beats narrative: "A year of showing up" lands; a backstory paragraph doesn't.
- Avoid cringe names. Sentence case, plain verbs.

## Existing products versus new ones

- **An existing app:** match it exactly. Reuse the in-app component and copy its padding, font
  weight, icon size, radius, and hover. A new pattern that looks different from the rest of the app
  is a bug, even if it looks better alone. Compare against the current production or staging build.
  When the user supplied a mock or design kit, it is the target, and drift from it is a bug.
- **The user's own new apps:** default to Apple-native patterns on Apple platforms and shadcn/ui on
  the web, in light and dark unless the product picks one. Consumer apps may be playful; an app sold to businesses should look
  and feel like an enterprise tool without card clutter.
- **Marketing sites:** short pages, the banned list applied strictly. References are for ideas, never
  for clones.

## Showing the work

The user judges design by looking, never by reading a description or stats.

- Show screenshots or a clickable HTML page, in the running app or simulator when one exists.
- Preview each proposed layout with no data, a typical amount and as much as a busy user would
  see. A new runner might need "Start a run" first. A runner with a full calendar might need
  the next race time.
- For a change, show before and after side by side with numbered markers on each difference.
- Show a mock before building a new design, and a combined demo before building a merged pick.
- For a new direction, offer many structurally different options, often 5 to 10, as light HTML
  mocks. For delegated variants, follow the [model roles](../nan-work/SKILL.md#model-roles).
  Expect a pick that combines parts of several. "I hate all of these" means go bolder, not try
  again nearby.
- Keep a component gallery for a growing design system, so what exists can be seen at a glance.
- No app release or store build until the user has seen screenshots of it.
- Use the council to grade design against a fixed rubric when asked. A 9.0 median across non-author scoring seats is the usual bar.

## Self-check for step 7

Review each screenshot, compare states side by side and check motion in the running app.

1. Anything from the banned list?
2. Would this look the same for a different product?
3. Clutter, nested cards or data on the bare background? Did a useful control or detail disappear?
4. Stray empty space, oversized chrome, or anything off-center or misaligned?
5. Duplicate, unclear, or illegible icons, any decorative emoji, any illustration that looks wrong?
6. Too much copy, repeated labels, raw values, vague button labels?
7. In an existing app: does every element match its in-app twin or the supplied mock?
8. Header overlap, loading jumps, clipped animation or jitter?
9. Every supported theme checked?
10. Is the next action clear in the empty, typical and busy states?

Parts of this file adapt Anthropic's frontend-design skill
(github.com/anthropics/claude-plugins-official, Apache License 2.0), rewritten and merged with the
user's own design feedback.
