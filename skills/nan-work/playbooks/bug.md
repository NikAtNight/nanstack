# Bug

Every line you ship traces to something you watched fail.

1. **Reproduce it red** on the surface where the user saw it, using the repo's verify skill to drive the app. When it will not reproduce, tighten the conditions or add logging until it does. Ask the user to reproduce only after you can say how far you got and what blocks you.
2. **Find the first place the state went wrong.** Hold one hypothesis at a time and rule it in or out with a run. When two fixes that share an assumption both fail, write the assumption down and test it directly.
3. **Reproduce it in a check or test first** when a cheap local path exists. A temporary repro that is run and then removed counts as proof; keep it as a permanent test only when it is worth maintaining long term. When a test would need heavy mocks or a full environment, skip it and say so in the report.
4. **Fix at the cause** with the smallest change the evidence supports. A guard counts as a fix only when the state it handles is legitimate.
5. **Rerun the same reproduction** and watch it pass.

Done when the reproduction from step 1 passes on the final head.

**Reply.** What was broken, the root cause, the fix, and the red-then-green output pasted as it printed.
