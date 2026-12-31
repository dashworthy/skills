---
name: proposing-components
description: Propose a new UI component, or a change to a shared one, before it's built. The proposal covers whether it's needed, its layer, its anatomy (the named parts), its interface, its variant table, the tokens it uses, the behaviour it borrows from a headless primitive, what it depends on and what it replaces, and a real use from the codebase rewritten on it. The decisions go to the user before any code is written. It works in any framework and on any base library, and applies the component principles taken from shadcn/ui. Use it whenever someone asks to design, propose, plan, spec or sketch a component or its API, asks how a component should be built, wants a new variant or part added to a shared component, or is about to add something to a design system or ui folder, even if they never say "proposal". To check component code that's already written, use reviewing-components instead.
---

# Proposing components

Run this before a shared component, or a change to one, is built. It produces a proposal for the user to approve: what the component is, what it's made of, how it's called, and the real code that will use it. Work through the steps in order. Don't assume a framework or a base library. Find out what the project uses, and do each step in its terms.

## Step 1: Find the stack

Find out, from the project itself:

- **Framework**, from the dependency manifest and the component files' extensions.
- **Base library, and its kind**: *styled* (used as it ships, such as PrimeVue or MUI), *copied-in kit* (source the project owns, such as shadcn/ui, often with a `components.json`), *headless* (behaviour without looks, such as Radix, Base UI, React Aria, Reka UI or Bits UI) or *none*. A kit over a headless package is two layers. Name both.
- **Where components live, by layer**: the folders or aliases for primitives, components, blocks and pages.
- **The helpers in use**: the class-merge function (such as `cn`), the variant helper (such as `cva` or `tailwind-variants`) and the polymorphism helper (such as `Slot` with `asChild`).
- **The theme**: where tokens are defined, how they're named, and how dark mode works.
- **The project's rules**: contributing docs, agent instructions and lint rules.

**Done when** you can state each of these. If any is unclear, ask before going on.

## Step 2: Settle whether it's needed

If root-component-check has already run for this component, its call stands: take it and go to the layer below. Otherwise run [root-component-check](../root-component-check/SKILL.md) Steps 1 to 3: name the shape, look for it in the project and the base library, and decide. For a copied-in kit, check the kit's whole catalogue, not just what's installed.

- **A root exists and fits**: stop. Show the user how to use it, in a few lines.
- **It stays a one-off**: stop. Say so, and build it with parts named by role and data passed in.
- **The library ships it and the project hasn't adopted it**: the proposal is to adopt it. Carry on, and propose only what the project adds.
- **A root exists but lacks something**, or **nothing fits and a root is justified**: carry on.

Then name the layer it belongs in:

- *primitive*: behaviour, from the headless library
- *component*: generic and styled, with no domain
- *block*: a composition for one job, which may know the domain
- *page*: a route

**Done when** you've said, with the evidence, whether this is a new component, a change or an adoption, and which layer it's in.

## Step 3: Draw the anatomy

List the parts. For each one, give:

- its name: the root's name plus the region, such as `CardHeader`
- the element it renders
- its slot name in the markup
- whether it's optional
- what goes in it

Draw the nesting as a text sketch.

Every region a known use needs is a part, not a prop. A prop that takes text or markup for a region (`title`, `footer`, `actions`, `renderHeader`) is a missing part. Each optional part can be left out or repeated without breaking the others. If the root must react to which parts are present, it reads that from the markup (a slot attribute) or from context, not from props.

**Done when** every region of every known use maps to a part, and no prop carries a region's content.

## Step 4: Define the interface

For each part, write:

- **The native element whose attributes pass through.** All other props are spread onto it.
- **Class merging**: the caller's classes merge with the defaults through the project's merge helper, and the caller's classes win.
- **Refs**, done the framework's way.
- **Markup hooks**: the slot attribute, and the state the part shows as attributes (such as `data-state`, `data-variant`, `data-size`, `data-disabled` or `aria-invalid`).
- **Polymorphism**: if the part may render as another element (a button as a link), it delegates to its child (`asChild`). It doesn't take an `as` prop, and it doesn't become a second component.

Then list the props that native attributes can't express, each with its type, its default and the reason it's needed. Use the house names for the same ideas: `variant`, `size`, `disabled`, `open` with `onOpenChange`, `defaultOpen` and `orientation`. Any state a caller can control also works when the caller leaves it alone.

**Done when** every prop is either a passed-through native attribute or in the list with a type, a default and a reason.

## Step 5: Set the variants

Write the variant table. List each axis (usually `variant` and `size`, rarely a third), its values and its default. Next to each value, name the real use that needs it. Name values by role (`destructive`), not by colour (`red`). If a combination of values needs its own styling, declare it as a compound variant. Every other combination must look right without one.

Cut any value that has no real user. With no props at all, the component looks finished and is accessible.

**Done when** every look the known uses need is a value, every value has a user, and the default is stated.

