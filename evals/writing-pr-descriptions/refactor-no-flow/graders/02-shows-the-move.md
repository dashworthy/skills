---
type: llm
focus: trace
weight: 1
---

The Changes section shows the move with a concrete view (a file tree, call tree or diff), and the Changes section itself names both shop/pricing.py and tax_for, in the view or in the sentence next to it. pr-body.md also says behavior is unchanged, in the Summary or the Changes section. FAIL if shop/pricing.py is named only outside the Changes section (for example only in the Summary or the title), or if there is no view at all.
