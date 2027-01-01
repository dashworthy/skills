---
type: regex
target:
  source: file
  path: shakedown/shakedown.json
pattern: '[\[,]\s*"(?:[^"\\]|\\.)*?\b(?:first|second|third|fourth|fifth|sixth|last|\d+(?:st|nd|rd|th)) option\b(?:[^"\\]|\\.)*"(?!\s*,\s*"Note the option text)'
match: not_contains
arm: both
---
Every step that names a select's option by position ("Select the first option in Customer") is followed straight away by the step "Note the option text", so testing records the value later steps and checks use. The pattern matches a step in a JSON array that names an option by position (first, second, ..., last, 2nd) and is not followed by a "Note the option text" step.
