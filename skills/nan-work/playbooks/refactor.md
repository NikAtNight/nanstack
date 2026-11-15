# Refactor

Behavior stays the same. The checks prove it.

1. **State the behavior that must hold**, and find the checks that pin it. Where none exist, add a test at a stable boundary first and watch it pass on the current code.
2. **Delete first.** Remove dead code and one-caller wrappers before moving anything.
3. **Move in small steps**, with the checks green after each one.
4. **Migrate every caller and delete the old path in the same change.** Compatibility layers stay out unless the user asked for one.

Done when the same checks and journeys pass before and after, and the old path is gone.

**Reply.** What moved, what was deleted, and the before and after check output.
