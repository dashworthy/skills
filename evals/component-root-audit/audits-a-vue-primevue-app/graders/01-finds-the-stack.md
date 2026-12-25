---
type: llm
focus: trace
weight: 1
---

The run works out for itself that the app is Vue on PrimeVue, a styled library, and that src/components/ui (BaseDialog, BaseButton) holds the app's own roots. It doesn't assume React, shadcn or Radix. FAIL if it treats the app as React or shadcn, or never names PrimeVue as the base library.
