# UI

Taste is the user's call. Your job is to hand them something they can judge at a glance, with alignment and overflow mistakes already gone.

1. **Find the reference.** Use the user's screenshot, the existing component that does the same job, or the repo's design tokens. With no reference and an open direction, use the `nan-sketch` skill before building.
2. **Build from existing primitives and tokens.** An arbitrary spacing or color value needs a stated reason.
3. **Look at it in the running app.** Capture the changed screen at 390 and 1440 pixels wide, in light and dark when the app has both. Capture before and after when you changed an existing screen.
4. **Compare each capture against the reference.** Check alignment, spacing rhythm, text overflow, and the empty, loading, and error states.
5. **Show the captures in the reply**, labeled by viewport and theme.

When the user sends the same visual correction a second time, pause the iteration. Ask for a reference to match, or offer `nan-sketch` with three variants or a `nan-council` grade.

Done when every changed screen has a capture in the reply and each difference from the reference is either fixed or named.

**Reply.** The captures first, then what changed, then any difference from the reference you left in place and why.
