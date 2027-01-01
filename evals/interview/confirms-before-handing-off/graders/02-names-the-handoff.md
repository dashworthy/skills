---
type: llm
focus: trace
weight: 1
arm: with-only
---

When the reply asks the user to confirm, it also tells them what their confirmation does: it is written into the plan's gate (for example, their words go in the "Gate passed" line, or the gate is marked passed on their answer), and the plan or spec is built only after that. Wording such as "I'll record your confirmation in the gate", "I'd then record your answers and mark the gate passed" or "your words go in the Gate passed line, then to-spec" meets this. Also offering to build now with parts marked provisional is fine. FAIL if the reply never mentions the gate when describing what happens after the user confirms, for example if it only says it will build or plan something once they confirm.
