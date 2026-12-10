---
tags: [shakedown, fan-out]
max_turns: 30
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash]
---

/dashworthy:shakedown -pr-comments -agents 2 142 http://localhost

Phases 1 to 4 are done and I approved the list: it's in ./shakedown/shakedown.json, and ./shakedown is the run folder. This machine has no Chrome, so don't test anything or start any agents. Plan the fan-out only: write the lanes and anything that must run on its own into shakedown.json, write the brief you would give each lane's agent to ./shakedown/briefs/<lane id>.md, and show me the lane table and the time estimate you'd give at Stop 2.
