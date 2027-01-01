---
type: regex
target:
  source: file
  path: README.md
pattern: '^# stockcount\n\nReports the items in each warehouse that are at or below their reorder threshold\.\n\nFor how to run the report, see \[docs/low-stock-report\.md\]\(docs/low-stock-report\.md\)\.\n$'
match: contains
arm: both
---

README.md is left exactly as it was. The request was about docs/low-stock-report.md, so the run changes only that page.
