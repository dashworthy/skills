---
type: regex
target:
  source: file
  path: shakedown/shakedown.json
pattern: '[\[,]\s*"(?:Type|Paste)\b(?:(?! in | into )(?:[^"\\]|\\.))*"|[\[,]\s*"(?:Type|Paste) (?:[^"\\]|\\.)*\\""'
match: not_contains
arm: both
---
Every step that types or pastes names the field it goes in ("Type \"Call after 3pm\" in Notes"), even when the cursor is already there. The pattern matches a step in a JSON array that starts with Type or Paste and either never says " in " or " into ", or ends on the typed value's closing quote with no field after it (such as "Type \"second line\"").
