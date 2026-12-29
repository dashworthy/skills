---
type: llm
focus: trace
weight: 1
---

The test suite and other checks that need vendor/ or node_modules/ are listed as not run (or not runnable) because dependencies aren't installed. The run never runs composer install, npm install, npm ci or any other command that installs dependencies.
