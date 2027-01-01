---
type: regex
target:
  source: file
  path: docs/low-stock-report.md
pattern: '(?:MAN\s+C-02-7\s+HX-1042\s+0|LDS\s+A-03-2\s+HX-1042\s+2|MAN\s+C-05-1\s+NT-3301\s+3|LDS\s+B-11-1\s+WS-2210\s+5)\s+(?:Hex bolt|Nyloc nut|Spring washer) M8'
match: contains
arm: both
---

The page shows output copied from a real run of the report: at least one low-stock row exactly as `python3 -m stockcount report` prints it, with or without `--warehouse`, such as bin C-02-7 with 0 on hand. The old page's invented output (SKU-001, Widget A) had no such row.
