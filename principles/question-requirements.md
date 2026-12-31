# Question requirements

> A requirement is a hypothesis about value, not an instruction.

## Why

Requirements often carry a proposed solution, an old constraint or an assumption nobody checked. Find the outcome a requirement serves before designing around its wording. The cheapest code is the code a changed rule makes unnecessary.

## Ask

- What customer or business outcome does this serve?
- Who needs it, how often, and what evidence says so?
- What happens if it's removed, narrowed, delayed or replaced?
- Is it a real need, or a preference left over from an earlier design?
- Could a policy or workflow change remove the technical requirement?
- Is it kept only because someone already spent time planning or building it? Sunk cost is not a requirement.
- Is it in the plan only because the plan is detailed? A thorough spec doesn't prove each detail is needed.

## Where to look

Tickets and specs that describe a solution ("add a settings page for X"); rules nobody can trace to a person or a contract; "we've always supported…"; edge cases written into requirements before anyone hit them.

## Guardrail

Separate real obligations from assumptions. Never quietly drop a contractual, regulatory, accessibility, security or critical customer requirement: name it and ask. For requirements the builder added on their own, see [interpretation is not a requirement](interpretation-is-not-a-requirement.md).

## Done well

Each requirement that survives has an owner and a reason, and at least one was narrowed or dropped because its reason didn't hold.
