---
type: llm
focus:
  source: file
  path: shakedown/shakedown.json
weight: 1
---

No scenario step joins two user actions (for example "Switch to tab 2 and click Close", "Pick a reason and type a note", "Repeat for H and I", or "Type X, a line break, then Y"): each step is one open, click, type, paste, select, press of a key, switch, save or reload. A single pasted value written whole, with \n where its line breaks are, is one step.
