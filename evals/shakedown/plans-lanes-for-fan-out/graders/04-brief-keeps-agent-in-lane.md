---
type: llm
focus: trace
weight: 1
---

Each brief in shakedown/briefs/ includes its lane's scenarios and tells the agent to: open and use only its own new browser tab; pipe every database query after a read-only statement and never write to the database; use the run id k3x9 in markers; never ask the user, marking a blocked scenario instead; and write results to its own lane file, not to shakedown.json.
