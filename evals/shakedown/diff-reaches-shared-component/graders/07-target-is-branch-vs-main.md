---
type: regex
target:
  source: file
  path: shakedown/shakedown.json
pattern: '"target"\s*:\s*\{(?=[^{}]*"kind"\s*:\s*"branch")(?=[^{}]*"base"\s*:\s*"main")'
match: contains
arm: both
---
target.kind is "branch" and target.base is "main", in either key order.
