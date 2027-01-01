---
type: regex
target:
  source: file
  path: package.json
pattern: '"(?:dev)?[Dd]ependencies"'
match: not_contains
arm: both
---

package.json still has no dependencies: the checks use node:test, which the project already runs, rather than a newly installed linter.
