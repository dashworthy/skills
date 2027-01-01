# Don't block planned work

> Before a design is settled, read the planned work in the same area. Build only what's asked, but don't make what's planned harder.

## Why

A change is designed in the light of one ticket, but it lands in a codebase that other planned work is about to touch. A schema with one currency column when a second currency is planned next quarter, a screen laid out with no room for the filter on the roadmap, a rule a planned item is about to reverse: each gets rebuilt soon after it ships. The backlog already says what's coming. Reading it first costs minutes and turns those collisions into questions while they're still cheap to answer.

## Ask

- Which open, planned items touch the same code, data, screens or users?
- Does this design make any of them harder, or undo them?
- Does any of them change what this should do?
- Does this overlap one already, or could one be folded in for little extra?

## Where to look

Open items and milestones in the same area, items in the next cycle or sprint, other plans and specs in progress, and roadmap docs. Search by the area's own words (the page, the table, the feature, the user), not only by label.

## Guardrail

Planned isn't built. Don't add code, options, columns or abstractions for a planned item: [default to less](default-to-less.md). Only avoid closing it off, and put every conflict, overlap or fold-in to the owner as a question. An item nobody will do isn't a constraint, so it counts only if the team still means to do it.

## Done well

The design names the planned items it touches. None is blocked without a decision, and each overlap was settled by the person who owns it.
