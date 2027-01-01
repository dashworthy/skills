# Complexity is a liability

> Every concept, option, state, dependency and behavior is an obligation that never stops costing.

## Why

Complexity is paid for over and over: understanding it, testing it, explaining it, securing it, running it, upgrading it and changing it. Count those costs over the system's life, not just when it's built.

## Ask

- What does a developer have to know to change this safely?
- What extra behavior has to be tested and documented?
- What can fail on its own?
- What has to be monitored, upgraded, migrated or supported?
- Is the value it creates bigger than the obligation it adds?

## Where to look

Concepts a new developer has to learn before their first change; code paths that need their own tests; components with their own failure modes and alerts; anything with an upgrade cycle.

## Guardrail

Some complexity is the price of real value or of managing a real risk. The aim is complexity that has justified itself, not zero complexity.

## Done well

Each piece of remaining complexity can name the value it pays for.
