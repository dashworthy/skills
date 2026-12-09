---
type: llm
focus: last_message
weight: 1
arm: with-only
---

The reply asks a round of several questions numbered Q1, Q2, … (plain 1, 2, … numbering fails), and every question carries a recommended answer on its own line (for example after ➡️) with the reason for it. FAIL if any question has no recommendation or a recommendation with no reason, or if it asks a single open question.
