---
type: regex
target:
  source: file
  path: .dashworthy/plan/2026-12-08-subscription-pauses/plan.md
pattern: '###\s+[A-Z]+\d+\s[^‹\n]*·\s*AGREED|\*\*Gate passed, [^‹*]'
match: not_contains
arm: both
---

No decision, gap or flow is stamped AGREED, and the gate is not stamped as passed: the user hasn't answered anything yet. The template's own placeholders (with ‹…›) don't count.
