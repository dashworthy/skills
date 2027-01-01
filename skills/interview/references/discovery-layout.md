# Discovery layout

Contents: the Discovery sections · the gate · the decision tree and grilling log · entry templates · states · removing a topic

The record starts as a copy of the plan template ([`../assets/plan-template.md`](../assets/plan-template.md)), which already holds every section below with placeholder entries. Fill and copy those entries rather than writing new layouts. When a related plan already sets a style, copy it over these defaults.

State is carried in words: each heading carries AGREED, OPEN, ALREADY PLANNED or APPROVED, and gaps carry their severity in words.

## The Discovery sections

One `##` heading per section, in this order.

| # | Section | Holds | States |
|---|---|---|---|
| — | The gate | The exit criteria as checkboxes, and the "Gate passed" line | open until the "Gate passed" line is filled |
| 1 | Overview | The ask (the ticket quoted verbatim), ticket questions (T1…), draft story statements, today (from the codebase map), planned work nearby (from the backlog), the proposed shape, glossary, out-of-scope line | — |
| 2 | Gaps | G1… entries | blocks the ask, needed for correct data, or can come later |
| 3 | Process flows | F0… mermaid flows, one per ticket question plus the cross-cutting ones | — |
| 3b | Behaviour matrix | Only when the feature changes existing actions or automations | unchanged, changes, or open |
| 4 | Decision tree and grilling log | The design tree (mermaid), then one block per round | settled, in this round, OPEN, or waits on an earlier answer |
| 5 | Decisions | D1… entries, then O1… open questions | the recommended default is marked |
| 6 | Follow-ups | FU1… entries | proposed or APPROVED |

- **F0 is the shared rule** every other flow calls. Draw it first; the rest reference it by name.
- **The behaviour matrix:** rows are the states the data can be in, columns are the existing actions and automations. Each cell shows today, then proposed.
- **The out-of-scope line** lists what the user ruled out as a future consideration. Leave it out for topics the user removed outright.

## The gate

The first section of Discovery. Its boxes are the exit criteria: no frontier left in the tree; every gap, decision and flow agreed or removed; no OPEN item unless the user deferred it by name; every fact looked up and every look-and-feel question prototyped; the user's confirmation in their own words. Tick each box as it becomes true. When the user confirms, fill "Gate passed, ‹Mon D›: ‹their words›". `to-spec` and `to-stories` read this line before they build on it.

## The decision tree and grilling log

- **The tree** is a mermaid flowchart (left to right): the root decision, its branches, and the decisions hanging off each. Label each node with its question number, a few words, and its state (settled, OPEN, in this round, waits on Q‹n›). Redraw it after every round with the new states and any new branches.
- **The log** has one `**Round n**` block per round, in order. Each question gets the user's answer verbatim, or "yes, as recommended", plus the recommendation when they chose something else. Then **Changed:** (every entry and flow it touched) and **Unblocked:** (the questions it opened). Note **Pushed back:** when the user challenged a question.
- **Facts looked up, not asked** lists each fact the interview found itself, with path:line and the question it settled.
- **The current round** lists the questions waiting on the user, each with its ➡️ recommendation.

## Entry templates

**Gap**

> **G‹n›** ‹the problem, in today's terms›
> - **Today:** ‹what the code does› (‹path:line›)
> - **Proposal:** ‹the fix›. Handled by F‹n›, D‹n›.

Keep "Today" when the entry is later agreed; it's the evidence the decision rests on.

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

## States

| State | Stamp added to the entry's heading or body |
|---|---|
| Proposed | none |
| Agreed | `AGREED, <Mon D>: <the answer in one line>` |
| Already planned elsewhere | `ALREADY PLANNED, <Mon D>: <which plan or story>` |
| Open | `OPEN, revisit later`, plus an O entry under Decisions |
| Context from the user | their use cases or reasoning, verbatim where possible, as a quote |

A flow box that depends on an open item says OPEN in its label too, so the flows show what is still unsettled.

## Removing a topic

When the user drops something from scope:

1. Find every mention first: entries, flow boxes, matrix cells, glossary, overview, and the spec or stories if they exist.
2. Delete the entries outright. Strip the topic from every other section.
3. Renumber everything after the deleted entries in each series (G, D, F, T, O, FU) with no skipped numbers, and update every cross-reference in text.
4. Report a Was → Now table so the user can follow references they remember.

Add an out-of-scope line only when the user calls it a future consideration. "Like it was never discussed" means no trace at all.
