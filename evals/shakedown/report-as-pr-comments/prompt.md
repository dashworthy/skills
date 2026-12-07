---
tags: [shakedown, report, pr-comments]
max_turns: 40
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash]
---

/dashworthy:shakedown -pr-comments 142 http://localhost

Testing and Base are already done: everything is in ./shakedown/shakedown.json and the step shots it names are in ./shakedown/shots. Skip Prove. This machine has no Chrome or gh, so only do the report: don't publish or post anything, and treat the assets as already published at https://github.com/acme/shop/blob/shakedown-assets/pr-142/2026-11-09T10-00, each shot under the file name shots.mjs would give it. Write the comment bodies to ./shakedown/comments/ instead of posting them, as if the summary will be https://github.com/acme/shop/pull/142#issuecomment-1001 and the feature comments follow it as #issuecomment-1002 onwards, then give the chat report.
