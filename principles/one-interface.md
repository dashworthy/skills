# One interface for every part

> Every part takes the native attributes of the element it renders and passes them through, lets the caller add classes, and marks itself and its state in the markup, using the same names for the same ideas everywhere.

## Why

In shadcn/ui: Each part is typed `React.ComponentProps<"div">`, spreads `{...props}`, merges `className` with `cn()`, sets `data-slot="card-header"`, and echoes `data-variant` and `data-size`. `asChild` renders it as another element.

Learn one component and you know them all. `aria-*` attributes, `id`, event handlers, refs and `data-testid` just work, with no wrapper needed to add them. Parents style children by slot (`has-data-[slot=card-action]`), and state is styled from `data-state`, not from JS. People and agents can predict an API they have never read, which is most of what shadcn means by "AI-Ready".

## Ask

- Can a caller pass any attribute the element accepts, and have it land on that element?
- Can a caller add classes, and do theirs win over the defaults when they conflict?
- Does every part carry a stable name (`data-slot`, or the framework's equivalent) and its state (`data-state`, `data-disabled`, `aria-invalid`) in the markup?
- Does it change element by delegating to its child (`asChild`), rather than through an `as` prop or a second `LinkButton`?
- Are the same ideas named the same way everywhere: `variant`, `size`, `disabled`, `open` and `onOpenChange`, `orientation`?

## Where to look

- Props destructured and never spread.
- `className` ignored, or joined without a merge helper.
- Renamed native attributes: `isDisabled`, `clickHandler`, a `label` prop for `aria-label`.
- Separate link and button components.
- Tests that select generated class names.

## Guardrail

Pass through only the attributes of the element the part renders. Don't spread props onto the wrong element, or forward everything to a child that doesn't expect it. Use the framework's own mechanism: attribute fallthrough in Vue, rest props in Svelte. Don't copy React's.

## Done well

A newcomer can use any component after reading one, and no caller ever needs a wrapper just to add an attribute or a class.
