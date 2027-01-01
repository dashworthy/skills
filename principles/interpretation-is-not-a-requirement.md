# Interpretation is not a requirement

> What the user asked for and what you assumed they meant are two different things. Only the first is in scope.

## Why

A loosely worded request gets read, the reading fills in gaps, and the gaps turn into acceptance criteria. Then the build serves requirements nobody had: extra workflows, settings, edge cases and flexibility, each of which seemed reasonable. Agents fall into this easily, because every addition looks helpful on its own. [Question requirements](question-requirements.md) challenges what someone stated. This principle stops you from adding requirements of your own.

## Ask

- Sort every item into one of four kinds:
  - **Explicit:** the user asked for it.
  - **Necessary:** the explicit request can't work without it.
  - **Inferred:** assumed to be wanted, but nobody has said so.
  - **Invented:** added because it seemed useful.
- Inferred and invented items are out of scope until someone confirms them. Is this item one of them?
- If the request can be read several ways, which reading needs the least software and still delivers the outcome?
- Does my reading need much more architecture than the request seems to warrant? If so, question the reading before designing the architecture.
- Is this an adjacent problem that I decided to solve, rather than the one presented?

## Where to look

- Plans and specs that an agent or a hurried author expanded from a one-line request.
- Acceptance criteria no one can trace to the user's words.
- "While we're here" tasks.
- Admin screens, reporting, notifications, bulk actions, import and export, and settings that nobody asked for.
- Support for more tenants, users, platforms or workflows than anyone has.
- Anything justified as "they'll probably want".

## Guardrail

- Take the smallest reading only when it still delivers what the user wanted.
- If an ambiguity would change what gets built, ask the one question that matters most instead of quietly picking the bigger reading.
- Otherwise take the smallest reasonable assumption, write it down, and keep it apart from the requirements.
- An item that is repeated through a long plan doesn't become explicit by repetition.
- Out of scope means out of the build too: no columns, branches, hooks or settings "for later".

## Done well

Every item in the plan is explicit or necessary, or is confirmed by the user. Assumptions are listed separately from requirements, and nothing was built to satisfy a guess.
