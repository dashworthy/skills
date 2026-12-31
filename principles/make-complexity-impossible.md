# Make complexity impossible

> Change the rules or the model so whole categories of bad or unnecessary behavior can't happen.

## Why

Handling every possible situation usually costs more than designing a system where many situations can't arise. A constraint in the schema, a narrower API or a stricter product rule removes a category of bugs, not one bug.

## Ask

- Can a product rule prevent this edge case?
- Can the schema enforce the invariant (not null, unique, foreign key, check)?
- Can a narrower API contract rule out invalid combinations?
- Can the workflow avoid the manual exception?
- Can a simpler lifecycle remove whole classes of transitions?
- Can a hook, a lint, a type or a check script enforce the convention instead of an instruction someone has to remember?

## Where to look

Validation repeated in several layers; code that handles states the database allows but the business never wants; cleanup jobs for data that shouldn't exist; defensive checks for impossible-in-practice inputs; conventions written only in docs or prompts that a hook, lint or type could enforce.

## Guardrail

Don't make a legitimate customer need impossible. Make sure prevention is stronger and safer than the handling it replaces.

## Done well

A class of bug or edge case can no longer occur, and the code that handled it is gone.
