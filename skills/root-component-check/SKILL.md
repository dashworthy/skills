---
name: root-component-check
description: A quick process to run while writing or changing UI code, in any framework and on any base library, to decide on the spot whether a component should be a root (a generic part any app could use), should be built on a root that already exists, or should stay a one-off. Use it whenever you are about to create a new component, add a variant or prop to an existing one, copy markup from another component, import a library's low-level parts straight into feature code, or review a change that does any of these, even if no one mentions roots, primitives or design systems.
---

# Root component check

Run this at the moment of change, before you write the component or the workaround. It should take a few minutes, not a review. Work through the steps in order, and stop at the first one that settles it.

## Step 1: Name the shape

Describe what you're about to build as "a *shape* for *this job*": "a dialog that asks for a reason", "a list of versions on a timeline", "a card for a run". The shape is the part left when you strip the domain: dialog, timeline, card.

If nothing generic is left once the domain is gone (the whole thing is the domain's own drawing or logic), it's a one-off. Build it, and stop here.

**Done when** you can name the shape in a word or two.

## Step 2: Look for that root

Look in two places:
- **The project's own roots.** Find where they live: a config file that names the folder, folders named like primitives, or the folders most components import from. Search them for the shape by name and by role.
- **The base library**, if the project has one. Check its component list in its docs or the installed package.

Then:
- **The root exists and fits**: build on it. You're done; nothing new is needed.
- **The root exists but lacks something** (a variant, an export, behaviour in a context it wasn't built for): change the root, not the use case. Don't redraw it locally or import the package underneath it. That forks the root, and later fixes to it miss your copy. If changing the root is out of scope, say so and ask.
- **The library ships it but the project hasn't adopted it**: adopt the library's version as the root, then build on it.
- **Nothing fits**: go to Step 3.

**Done when** you know whether a root exists, and whether it fits as it is.

## Step 3: Decide whether to make one

Make a new root when any of these is true:
- **Two or more places** need the shape now. Search the codebase for the same markup or structure; repeats are often already there.
- **The behaviour is hard to get right**: focus, keyboard, positioning, announcements, motion. That's worth building once, even for one consumer.
- **A second consumer is clearly coming**: it's in the current plan or ticket, not a guess.

Keep it a one-off when it's mainly a layout of domain data, has one consumer, and nothing hard inside it. Build it with a generic structure (parts named by role, domain data passed in rather than reached for), so lifting it out later is cheap.

When it's a close call, ask the user before making a root. It widens the change.

**Done when** you've chosen: new root, or one-off.

## Step 4: Split it

If you're making a root, or changing one by more than a variant or an export, run [proposing-components](../proposing-components/SKILL.md), which takes the call you've made here as its Step 2. It designs the parts, interface, variants and tokens, and gets them approved before the code is written. Whether you hand over or not, the split is the same:

- **Name it by its shape**, not its job: Timeline, not VersionTimeline.
- **Put it where the project's roots live**, written to the project's conventions.
- **Keep the domain out**: no domain types, data fetching or domain wording. Visible text comes in from the caller.
- **Build the use case on it**: the domain logic and wording stay in the use-case component, which composes the root.

**Done when** the root knows nothing of the domain, and the use case is built on it.

## Step 5: Say what you decided

Tell the user the call in a line or two, with the reason. For example: "Built on the existing Dialog." "Added a warning variant to Alert rather than restyling it here." "Made a Timeline root: three views draw the same rail." "Kept this local: one consumer, domain layout only." Don't create roots silently.

**Done when** the decision and its reason are in your reply.

## Principles

These come from the shared library in [`principles/`](../../principles/README.md). Open one when a decision turns on it.

- [Separate the shape from the domain](../../principles/separate-shape-from-domain.md): name the shape, keep the domain in the use case.
- [Existing capability wins](../../principles/existing-capability-wins.md): look in the project's roots and the base library before making one.
- [One owner per behavior](../../principles/one-owner-per-behavior.md): change the root rather than forking it. Make a new one when two places need it or it's hard to get right.
- [Borrow the hard behavior](../../principles/borrow-hard-behavior.md): behaviour that's hard to get right is a reason to make a root, built on a headless primitive.
- [Layer from primitive to page](../../principles/layer-primitive-to-page.md): a root holds no domain, and imports nothing from the code that uses it.
- [Match care to reversibility](../../principles/match-care-to-reversibility.md): a new root widens the change, so ask when it's a close call.
- [Follow the house conventions](../../principles/follow-house-conventions.md): roots go where the project keeps them, in its conventions.
