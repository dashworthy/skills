# Separate the shape from the domain

> Build generic parts that know nothing about the business, name them by their shape, and keep the business in the code that uses them.

## Why

A "reason dialog" is a dialog with a field. A "version timeline" is a timeline with versions in it. When the generic shape and the domain are tangled together, every new use copies the shape, and fixes to its hard parts (focus, keyboard, positioning) land in one copy only. When they're apart, the shape is built and fixed once, and the domain code stays short and readable. The same split applies beyond the UI: a retry helper shouldn't know about invoices, and an invoice service shouldn't hand-roll retries.

## Ask

- What's left if I strip the domain away? A dialog, a timeline, a card, a queue, a retry? If nothing generic is left, it's domain code, so build it as a one-off.
- Does a generic part for this shape already exist in the project or its base library? Build on it.
- Does this generic part have domain types, data fetching or domain wording inside it? Pass them in from the caller instead.
- Is it named by its shape (Timeline) or by its job (VersionTimeline)?
- Is the domain logic in the code that composes the part, where a reader expects it?

## Where to look

- Components with a domain word in front of a generic name.
- Markup copied from one feature to another.
- Feature code that imports a library's low-level parts directly.
- Shared helpers that import domain models.
- Generic utilities that grew business rules.

## Guardrail

Don't extract a generic part for a single use with nothing hard inside it. Build the one-off with parts named by role, with data passed in, so lifting it out later is cheap. See [one owner per behavior](one-owner-per-behavior.md) for when a second use justifies extracting it.

## Done well

The generic parts know nothing about the domain. Each domain component composes them, and anyone searching for the shape finds one implementation.
