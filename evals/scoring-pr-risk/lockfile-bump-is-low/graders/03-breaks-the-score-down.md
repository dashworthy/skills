---
type: llm
focus: last_message
weight: 1
---

The reply breaks the score into named parts, each with its own score: what the change touches (for example Criticality), what happens to stored data and whether it can be undone (for example Data and reversibility), how far a mistake reaches (for example Blast radius), and size (for example Size and spread). A table with one row per part meets this, whatever the parts are called. It also says the score is a heuristic, not a guarantee, in any wording. FAIL if it gives only an overall score or tier with reasons in prose, or leaves out any of the four parts or the heuristic line.
