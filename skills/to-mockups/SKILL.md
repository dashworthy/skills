---
name: to-mockups
description: Draw the screens a user story or change needs, as text wireframes built from the project's real components and pages. Each screen says whether it's NEW or MODIFIED and the layout it reuses, labels every region with the real component it uses (or NEW or MODIFIED), shows realistic values, and lists its states (always the empty state and one wrong value with its exact message) and its interactions. Writes a Screens section into the story being worked, or mockups.md in the feature's plan folder. Use when working a story that changes a screen, or when asked to mock up, sketch or wireframe a screen or page for a feature, including during an interview when a look-and-feel question needs something to react to.
argument-hint: "[a story file, or the feature or screen]"
---

# To mockups

Say this first: `Using the to-mockups skill for <story or change>, written to <story file or mockups.md path>.`

## What this guarantees

- Every screen is built from what exists. It reuses the nearest existing page's layout, and every region names the real component it uses, or says NEW or MODIFIED.
- Every value shown is realistic, taken from the story, the spec's example or the data's traced record. There's no lorem ipsum.
- Every screen shows its empty state and one wrong value, with its exact message.
- Every interaction ties to an agreed rule or flow. A screen that rests on something not yet agreed is marked provisional, with an open question.
- Nothing is added to a screen that an agreed rule doesn't need.

## 1. Find what's agreed, and what exists

- **What the screens must do:** the story's rules and acceptance criteria, or, without a story, the spec, the Discovery's flows or the conversation.
- **What exists:** the project's components (a component catalog, if one exists, and the folders other screens import from) and the existing pages nearest each screen. Read them before drawing, so each region can name a real component.

## 2. Design the smallest change

- **Reuse the layout** of the nearest existing page. Propose a new layout only where none fits, and say why.
- **Reuse components.** For any region that would be NEW, run `root-component-check` first: it may be an existing root, or a change to one.
- **Default to less.** Draw no screen, region or control that an agreed rule doesn't need ([default to less](../../principles/default-to-less.md)).

## 3. Draw each screen

**On a story:** add a `## Screens` section to the story's file, after Acceptance criteria and after Data if there is one. **Without a story:** write `.dashworthy/plan/<folder>/mockups.md` in the feature's plan folder (the newest for this feature, or a new one dated today). For each screen:

1. **Heading:** `‹Screen name› (NEW or MODIFIED)`.
2. **A line** with its route, the layout it reuses (or why none fits), and the rules or flows it serves.
3. **The screen:** an ASCII wireframe in a `text` code block, laid out as the real page is, at its real proportions. Label each box with the component name in code, or NEW or MODIFIED. Fill it with realistic content. Number the regions the user acts on, or that this change affects: (1), (2) and so on.
4. **Regions:** a table of each numbered region, its component, its status (NEW, MODIFIED or existing; a component reused from another page is existing), and what it shows or does.
5. **States:** one small wireframe per state the change adds. Always include the empty state, and one wrong value with its exact message.
6. **Interactions:** each control, what it does, and the rule or flow step it serves.
7. **Open questions:** only when the screen rests on something not agreed. The screen is then marked provisional.

Copy the styling of an earlier mockup in the project when one exists. If the user also wants a clickable mockup, publish it as an Artifact and link it at the top; the markdown stays the record.

If `.dashworthy/.gitignore` is missing, create it with the content below. Never overwrite it.

```
# Run output from dashworthy skills. Plans and shakedown feature files are kept.
document/
shakedown/*/
!shakedown/features/
```

## 4. Reply

In a few lines: where it's written, each screen with NEW or MODIFIED, the new components (if any), and the open questions.

## What this does not do

- Write the components or pages. That's the story's implementation.
- Decide behavior the rules don't state. That becomes an open question.
- Design a new component's parts and API. That's `proposing-components`.

## Red flags

| Thought | Reality |
|---|---|
| "Placeholder text is fine in a mockup." | Use realistic values from the story or the spec's example. |
| "A new page is cleaner than fitting into the old one." | Reuse the nearest layout first, and say why when none fits. |
| "This region is NEW." | Run root-component-check first. It may be an existing root. |
| "The empty state can wait." | Draw it, and one wrong value with its exact message. |
| "A filter that remembers itself would be nice." | Draw only what an agreed rule needs. |

## Principles

These come from the shared library in [`principles/`](../../principles/README.md). Open one when a decision turns on it.

- [Default to less](../../principles/default-to-less.md): no screen, region or control an agreed rule doesn't need.
- [Existing capability wins](../../principles/existing-capability-wins.md): the nearest layout and the real components first.
- [Follow the house conventions](../../principles/follow-house-conventions.md): the project's components, and earlier mockups' styling.
- [Make it concrete](../../principles/make-it-concrete.md): realistic values, the empty state and one wrong value.
- [Facts are yours, decisions are theirs](../../principles/facts-are-yours-decisions-are-theirs.md): read the components; leave behaviour nobody agreed as an open question.
