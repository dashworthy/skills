# Break compatibility deliberately

> Backwards compatibility is a promise with a running cost; make it on purpose.

## Why

Compatibility layers, old formats, deprecated APIs and version-specific behavior pile up. Sometimes a planned clean break costs less, and is clearer, than supporting the old way forever.

## Ask

- Who still uses the old contract?
- What does migrating them cost against supporting it indefinitely?
- Can we set a sunset date, or give them a conversion tool?
- Is the compatibility protecting revenue, trust or a contract?

## Where to look

Old API versions and their tests; import formats from past systems; migrations that keep both shapes alive; flags kept for one legacy customer; code that branches on a version number.

## Guardrail

Never break customer data, security or contractual commitments casually. Make the impact, the notice, the migration and the rollback explicit.

## Done well

Each compatibility promise has an owner, a reason and, where possible, an end date.
