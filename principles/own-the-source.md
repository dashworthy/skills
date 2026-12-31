# Own the source

> The code for every component the app ships lives in the project, where you can read it and change it. Change it at the source; don't override it from outside.

## Why

In shadcn/ui: Open Code: "The top layer of your component code is open for modification." The docs start from the problem of having to "wrap library components, writing workarounds to override styles."

When a component is a package you can't edit, every change becomes an override in feature code: a selector reaching into its internals, a wrapper that undoes a default, a prop added to switch something off. Those overrides are scattered, nobody owns them, and they break on upgrade. When the source is in the repo, a change is one edit in one place, review sees it, and people and agents can read what the component actually does instead of guessing from the docs.

## Ask

- If this component had to look or behave differently, where would the change go? If the answer is "in the feature that uses it", the source isn't owned.
- Is feature code styling a component's internals, with deep selectors, `!important` or the library's own class names?
- For a styled package we keep: is there one project wrapper that holds our changes, or does each feature restyle it?
- Has our copy drifted from upstream, and do we know what we changed and why?

## Where to look

- Global CSS that targets a library's class names.
- `:deep()`, `::v-deep` and `!important` in feature styles.
- Wrappers named `FixedX`, `MyX` or `CustomX`.
- Patched packages (`patch-package`).
- Copied-in components with no record of local changes.

## Guardrail

Owned code is a running cost: you take on its bugs and its upgrades. Don't copy a package in just to own it. Copy what you will change. With a styled library you keep, the owned layer is one thin wrapper per component, not a fork. Note what you changed from upstream, so updates can be merged on purpose (see [break compatibility deliberately](break-compatibility-deliberately.md)).

## Done well

Every change to how a component looks or behaves is a diff to that component's own file. Feature code holds no overrides of component internals.
