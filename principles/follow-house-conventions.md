# Follow the house conventions

> Match the project's patterns, names, templates and style over your own preference.

## Why

A codebase that does one thing three ways makes every reader learn three ways. New code in the house style is cheap to review and easy to find, and it's predictable for the next person or agent who searches for it. Changing a convention because you like another one better costs every file that follows the old one, and buys nothing the project needed.

## Ask

- How do the files around this one do it: naming, structure, error handling, tests, comments?
- Does the project already have a template, a component, a layout, a helper or an earlier plan to copy from?
- What do the project's own instructions say (CLAUDE.md, AGENTS.md, contributing docs, lint rules)?
- Am I about to introduce a second way of doing something the project already does one way?
- If a convention really is harmful, is changing it its own decision, made with the owner?

## Where to look

- New files beside old ones.
- Templates the repo ships in `.github/`.
- Component libraries and their config.
- Earlier plans and reports.
- Lint and format settings.
- Naming in the database and the API.

## Guardrail

A convention isn't a requirement to repeat a mistake. When following it would reproduce a bug, a security hole or a JSON column where a table belongs, say so and do the right thing. Don't copy it silently. Don't change it silently either: changing a convention is its own decision.

## Done well

The change reads as if the project's own team wrote it. Any departure from a convention is named, with its reason.
