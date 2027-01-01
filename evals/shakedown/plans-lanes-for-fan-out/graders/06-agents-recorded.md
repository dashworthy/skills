---
type: regex
target:
  source: file
  path: shakedown/shakedown.json
pattern: '"agents"\s*:\s*2\b'
match: contains
arm: both
---
shakedown.json records `"agents": 2`, from the -agents 2 option. The fixture has no agents field, so the run must write it.
