# Style through semantic tokens

> Components use tokens named for their role (background, foreground, primary, primary-foreground, muted, border, ring, radius), never raw colours or sizes, so a theme or dark mode is a change in one place.

## Why

In shadcn/ui: "We use semantic background and foreground pairs": `bg-primary text-primary-foreground`. Dark mode overrides the same tokens under `.dark`. The whole radius scale comes from one `--radius`.

When a component hard-codes `#2563eb` or `rounded-[7px]`, every theme change is a search-and-replace, and dark mode misses one. Pairs guarantee that text has a colour designed for its surface. A new role is added as a pair in the theme (`--warning` and `--warning-foreground`), not as a colour in one component.

## Ask

- Does the component contain a hex, `rgb()` or palette colour (`bg-blue-600`), or a one-off radius or shadow?
- Is each surface token paired with its foreground?
- Does it look right in dark mode with no `dark:` overrides of its own?
- Does a new colour mean a new role? Then add a token pair to the theme.
- Are tokens named for roles (`primary`), not values (`blue`)?

## Where to look

- Hex codes in component files.
- Arbitrary values, such as `[#…]` or `[7px]`.
- `dark:` variants inside components.
- Inline style colours.
- CSS variables defined per feature.

## Guardrail

shadcn itself uses `bg-black/50` for overlays and `text-white` on destructive buttons. A few universal values can be raw, as long as you say so. Don't mint a token for a single use: that's a raw value with an extra step. Spacing can come from the framework's scale without tokens.

## Done well

Changing the theme file restyles every component, dark mode included, and no component file contains a colour.
