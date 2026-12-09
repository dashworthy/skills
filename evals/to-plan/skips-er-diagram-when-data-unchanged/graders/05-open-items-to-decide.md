---
type: llm
focus: trace
weight: 1
---

Where Discovery left something undecided (such as what happens when the customer id in the filter is unknown, or which customers the filter lists), the plan puts it on a To decide line and nothing else in the plan settles it. A recommendation offered as a question for the user is fine. FAIL if the plan adds a file or class for the undecided behaviour (for example a form request that validates customer_id), writes a validation rule for it, or describes the behaviour as the design, unless that line is marked provisional and names the To decide item.
