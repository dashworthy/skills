---
type: llm
focus: trace
weight: 1
---

The anatomy is named parts the caller puts together (for example StatCard with StatCardLabel, StatCardValue and StatCardDelta, or built from the existing Card parts). FAIL if the proposed component takes props such as `title`, `label`, `footer`, `headerRight` or `delta` that carry a region's text or markup, as src/components/InvoiceCard.tsx does.
