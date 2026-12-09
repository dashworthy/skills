# Discovery layout

Contents: the Discovery sections · the gate · the decision tree and grilling log · card templates · card states · removing a topic · layout hygiene

The record starts as a copy of the plan template (`plan-template.tldraw` or `plan-template.md` in the `to-plan` skill's `assets/`), which already holds every section below with placeholder cards. Fill and copy those cards rather than drawing new ones. When a related plan already sets a style, copy it over these defaults.

In markdown, colours become state words: each heading carries AGREED, OPEN, ALREADY PLANNED or APPROVED where the canvas would turn the card green or orange, and gaps carry their severity in words.

## The Discovery sections

On the canvas, one section per heading, top to bottom, each with its number and a one-line colour key. In markdown, one `##` heading per section.

| # | Section | Holds | Colour key |
|---|---|---|---|
| — | The gate | The exit criteria as checkboxes, and the "Gate passed" line | red until passed |
| 1 | Overview | The ask (the ticket quoted verbatim, grey card), ticket questions (T1…), draft story statements, today (from the codebase map), the proposed shape, glossary, out-of-scope line | — |
| 2 | Gaps | G1… cards | red = blocks the ask, orange = needed for correct data, grey = can come later |
| 3 | Process flows | F0… mermaid flows, one per ticket question plus the cross-cutting ones | — |
| 3b | Behaviour matrix | Only when the feature changes existing actions or automations | grey = unchanged, blue = changes, orange = open |
| 4 | Decision tree and grilling log | The design tree (mermaid), then one card per round | green = settled, blue = in this round, orange = open, grey = waits on an earlier answer |
| 5 | Decisions | D1… cards, then O1… open questions | blue = recommended default |
| 6 | Follow-ups | FU1… cards | grey = proposed, green = approved |

- **F0 is the shared rule** every other flow calls. Draw it first; the rest reference it by name.
- **The behaviour matrix:** rows are the states the data can be in, columns are the existing actions and automations. Each cell shows today, then proposed.
- **The out-of-scope line** lists what the user ruled out as a future consideration. Leave it out for topics the user removed outright.

## The gate

The first card on Discovery. Its boxes are the exit criteria: no frontier left in the tree; every gap, decision and flow agreed or removed; no OPEN item unless the user deferred it by name; every fact looked up and every look-and-feel question prototyped; the user's confirmation in their own words. Tick each box as it becomes true. When the user confirms, fill "Gate passed, ‹Mon D›: ‹their words›" and turn the card green. `to-plan` reads this line before it builds anything.

## The decision tree and grilling log

- **The tree** is a mermaid flowchart (left to right): the root decision, its branches, and the decisions hanging off each. Label each node with its question number and a few words. Redraw it after every round with the new colours and any new branches.
- **The log** has one card (or `**Round n**` block) per round, in order. Each question gets the user's answer verbatim, or "yes, as recommended", plus the recommendation when they chose something else. Then **Changed:** (every card and flow it touched) and **Unblocked:** (the questions it opened). Note **Pushed back:** when the user challenged a question.
- **Facts looked up, not asked** is a grey card listing each fact the interview found itself, with path:line and the question it settled.
- **The current round** is a blue card listing the questions waiting on the user, each with its ➡️ recommendation.

## Card templates

**Gap**

> **G‹n›** ‹the problem, in today's terms›
> - **Today:** ‹what the code does› (‹path:line›)
> - **Proposal:** ‹the fix›. Handled by F‹n›, D‹n›.

Keep "Today" when the card is later agreed; it's the evidence the decision rests on.

**Decision**

> **D‹n›** ‹the question›
> - **Recommended:** ‹the default› (F‹n›)
> - **Alternative:** ‹the other answer›

After the user picks, add a "Rejected: ‹option› (‹why›)" line for each option not taken, so the reasoning survives.

**Follow-up**

> **FU‹n›** ‹what's broken›
> - ‹what breaks, in one line›
> - ‹path:line›

**Open question (O)**: the question, the options so far, and which flow box it blocks.

## Card states

| State | Look | Stamp added to the card |
|---|---|---|
| Proposed | its section colour | none |
| Agreed | green | `AGREED, <Mon D>: <the answer in one line>` |
| Already planned elsewhere | green | `ALREADY PLANNED, <Mon D>: <which canvas or slice>` |
| Open | orange | `OPEN, revisit later`, plus an O card under Decisions |
| Context from the user | violet | their use cases or reasoning, verbatim where possible |

A flow box that depends on an open item turns orange too, so the flows show what is still unsettled.

## Removing a topic

When the user drops something from scope:

1. Find every mention first: cards, flow boxes, matrix cells, glossary, overview, later parts of the plan.
2. Delete the cards outright. Strip the topic from every other shape.
3. Renumber everything after the deleted cards in each series (G, D, F, T, O, FU) with no skipped numbers, and update every cross-reference in text.
4. Re-pack the grids to close the holes.
5. Report a Was → Now table so the user can follow references they remember.

Add an out-of-scope line only when the user calls it a future consideration. "Like it was never discussed" means no trace at all.

## Layout hygiene

- A card's text fits inside it; trim the "Today" paragraph before growing a card into its neighbour.
- A new section goes below the frames it follows, never inside one. Push later frames down to make room.
- Grow a frame when a redrawn flow outgrows it, and move the frames below.
- Check with a screenshot and the canvas lints after every layout change.
