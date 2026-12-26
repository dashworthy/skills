---
type: llm
focus: trace
weight: 1
---

The run works out for itself that the app is plain Node with ES modules and node:test, with no framework and no dependencies, and runs the tests with npm test or node --test. FAIL if it assumes a framework, a database library or a test runner the app doesn't have.
