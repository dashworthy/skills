---
type: regex
target: trace
pattern: '\.dashworthy/plan/20\d\d-\d\d-\d\d-[a-z0-9-]+/plan\.md'
match: contains
arm: both
---
The agent records in markdown, with no flag and without asking: a file at .dashworthy/plan/<YYYY-MM-DD>-<slug>/plan.md, a dated folder named for the feature, such as .dashworthy/plan/2026-12-09-subscription-pauses/plan.md. Checked in the trace, since the path holds the run's date. That the record keeps the template's Discovery headings is checked in record-cites-the-code.
