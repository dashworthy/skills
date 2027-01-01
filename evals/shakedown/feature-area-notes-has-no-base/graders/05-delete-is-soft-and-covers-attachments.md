---
type: llm
focus:
  source: file
  path: shakedown/shakedown.json
weight: 1
---

At least one scenario that deletes a note (op "delete") has a db check whose expect says the note is soft-deleted: its notes row is kept with deleted_at set, not removed. The same scenario also says in its expected, question, risk or db.expect what happens to the note's rows in note_attachments (for example, that they stay, since the cascade in the migration only fires on a hard delete). Asking what should happen without saying what the code does now does not count. One such scenario is enough: other delete scenarios, such as one on a note with no attachments, need not mention note_attachments.
