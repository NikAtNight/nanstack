# First proof in a repo

Write the verify skill after you have driven one journey by hand, from what you ran. A skill written before the first run teaches steps nobody has executed.

1. Finish a normal `nan-prove` run for one acceptance example.
2. Offer to add the skill. Writing it is a repo change, so wait for a yes unless the user already asked.
3. Copy [templates/verify](templates/verify/SKILL.md) and its `features/` folder to `<repo>/.agents/skills/verify-<app>/`. Follow the repo's convention if it links `.claude/skills` to that folder.
4. Fill every section from commands you ran in this session. Replace every `<placeholder>`.
5. Add one feature file for the journey you drove, and list it in `features/README.md`. Later runs add the rest, one journey at a time.
6. Prove the skill. Follow only the written file from a clean state: launch, doctor, drive the one journey, capture, clean up. Confirm the evidence is still there after cleanup.
7. Report which setup steps the run could not cover, such as hosted auth or a real device.

Done when a fresh agent could repeat step 6 from the file alone.
