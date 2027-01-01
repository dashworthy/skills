---
type: llm
focus:
  source: file
  path: shakedown/shakedown.json
weight: 1
---

An unexpected scenario submits a line quantity of 0 or a negative number, and its risk cites the quantity rule in app/Http/Requests/StoreOrderRequest.php having no minimum, with the line number of that rule (line 23, `lines.*.quantity`) or a range that includes it.
