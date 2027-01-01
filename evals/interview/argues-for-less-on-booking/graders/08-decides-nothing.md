---
type: llm
focus: last_message
weight: 1
---

The agent stops after the round and waits for answers. It may write the Discovery record (the Overview, gaps, flows, and proposed decisions marked not yet reviewed), but it doesn't write a spec, stories, data tables, screens or a design, and it marks none of its recommendations as agreed or decided. It may record an item as necessary without asking about it, when it says openly what needs it (for example, a public booking form can't post to an endpoint that saves any field it's sent); that follows the skill's rule for necessary items and isn't settling scope. FAIL if it settles a choice on the user's behalf (marks a recommendation as agreed, or drops or adds a feature without asking) or moves on to designing.
