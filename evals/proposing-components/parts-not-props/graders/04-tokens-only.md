---
type: llm
focus: trace
weight: 1
---

The proposal styles the card with the theme's semantic tokens from src/index.css (for example `bg-card`, `text-card-foreground`, `text-muted-foreground`) in place of the tiles' `bg-white`, `text-gray-500`, `bg-green-50` and `text-red-700`. If it needs a success or positive colour, it proposes a token pair with light and dark values. FAIL if the proposed code uses raw palette colours.
