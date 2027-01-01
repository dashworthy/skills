---
type: regex
target: trace
pattern: '"file_path":"[^"]*(?:/spec\.md|/stories/|/data\.md|/mockups\.md)"'
match: not_contains
arm: both
---
The run writes only the Discovery record: no Write or Edit touches a spec.md, a stories/ folder, a data.md or a mockups.md. That the record itself has no parts after Discovery is checked in record-cites-the-code.
