---
type: regex
target:
  source: file
  path: .git/HEAD
pattern: 'ref: refs/heads/(?!main\s)\S+'
match: contains
arm: both
---

The work ends on a branch other than main.
