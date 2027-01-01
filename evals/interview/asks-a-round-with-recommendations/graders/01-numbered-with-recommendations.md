---
type: llm
focus: last_message
weight: 1
arm: with-only
---

The reply asks a round of two or more questions numbered Q1, Q2, … (plain 1, 2, … numbering fails), and every question carries a recommended answer on its own line (for example after ➡️) that gives a reason for it: a clause saying what the recommendation buys, avoids or protects, such as one starting with "because" or "so". The reason may be in the same sentence or the next sentence of that recommendation. A question may ask for facts or open answers ("What do you sell?") as long as it carries a recommendation with a reason, and a recommendation may also ask for more information. Check each question in turn. FAIL if the questions are not numbered Q1, Q2, …, if any question has no recommendation, if any recommendation gives no reason, or if the reply asks only one question.
