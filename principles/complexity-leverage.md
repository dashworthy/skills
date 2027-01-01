# Complexity leverage

> Prefer the change that removes the most downstream obligations for the least cost.

## Why

Removing one concept can also remove queries, validation, serialization, factories, fixtures, tests, API variations, docs, monitoring and runbooks. Judge a simplification by everything it takes with it, not by the lines it changes.

## Ask

- What exists only because this exists?
- Which queries, tests, states and integrations become unnecessary?
- Does it simplify several layers, or one local implementation?
- What does the migration cost against what it saves over the system's life?

## Where to look

A dimension every query filters on (tenant, currency, soft-delete); a relationship that forces joins everywhere; a state that every screen checks; a dependency that pins others.

## Guardrail

Leverage is the downstream complexity removed divided by the cost of removing it. Use it to compare options, never as a precise score.

## Done well

The chosen simplifications are the ones whose cascade is longest for their cost, and the cascade is written down.
