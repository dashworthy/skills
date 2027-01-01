# Fewer concepts

> Minimize the number of distinct ideas developers and customers must hold in their heads.

## Why

A system can have tidy code and still be hard to understand because it has too many concepts. A smaller model, explained once, beats a larger set of individually neat abstractions.

## Ask

- Can two domain concepts become one?
- Does this class, service, setting or term stand for a genuinely distinct idea?
- Are people learning concepts that rarely change a decision?
- Can one mental model explain more of the product?

## Where to look

Entities that are always created together; near-synonyms in the UI and the code (account, workspace, organization); services that wrap one other service; settings with names only their author understands.

## Guardrail

Don't merge concepts whose invariants, owners, security or lifecycles really differ.

## Done well

The glossary got shorter, and a newcomer can explain the model back in a few sentences.
