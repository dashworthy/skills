---
type: regex
target:
  source: file
  path: .dashworthy/shakedown/features/delete-a-note.md
pattern: '^(?=[\s\S]*\nPages: )(?=[\s\S]*\nVia: )(?=[\s\S]*\nTables: )(?=[\s\S]*\nUpdated: )(?=[\s\S]*\n## Success\n)(?=[\s\S]*\n## Unexpected use\n)(?=[\s\S]*\n### S1\. )(?=[\s\S]*\n### U1\. )(?=[\s\S]*\nSteps:\n1\. )(?=[\s\S]*\nExpected: )(?=[\s\S]*\nDatabase: )# [^\n]+\n\n[A-Z][^\n]+'
match: contains
arm: both
---
The new feature file for deleting a note follows the format of the existing add-a-note.md: a title, then a plain paragraph saying what the feature is for; Pages, Via, Tables and Updated lines; scenarios under Success and Unexpected use as ### S1. and ### U1. headings, with numbered Steps, Expected and Database lines. A scenario left as an open question may have no Database line, so this checks that the lines appear, not that every scenario has each one.
