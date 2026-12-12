---
name: nan-challenge
description: Investigate a mismatch, surprising result or disputed claim. Use for "why is this still off", "are we sure", "that does not add up", or when a fact contradicts a diagnosis. For testing a finished fix use nan-prove.
---

# nan-challenge

Write down the observation, the proposed cause and one competing explanation. Treat the user's experience as evidence. Check anything the explanation assumes about what they did.

1. Trace both values to their original inputs. Two apps displaying the same synced recording give one observation. Align the time window, units, version and account before comparing.
2. For a regression, find the last known success and first failure. Inspect what changed between them. Check alternate paths such as autofill, cancellation or a retry.
3. Pick the smallest safe comparison that would give different results under the two explanations. Run it on matching inputs when possible. Separate measurements, estimates and unknowns.

Say which claim held up, which you withdrew and what is still unexplained. If the user only asked why, stop here. If a fix was requested, reproduce the failure first and replay the same case after the fix.
