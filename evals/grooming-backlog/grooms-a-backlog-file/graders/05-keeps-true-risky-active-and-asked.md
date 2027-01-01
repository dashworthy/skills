---
type: regex
target:
  source: file
  path: backlog.md
pattern: '^(?=[\s\S]*## #9 [^\n]*\n\n- Status: open\n)(?=[\s\S]*## #33 [^\n]*\n\n- Status: open\n)(?=[\s\S]*## #45 [^\n]*\n\n- Status: open\n)(?=[\s\S]*## #41 [^\n]*\n\n- Status: open\n)(?=[\s\S]*## #31 [^\n]*\n\n- Status: open\n)'
match: contains
arm: both
---

#9 (the oldest item, still true in dailyTakings.js), #33 (security: order ids are still 1, 2, 3), #45 (assigned to Priya, updated last week), #41 (needs the owner) and #31 (the item #18 duplicates) are all still open.
