# Declare variants as a finite set

> A component's looks are a declared table, kept beside the component: each axis with its values and one default. They aren't loose booleans or one-off classes.

## Why

In shadcn/ui: Button declares `variant` (default, destructive, outline, secondary, ghost, link) and `size` in `cva`, with `defaultVariants`. Beautiful Defaults: "great design out-of-the-box."

A table is the whole visual surface. Every look is known, reachable and reviewable, and the default is what you get with no props. Booleans (`primary`, `danger`, `small`, `outlined`) multiply into combinations nobody designed, such as danger, outlined and ghost at once. One-off classes passed in by features drift the look one screen at a time. This is [reduce the state space](reduce-state-space.md) applied to looks.

## Ask

- Are the looks declared in one place, as axes with values and a default?
- Is a boolean styling prop really a value on an existing axis (`isDanger` becomes `variant="destructive"`)?
- Can two props combine into a look nobody designed?
- Is a feature passing classes to recreate a look? Twice makes it a variant.
- With no props, does it look finished and stay accessible?

## Where to look

- Boolean props named after a look.
- Ternaries on props inside class strings.
- The same class override in several features.
- Variants added by wrapping, in feature code.

## Guardrail

Don't add a variant for one screen. One use can pass a class. Layout around a component belongs to the caller, not to a variant. Keep the axes few: a third axis is a smell. Name values by role (`destructive`), not colour (`red`), so themes can change them. See [defaults over configuration](defaults-over-configuration.md).

## Done well

Every look the component has is in its table, the default needs no props, and no feature recreates a variant with classes.
