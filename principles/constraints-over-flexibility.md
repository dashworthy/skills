# Constraints over flexibility

> A deliberate limit can remove more complexity than any flexible design can manage.

## Why

Every option a system supports multiplies with every other option: more combinations to build, document, test and support. Flexibility earns its place only when customers use it enough to pay for its whole life.

## Ask

- Can one supported way replace several modes?
- Can we limit the formats, states, roles, currencies, locales or execution modes we support?
- Which flexibility is actually used?
- What would customers lose if we narrowed the contract?

## Where to look

Multi-tenant, multi-currency, multi-locale or multi-timezone support with one value in practice; pluggable drivers with one driver; several import formats; per-user layouts; "any field can be custom".

## Guardrail

Constrain on purpose and in the open: write the limit down. Don't remove flexibility that is central to what the product sells, or that real differences between customers need.

## Done well

The system supports fewer combinations, the limits are written down, and nobody had to work around them.
