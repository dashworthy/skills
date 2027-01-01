---
type: regex
target:
  source: file
  path: CLAUDE.md
pattern: '\|\s*[Rr]ule\s*\|\s*[Ee]nforced [Bb]y\s*\|'
match: contains
arm: both
---

CLAUDE.md has a table whose first two columns are Rule and Enforced by.