## Step 6: Pick the tokens

For each part, list the tokens it uses. Colours come as surface and foreground pairs (`bg-card` with `text-card-foreground`), plus border, ring and radius tokens. Use no raw colours and no one-off sizes.

If a new role is needed, propose a token pair (such as `warning` and `warning-foreground`) with its light and dark values and the file it goes in. Use a raw value only where the project already allows one (such as a black scrim), and say so in the proposal.

**Done when** every colour, radius and shadow comes from a token or a stated exception, and dark mode needs no overrides inside the component.

## Step 7: Borrow the behaviour

If the component is interactive, name the headless primitive it builds on (the one the project already uses), and which of its parts each of ours wraps. Write down what that primitive provides: focus handling, the keyboard map, dismissal, positioning and ARIA. Pass its props and state through. Don't hide them.

Anything the primitive doesn't provide is behaviour you have to build. Write its keyboard map and the tests it needs. If the project has no primitive and needs one, propose it as a dependency in Step 8.

**Done when** every interaction has a source: the primitive, or behaviour that is written down and tested.

## Step 8: List what it needs

- New packages, each justified against what's already installed.
- Other components it uses.
- Tokens, hooks and helpers it uses.
- Its files, and where each one goes under the project's conventions. If the project has a registry or a `components.json`, the entry to add.
- **What it replaces**: every copy, near-copy or workaround it retires, by file and line, and whether those callers move in this change.

**Done when** someone could add the component, and later remove it, from this list alone.

## Step 9: Show it in use

- The smallest use: the component with no props.
- One or two real uses, rewritten on the component. Read the real files first, and keep their names, data and wording. Mark any simplification as a sketch.
- A before and after for each copy it replaces.

**Done when** at least one real use from the codebase is shown rewritten.

## Step 10: Put the decisions to the user

Ask only what the code and the conventions don't settle. Put the questions in one round, numbered, each with a recommended answer. The usual ones:

- a close call between a root and a one-off
- whether callers move in this change
- variant names
- a new token
- a new dependency
- an API that departs from the house style

**Done when** every question has an answer.

## Step 11: Write the proposal

Write the proposal from [the template](references/proposal-template.md) to `.dashworthy/components/<date>-<name>.md`, unless the project keeps proposals elsewhere. With the artifacts tools, also publish it as a page for review. Fill in the **Principles check** with one line for each component principle: how the proposal meets it, or why it doesn't apply.

Don't write the component until the user approves the proposal. Once it's built, run reviewing-components on the change.

**Done when** the proposal is saved, the user has it (with the link, if published), and the reply sums up the decision in two lines.

## What this does not do

- Build the component. That comes after approval.
- Review code that's already written. That's reviewing-components.
- Judge how a screen looks and behaves in the running app. That's ux-review.
- Draw whole screens. That's to-mockups.

## Red flags

| Thought | Reality |
|---|---|
| "I'll add a `title` prop." | A region is a part. |
| "`isDanger` is quicker." | It's a value on the `variant` axis. |
| "Just this one hex code." | Use a token pair, or say why it's an exception. |
| "I'll write the keyboard handling." | Which primitive already does it? |
| "Let's cover every variant we might need." | Every value needs a real user today. |
| "I'll design it from scratch." | Check the kit's whole catalogue first. |
| "The example can be made up." | Rewrite a real use from the codebase. |

## Principles

These come from the shared library in [`principles/`](../../principles/README.md). Open one when a decision turns on it.

From the components group:

- [Own the source](../../principles/own-the-source.md): Step 8 puts every file in the project, and a change to a root changes its source.
- [Borrow the hard behavior](../../principles/borrow-hard-behavior.md): Step 7.
- [Compose from parts](../../principles/compose-from-parts.md): Step 3.
- [One interface for every part](../../principles/one-interface.md): Step 4.
- [Declare variants as a finite set](../../principles/declare-variants.md): Step 5.
- [Style through semantic tokens](../../principles/semantic-tokens.md): Step 6.
- [Layer from primitive to page](../../principles/layer-primitive-to-page.md): the layer in Step 2.
- [Declare what a component needs](../../principles/declare-dependencies.md): Step 8.

From the rest of the library:

- [Existing capability wins](../../principles/existing-capability-wins.md) and [separate the shape from the domain](../../principles/separate-shape-from-domain.md): Step 2, through root-component-check.
- [Default to less](../../principles/default-to-less.md) and [defaults over configuration](../../principles/defaults-over-configuration.md): cut variant values and props with no user.
- [Reduce the state space](../../principles/reduce-state-space.md): one axis, not several booleans.
- [Make it concrete](../../principles/make-it-concrete.md): Step 9 rewrites a real use.
- [Facts are yours, decisions are theirs](../../principles/facts-are-yours-decisions-are-theirs.md): Step 10 asks only what the code doesn't settle.
- [Follow the house conventions](../../principles/follow-house-conventions.md): house names, helpers and folders throughout.
