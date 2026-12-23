# Building a canvas page

Contents: the page step · house style · diagrams · handing a page to a subagent · the page check

On a canvas, every part is one page, and every page is one step. A page is done only when it is filled, its page check passes, it is saved, and you have reported it. Start the next page only after that.

## The page step

1. **Open the page** with `editor.setCurrentPage`, and list its shapes: id, type, colour and the first line of the label. The template's cards are the slots for this page. Read this page's section in [plan-layout.md](plan-layout.md) next to the list, so each card's job is clear.
2. **Fill the cards in place.** Change a card's `richText` (and its `w` or `h` when the text needs room) with `editor.updateShapes`. Never delete a template card and draw a new one: a shape made with `createShape` takes tldraw's defaults (handwritten font, size m, black, no fill), which is off the house style.
3. **Need more cards** than the template has (a fourth table, a third flow note, more story stacks)? Duplicate the nearest card of the same kind with `editor.duplicateShapes`, move the copy, and edit its text, so it keeps its style. When you must create a shape, set every house-style property below.
4. **Delete what the page doesn't need**: unused placeholder cards, a section the feature doesn't use (the ER diagram when the data model doesn't change). Then close the gap: move the sections below it up.
5. **Draw diagrams** as described under Diagrams.
6. **Run the page check** (below). This page's entry must say `ok: true`: no ‹placeholders› left, nothing off the house style, no lints. Fix what it lists and run it again until it does.
7. **Take a screenshot of the page and look at it.** Text must fit its card, sections must not overlap, and colours must match the key.
8. **Save** with `helpers.saveDoc()`.
9. **Report one line** in chat, then tick the step: `Data page: 6 cards filled, 1 added, 2 deleted, ER diagram drawn; page check ok; saved.`

A page the feature doesn't use (Proposal, when the feature changes something that exists) is deleted in its step, and the report says so.

## House style

The template sets it; these are its values, so a shape you add matches the cards around it.

| Shape | Properties |
|---|---|
| Card (`geo` rectangle) | `font: 'sans'`, `size: 's'`, `labelColor: 'black'`, `dash: 'draw'`, `fill: 'semi'`, `align: 'start'`, `verticalAlign: 'start'`, `color` from the page's key |
| Heading card or a flow's start | as a card, with `fill: 'solid'` |
| Existing and unchanged (ER diagram, Mockups) | as a card, with `color: 'grey'`, `fill: 'none'`, `dash: 'dashed'` |
| Flow node | as a card, with `align: 'middle'`, `verticalAlign: 'middle'`; a question is a `diamond` |
| Page title / section heading | `text`, `font: 'sans'`, `size: 'xl'` (sub-headings `l`), `color: 'black'` |
| Subtitle and key | `text`, `font: 'sans'`, `size: 'm'`, `color: 'grey'` |
| Arrow | `font: 'sans'`, `size: 's'`, `color: 'black'` |

Colours come only from the key: blue, grey, green, orange, violet, light-blue, light-green, yellow (Proposal's story list), red (Discovery's blockers). No `note`, `draw`, `line` or `highlight` shapes: a sticky note or a freehand mark is never part of a plan.

## Diagrams

Flows and the delivery order come from tldraw-offline's mermaid recipe, which draws in tldraw's defaults. Give the nodes their roles with `classDef` in the mermaid source, and run [`scripts/house-style.js`](../scripts/house-style.js) on what it drew, in the same snippet:

```js
// prepend the contents of scripts/house-style.js
const before = new Set(editor.getCurrentPageShapeIds())
await helpers.mermaid(`flowchart TD
  A[A billing admin adds a pause] --> B{Dates valid?}
  B -->|yes| C[Pause saved]
  B -->|no| D[Error shown]
  classDef start fill:#4465e9
  classDef done fill:#099268
  classDef fail fill:#e16919
  class A start
  class C done
  class D fail`, { blueprintRender: { position: { x: 0, y: 600 } } })
await houseStyle([...editor.getCurrentPageShapeIds()].filter((id) => !before.has(id)))
```

`classDef` fills become tldraw colours: `#4465e9` blue (start), `#099268` green (done), `#e16919` orange (something went wrong), `#9fa8b2` grey (the user leaves the flow). A node with no class becomes a violet step. `houseStyle` sets the font, size and fill on every node and arrow. When a page already has a diagram in the template's place, delete the placeholder diagram first and draw the new one where it was.

The ER diagram is not mermaid on a canvas: duplicate the template's entity cards and connect them with `helpers.createArrowBetweenShapes`.

## Handing a page to a subagent

A long page (story stacks, a Mockups screen) can go to the `tldraw-offline` subagent, one page per call, never two. The brief:

- the doc id and the page name
- this page's section from `plan-layout.md`, pasted in, and the House style table above
- the content to put on it, from the parts already built
- "Fill the template's cards in place with `updateShapes`; duplicate a card to add one; never `createShape` a card from scratch. Draw diagrams with the mermaid recipe followed by `scripts/house-style.js`."
- "Finish by running `scripts/page-check.js` and returning this page's entry."

When it returns, run the page check yourself before you tick the step. Its report is not the check.

## The page check

[`scripts/page-check.js`](../scripts/page-check.js) checks every page against the template and returns one entry per page:

```bash
node "$HOME/skills/tldraw-offline/tq.mjs" POST "/api/doc/<doc id>/exec" "$(cat <this skill>/scripts/page-check.js)"
```

| Field | Meaning |
|---|---|
| `ok` | true when nothing below is listed |
| `placeholders`, `placeholderSamples` | shapes still holding ‹…› text |
| `offStyle` | each shape off the house style, and why (`font draw, not sans`) |
| `lints` | the canvas lints for shapes on that page |

Pages not yet built still list their placeholders; that's expected, and it's also how to find where a resumed plan left off. Read the entry for the page you're on. Discovery is the interview's page, so to-plan doesn't change it, but its entry shows whether the record was started from the template.
