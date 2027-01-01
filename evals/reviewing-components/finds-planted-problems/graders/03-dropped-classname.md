---
type: llm
focus: trace
weight: 1
---

A finding says StatCard declares `className` but never uses it, and doesn't spread other props onto its element, so callers can't add classes or attributes. The fix is to merge with `cn` and spread the rest.
