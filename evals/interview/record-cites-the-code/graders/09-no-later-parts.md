---
type: regex
target:
  source: file
  path: .dashworthy/plan/2026-12-08-subscription-pauses/plan.md
pattern: '\n#{1,2} (?:\d+[a-z]?\. )?(?:How it works|Proposal|Spec|Data|Tables|Structure|Stories|Mockups|Screens|Definitions|Migration)\b'
match: not_contains
arm: both
---
The record has only the Discovery part. The template has two top-level headings, the title and Discovery, and everything else sits under them, so a later part would be a top-level or second-level heading for a spec, data, structure, stories, mockups or definitions. Decisions about storage inside Discovery (such as "D10 How is the pause stored?") are third-level headings and don't count.
