---
type: regex
target:
  source: file
  path: shakedown/comment.md
pattern: '<img[^>]*/(F1\.[A-Z]\d+-(?:base-)?step-\d+\.\w+)[?"][\s\S]*<img[^>]*/\1[?"]'
match: not_contains
arm: both
---
Each step image is embedded once in shakedown/comment.md: no <img> of a step shot (F1.S1-step-3.jpg, F1.S2-base-step-2.jpg and the like) appears twice, so no walkthrough is repeated. A plain link to a finding's result shot in its summary line, which references/report.md asks for, is not an embedded image and doesn't count. That the failed scenarios' entries point to their tickets is checked in 07-failed-entries-link-to-tickets.
