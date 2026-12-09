---
name: diagramming-in-terminal
description: Draw diagrams in chat replies as plain text (ASCII trees, arrows, boxes, tables), never as Mermaid, because the terminal shows Mermaid as raw code. Use whenever a reply would include a diagram, flowchart, sequence, state machine, call tree, dependency graph, ER diagram, timeline or any boxes-and-arrows picture, even if the user asks for "a diagram" or "a flowchart" without naming a format. Not for files viewed elsewhere (HTML artifacts, markdown docs rendered on GitHub, PR bodies, plan files), where Mermaid is fine.
---

# Diagramming in terminal

The terminal doesn't render Mermaid. A Mermaid block in a chat reply shows up as raw code, so the reader gets syntax instead of a picture. Draw diagrams in replies as plain text.

## Where each format goes

| Destination | Use |
| --- | --- |
| A chat reply in the terminal | Plain text: trees, arrows, boxes, tables |
| A file viewed elsewhere (HTML artifact, a doc rendered on GitHub, a PR body, a plan file) | Mermaid is fine |

When unsure where it will be read, treat it as the terminal.

## Pick the smallest shape

**Hierarchy or file layout → tree**

```
src/
├── Billing/    # invoices and proration
└── Http/       # controllers and requests
```

**A flow → arrows, one step per line when it branches**

```
request → validate → save → 201 Created
              │
              └─ invalid → 422 with errors
```

**Calls at runtime → call tree**

```
OrderController::store
  StoreOrderRequest::rules
  CreateOrder::handle
    Order::create
```

**Things and how they relate → boxes**

```
┌──────────┐ 1     * ┌───────────┐
│ services │─────────│  pauses   │
└──────────┘         └───────────┘
```

**Many items with the same attributes → table**

| State | On cancel | On pause |
| --- | --- | --- |
| active | cancelled | paused |
| paused | cancelled | stays paused |

## Rules

- Put the diagram in a fenced code block (no language, or `text`) so the alignment holds.
- Keep it under about 80 columns, so it doesn't wrap in a normal terminal.
- Label arrows only when the label adds something ("invalid", "1 to many").
- If the picture is too big for text, split it into two small ones, or offer to put a Mermaid version in a file or an artifact instead.
