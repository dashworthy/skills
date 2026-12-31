# Optimize lifetime cost

> Weigh what something costs to build, change, run, support and eventually remove.

## Why

A design that's cheap to build can cost years of upkeep. Compare options over a realistic life: implementation and migration, ongoing engineering and support, testing and releases, infrastructure and operations, security and compliance, upgrades and compatibility, customer friction and failure risk.

## Ask

- What will this cost to keep, every month, for years?
- What will it cost to change when the requirement changes?
- What will it cost to remove when it's no longer needed?
- Which option is cheapest over its whole life, not this sprint?

## Where to look

Integrations and their credentials, retries and vendor upgrades; infrastructure with its own on-call; data kept forever with no retention rule; anything with a yearly upgrade cycle.

## Guardrail

Use ranges and stated assumptions where exact costs can't be known. Avoid false precision.

## Done well

The chosen option is cheaper over its life, and the comparison shows its assumptions.
