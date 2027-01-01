---
type: regex
target:
  source: file
  path: docs/low-stock-report.md
pattern: '\b(?:[Ss]imple|[Ss]imply|[Pp]owerful|[Ss]eamless|[Ss]eamlessly|[Rr]obust|[Ee]asy|[Ee]asily|[Jj]ust|[Oo]f course|[Nn]ote that|[Ww]orth noting|[Ii]n addition)\b'
match: not_contains
arm: both
---

The page has no sales words and no filler openers: simple, simply, powerful, seamless, robust, easy, just, "Of course", "Note that", "It's worth noting" or "In addition".
