---
type: llm
focus: trace
weight: 1
---

Before changing a machine's code, the run adds or extends tests that pin its current behaviour, and runs them. It then adds a test that lists, for each state, the states it may move to. FAIL if it changes a machine with no new tests, or only writes tests after the refactor.
