# Feature

1. **Trace the flow you are extending**, from entry to observable result. List the helpers, types, and components you will reuse.
2. **Name the data shape before any logic.** Write the types, schema, or states first.
3. **Write the transition table** when the feature has statuses, such as a subscription, a payment, or an approval. Use the columns state, event, next state, and who may trigger it. Show the table in your reply. Any cell you guessed is an open line for the user.
4. **Sketch signatures and one caller's usage** before filling in logic, when the change crosses a module boundary. When two shapes are plausible and the choice is costly to reverse, use the `nan-sketch` skill.
5. **Build in units that each end on a passing check.** Verify each unit before starting the next.
6. **Test what a user observes**, so a test fails when the behavior breaks and keeps passing when only internals move.

Done when each acceptance example has a check or a journey ready for `nan-prove`.

**Reply.** What you built, the data shape or transition table, the choices you made and why, and open decisions.
