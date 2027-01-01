# Component review checklist

There's one section per principle. Each lists what to look for, with the usual evidence, and the usual fix. Check the house baseline before you call anything a finding.

## Own the source

Look for:

- Feature code that styles a component's internals: deep selectors (`:deep()`, `::v-deep`, `[&_.x]` reaching inside), `!important`, or the base library's class names in feature CSS.
- A second copy of a component, or a wrapper that undoes its defaults (`FixedSelect`, `MyDialog`).
- Patches to installed packages, such as `patch-package`.
- A copied-in component that has drifted from upstream with no note of what changed.

Fix: move the change into the component's source or, for a styled library, into its one wrapper.

## Borrow the hard behavior

Look for:

- Hand-written `keydown` handling for arrow keys, Home, End or Escape; manual `focus()` calls; click-outside listeners; hand-rolled portals; positioning maths; `role` attributes on custom interactive widgets.
- A wrapper that hides the primitive's state or props, so callers can't control `open`, for example.
- Feature code that imports the headless package directly instead of the project's component.

Fix: build on the primitive the project uses, and pass its props through.

## Compose from parts

Look for:

- Props that take a region's content: `title`, `subtitle`, `footer`, `actions`, `icon`, `headerRight`, `renderX`.
- Booleans that show or hide regions: `showHeader`, `hideFooter`, `withIcon`.
- A component whose typical call leaves most of its props unset.
- Parts that aren't exported, or that are named off the root's pattern.

Fix: split the component into named parts the caller puts together.

## One interface for every part

Look for:

- Leftover props not spread onto the rendered element, or spread onto the wrong one.
- The caller's class dropped, or concatenated without the merge helper, so conflicts go the wrong way.
- No ref forwarding, where the framework needs it.
- Renamed native attributes: `isDisabled`, `clickHandler`, or `label` standing in for `aria-label`.
- A missing slot attribute, or state kept in JS that should show as an attribute.
- A second component for another element (`LinkButton`) instead of delegating to the child.
- The same idea named differently from the rest of the library (`isOpen` instead of `open`).

Fix: type the part from its element, spread the rest of the props, merge classes, add the slot and state attributes, and use the house names.

## Declare variants as a finite set

Look for:

- Boolean props for looks: `primary`, `danger`, `small`, `outlined`.
- Ternaries that build class strings from props.
- The same class override for a look in two or more callers.
- No default, or a default that needs props to look finished.
- Values named by colour.
- Two axes that combine into a look nobody designed.

Fix: declare one table of axes, values and a default, and move repeated overrides into a value.

## Style through semantic tokens

Look for:

- Colour literals (hex, `rgb()`, `hsl()`, `oklch()`), palette classes (`bg-blue-600`, `text-white`) and arbitrary values (`bg-[#…]`, `rounded-[7px]`).
- Dark-mode overrides inside a component.
- A surface token used without its foreground pair.
- A new token with no dark value, or one created for a single use.

Fix: use the role's token pair. For a new role, add a new pair to the theme.

## Layer from primitive to page

Look for:

- Files in the component layer that import domain types, stores, API clients or routes.
- A component that imports a block or a page.
- A block (domain words, data fetching) inside the component folder.
- Feature code that imports the headless package directly, skipping the component layer.

Fix: pass the domain in from the caller, and move the file to its layer.

## Declare what a component needs

Look for:

- A component that only works with a global style rule, a provider or a token that its files don't name.
- A new package that isn't in the manifest, or isn't justified against what's installed.
- A registry entry or `components.json` that wasn't updated.
- After a removal: tokens, hooks, styles or packages left behind.

Fix: name the need in the component's files or registry entry, or remove the leftovers.

## Also check

- [Separate the shape from the domain](../../../principles/separate-shape-from-domain.md): a domain word in front of a generic name, in the component layer.
- [One owner per behavior](../../../principles/one-owner-per-behavior.md): a second implementation of a root that already exists.
- [Existing capability wins](../../../principles/existing-capability-wins.md): a component the base library already ships, built again.
