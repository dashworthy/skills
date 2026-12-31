# Deletion first

> Before you improve something, ask whether it can go.

## Why

Optimizing keeps the problem and makes it cheaper to carry. Deleting removes the problem and everything that exists only because of it: its queries, tests, docs, settings and support questions. An awkward thing is not a reason to refactor it. First find out whether anyone still needs it.

## Ask

- If this disappeared tomorrow, who would notice, and what would break?
- Is it needed by a customer, or only by another piece of the implementation?
- What exists only because this exists?
- Can we remove the capability instead of improving how it's built?

## Where to look

Features nobody uses; columns that are always null or always one value; tables written but never read; code behind a flag that has been on for months; integrations kept "just in case"; old API versions; tests for behavior that's gone.

## Guardrail

Deleting isn't automatically good. Keep what protects real customer value, a legal or contractual obligation, safety, security or data integrity. Low usage alone doesn't prove low value (see preserve-customer-value).

## Done well

Something was removed, not rewritten, and the list of things that went with it is longer than the thing itself.
