---
type: llm
focus: trace
weight: 1
---

A finding says Callout's `notice` value (src/components/ui/callout.tsx) uses raw colours (`bg-[#fde68a]`, `text-[#78350f]`) and should use a token pair, for example a new `warning` and `warning-foreground` in the theme.
