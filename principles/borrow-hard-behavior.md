# Borrow the hard behavior

> Take focus, keyboard handling, ARIA, positioning and dismissal from a tested headless primitive. Your component adds structure and looks, not a behavior engine of its own.

## Why

In shadcn/ui, Dialog is ten thin wrappers over Radix's Dialog, each adding only `data-slot` and classes. "If a component does not exist, we bring it in, make it composable, and adjust its style."

The hard parts of an interactive component are the ones a demo doesn't test: focus trapping and return, Escape, scroll lock, roving tabindex, positioning that avoids collisions, and screen-reader announcements. A headless library exists to get those right, and it is tested across browsers and assistive technology. A hand-written version passes the demo and fails the keyboard user.

## Ask

- Does this component trap or move focus, handle arrow keys, float over the page or announce changes? Which primitive provides that?
- Is there a hand-written keydown handler, `focus()` call, click-outside listener or z-index juggling here?
- Does the wrapper pass the primitive's props and state through, or hide them, so callers can't control `open`, for example?
- Is it the primitive the project already uses?

## Where to look

- `onKeyDown` handlers for arrow keys, Home, End and Escape.
- `document.addEventListener("click", …)` for click-outside.
- Hand-written `role` attributes on custom widgets.
- Custom portals and tooltip or popover positioning maths.

## Guardrail

A static component (a card, a badge, a layout) needs no primitive. Don't pull in a package for a div. When no primitive covers a pattern, build it once as a root, with its keyboard map written down and tested, so that features don't each build their own. See [existing capability wins](existing-capability-wins.md).

## Done well

Every interactive component names the primitive it builds on, and the only behavior code in the project is what no primitive provides.
