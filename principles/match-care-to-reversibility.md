# Match care to reversibility

> Move fast through two-way doors. Stop for approval at one-way doors, and judge risk by the worst outcome, not the average.

## Why

Most changes can be undone cheaply, and treating them with ceremony slows everything. A few can't be undone: dropped data, a published contract, money moved, a message sent, a change widened into other people's code. Those deserve a different kind of care. Size is a poor guide either way. A one-line change can drop a column, and two thousand changed lines can be a lockfile.

## Ask

- If this is wrong, how do we undo it, and what is lost even after undoing it? A `down()` migration that re-adds a dropped column doesn't bring the data back.
- Is it outward-facing (published, posted, sent, charged) or does it touch someone else's work?
- What does it cost to run: money, time, or other people's attention?
- What's the single worst consequence? Risk takes the maximum of the factors, not their sum, and a dangerous combination raises the floor.
- Can it be split, so the irreversible step comes last, after everything reversible has been proven?

## Where to look

- Migrations that drop or rewrite data.
- Public APIs, stored formats and webhooks.
- Payments, emails and SMS.
- Commits, pushes, comments and labels.
- Fan-outs that spend tokens or money.
- A local fix that widens into a shared component.
- Deletions with no backup.

## Guardrail

Don't stop at every two-way door: an approval nobody needed trains people to approve without reading. When you do stop, say exactly what will happen and to what, so the approval means something.

## Done well

Reversible work moves without ceremony. Every irreversible step was named, approved by its owner and done last, with a backup or a way back where one is possible.
