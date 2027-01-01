# Declare what a component needs

> Each component states the packages, other components, tokens and files it depends on, so it can be added, moved or removed as one unit.

## Why

In shadcn/ui: Distribution: "A flat-file schema and command-line tool make it easy to distribute components." A registry item lists `dependencies`, `registryDependencies`, `files` with their targets, and `cssVars`.

A component whose needs are explicit can be lifted into another app, deleted cleanly, or upgraded knowing what it touches. One with hidden needs (a global CSS rule, a token defined in another feature, a provider somewhere up the tree) breaks when it moves and leaves debris when it's removed.

## Ask

- Could I copy this component's files into a fresh app on the same stack and have it work? What would be missing?
- Does it rely on a global style, a provider or a token that its files don't name?
- Is each new package justified and listed?
- If the project has a registry or a `components.json`, is the entry updated?
- When it's deleted, what else should go with it?

## Where to look

- Components that only work under a particular provider.
- Global CSS aimed at one component.
- Tokens used but not defined in the theme.
- A registry index out of date with the files.

## Guardrail

Don't build a registry for one app. In a single app, the declaration can be the imports plus the tokens in the theme file. The test is that nothing is hidden. Providers the whole app needs, such as the theme or the router, can be assumed if they're documented.

## Done well

Each component's needs are visible from its files or its registry entry, and removing it leaves nothing behind.
