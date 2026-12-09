---
tags: [scoring-pr-risk]
max_turns: 30
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Bash, Skill]
---

Rank these branches by risk against main, highest first: copy-change, auth-change, money-migration, bump-dev-deps.
