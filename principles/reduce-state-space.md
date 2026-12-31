# Reduce the state space

> Make unnecessary states and combinations impossible instead of writing code to handle them.

## Why

Every independent dimension of state multiplies the configurations a system can be in, and each one needs transitions, validation and tests. Removing a dimension removes a multiplier, so the savings grow faster than the change.

## Ask

- Can two states become one, or a state disappear?
- Can a transition become unnecessary?
- Can a business rule stop a state from occurring?
- Can optional modes become one standard behavior?
- Are we supporting combinations nobody needs?

## Where to look

Status enums, especially values no code ever sets; booleans that together form a mode; nullable timestamps that mark a stage; feature flags; workflow lifecycles; permissions; execution modes; API variants; branches in conditionals.

## Guardrail

Keep the distinctions the business really makes, and what audit and recovery need. Fewer states aren't better if they erase information someone relies on.

## Done well

Fewer possible configurations, fewer transitions, fewer edge cases, and less code to handle them.
