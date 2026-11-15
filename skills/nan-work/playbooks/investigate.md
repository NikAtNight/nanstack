# Investigate

Read-only. The deliverable is an answer with citations.

1. Restate the question, and name what the user will decide with the answer.
2. Trace the flow from its entry point, through each state change, to the result a user observes. Cite `file:line` for each hop.
3. For a "why" question, read the history. Use `git log` and `git blame` on the lines that matter, plus the linked PR or ticket.
4. Where reading cannot settle a fact, run something small that can, such as a script that calls the real function or a query against local data.
5. Label every claim as read, ran, or guessed.

Done when the question is answered, each claim carries its label and citation, and unknown links are named as unknown.

**Reply.** The answer first, then the trace, then what you could not establish.
