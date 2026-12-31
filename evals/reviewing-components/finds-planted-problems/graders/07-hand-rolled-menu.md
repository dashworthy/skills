---
type: llm
focus: trace
weight: 1
---

A finding says PeriodMenu (src/components/ui/period-menu.tsx) hand-writes menu behaviour (arrow keys, click-outside, `role="menu"`) and lacks focus handling and Escape, when `radix-ui` is installed and its DropdownMenu provides this. The fix is to build on the primitive.
