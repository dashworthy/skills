# Layer from primitive to page

> Code sits in layers (primitives, components, blocks, pages), and each layer imports only from the layers below it. The domain enters at blocks, never lower.

## Why

In shadcn/ui: The registry types name the layers: `registry:ui` "for UI components and single-file primitives", `registry:block` "for complex components with multiple files", and `registry:page` for routes.

Components know nothing about the app. Blocks, such as a login form or a dashboard sidebar, are put together from components, and are copied in and owned like the rest. When a component imports a block, or a primitive imports app data, a change at the top ripples down and the generic part can't be reused. Clear layers tell you where a new thing goes and what it may depend on. [Separate the shape from the domain](separate-shape-from-domain.md) says what goes in a root. This says which way the imports point.

## Ask

- Which layer is this: primitive, component, block or page?
- Does it import from its own layer or higher, such as a component importing a block, or a ui file importing a store, API client or domain type?
- Is feature code importing the headless library directly, skipping the component layer?
- Is a block hiding in the components folder, with domain words in a ui file?

## Where to look

- The import graph of the ui folder.
- Domain types in ui props.
- Features importing `@radix-ui/*`, `reka-ui` or `bits-ui` directly.
- Circular imports between components.

## Guardrail

Four layers is a ceiling, not a target. A small app may have only components and pages. Don't make a layer folder for one file. A block with one consumer can live beside its page.

## Done well

Every import points down, and you can tell which layer a file is in from where it lives.
