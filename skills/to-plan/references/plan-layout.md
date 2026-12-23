# Plan layout

Contents: conventions · Definitions · How it works · Proposal · Data (with the ER diagram) · Structure · Stories · Mockups · layout hygiene

Each part is a page on the canvas and a `#` part in markdown, in this order, after Discovery. Definitions comes first in the record but is built last. The templates (`../assets/plan-template.tldraw`, `../assets/plan-template.md`) hold every card below as a placeholder. When a related plan already sets a style, copy it over these defaults.

## Conventions

- **Headings:** each page opens with a title (xl), a grey subtitle carrying the date and one sentence on what the page is for, and a colour key under each section heading.
- **Cards:** the words go in the card's own label, bold first line as its heading. A long label gets a bigger card, never a separate text shape.
- **House style:** every shape matches the template's (sans font, size s cards, semi fill). The exact properties, and how to keep them when adding shapes, are in [canvas-pages.md](canvas-pages.md#house-style).
- **Colours:** blue = new or a start, grey = existing and changed or context, green = done or settled, orange = to decide or a failure, violet = steps, notes and pages, light blue = examples and notes.
- **Markdown:** colours become words (new, existing and changed, provisional, To decide). Diagrams are mermaid code blocks.

## Definitions

The page right after Discovery. Every word someone new to the business, the codebase or software would need explained, from every part of the plan. Built last.

1. **Key** (grey text): grey = the business, blue = this feature's names, violet = technical words, green = plan words. "Narrower here" marks a word used more narrowly than everyday speech.
2. **Four sections**, in this order: The business, This feature's names, Technical words, Plan words. Each has a heading and a grid of cards, four across, alphabetical left to right then down.
3. **A card per term:** the bold first line is the term; then its meaning in one or two plain sentences, an example from this feature starting "e.g.", and a grey "Used in:" line naming the parts. A meaning that rests on an open item gets an orange card saying "To decide: ‹item›".

In markdown, each section is a `##` heading with a table: Term, Meaning, Example, Used in.

## How it works

For the people who use the feature. No technical knowledge needed. Words they may not know are on Definitions.

1. **Summary** (blue, full width): three to five sentences a user could follow.
2. **Process flows:** the agreed Discovery flows rewritten in the user's words, side by side, lettered A, B, C. Blue = start, violet = step or question, orange = something went wrong, green = done, grey = the user leaves the flow. Under each flow, a light-blue note: what the checks look for, a worked example, or a rule the user can rely on.
3. **Behaviour:** for the people who build it. One card per area: the shared rule (F0), each action that changes (before and after), each new process (trigger, steps, on failure), each automation (when, what it does). Blue = new, grey = existing and changed. Each card names the Discovery items that agreed it.

## Proposal

New feature development only. Delete the page when the feature changes something that already exists.

1. **Principles** (blue): what the feature does and what it leaves to the host, the rules every part follows, where each kind of logic lives.
2. **Decided in the review** (green): the decisions that shape the design, one line each.
3. **Stories** (yellow): the story list, one line each, pointing at the Stories page.
4. **Components:** a left-to-right mermaid sketch. Green = part of this feature, grey = the host app. An arrow runs from a part to what it calls or holds.

## Data

1. **Depends on** (light blue, full width): other plans' slices this needs, or "none".
2. **Tables:** one card per table. Grey = existing and changed, blue = new. Each column: type, required or nullable, backfill, a short comment. New tables show their foreign keys, delete behaviour and unique constraints. Structured data goes in real columns and child or join tables, never JSON columns.
3. **ER diagram:** only when the data model changes (a new table, a new or changed column, a new foreign key); delete the section otherwise. It draws the same tables as Tables, so change both in the same edit.
   1. **Key** (grey text): blue = new table, grey = existing and changed, dashed = existing and unchanged (shown for context). In a card: PK, FK → the table it points at, `+` new column, `~` changed column.
   2. **Entities:** one card per table in Tables, plus every existing table they point at or that points at them. The bold first line is the table name; one bullet per column that matters (keys, new and changed columns, unique constraints). Parents sit above their children.
   3. **Relationships:** a bound arrow from the table holding the foreign key to the table it points at, labelled with the cardinality ("many to one", "one to one"). Many-to-many is always two arrows through a join table. Canvas: build the cards as shapes and connect them with `helpers.createArrowBetweenShapes`, because the mermaid recipe doesn't draw ER diagrams. Markdown: a mermaid `erDiagram`.
   4. **Under the diagram** (light blue): the rules it checks (every line a real foreign key with its delete behaviour, no JSON columns, a backfill for each new required column), the migration order, and an orange To decide card when something is open.
4. **One record through the feature:** what goes in (blue), what comes out (green), the same input with one value wrong (orange), all with realistic values traced through. Then a light-blue card of the proposals the sample assumes that aren't agreed yet.

## Structure

A proposal, not a decision. Say so in the subtitle.

1. **Proposed folders** (green): the tree, with one line per folder or file on what lives there.
2. **New folders need your approval** (orange): each new folder and why it's needed.
3. **Notes on the proposal** (violet): "every name here is a proposal", and the trade-offs worth flagging.
4. **Proposed interfaces and classes:** green for the contracts every part meets, light blue for optional additions, grey for exceptions. Each shows its signature in code and one line on what it does.
5. **Pages and components:** one violet card per page or component change. Each card says MODIFIED or NEW, the layout it reuses (or why none fits), and each region with the real component it uses or NEW. The screens themselves are drawn on Mockups.

## Stories

1. **Delivery order:** a left-to-right mermaid diagram. An arrow runs from a story to each story that needs it; stories in the same column can be built side by side. Green = done, light green = to build, grey = later.
2. **User stories:** three columns of story stacks. Each stack, top to bottom:
   - **Heading** (green, solid): `‹n›. ‹Role›: ‹what they can do›`
   - **Statement** (green): "As a ‹role›, I can ‹action›, so ‹outcome›." then **Needs:** and **Leads to:**. Story 0 shows its status and commit instead.
   - **Covers** (grey): what it delivers, **Adds (proposed names)**, **Decisions it carries**, **Not covered**.
   - **Done when** (light green): checks with real values in and out, and the failure case.
   - **To decide** or **Not checked yet** (orange): only when something is open.
3. **Later** (grey heading): one story per deferred group, each to be specified afresh.

## Mockups

The last page: nothing comes after it. One block per page or component in Structure's Pages and components, top to bottom in story order. Copy the styling of an earlier plan's Mockups page when one exists.

1. **Key** (grey text): blue = NEW component, grey = MODIFIED, dashed with no fill = an existing component used as it is, orange = an error or To decide.
2. **Screen heading** (xl): `‹n›. ‹Screen name› (NEW or MODIFIED)`.
3. **The screen:** a frame at the app's real width (1440 unless the project uses another), named `‹Screen› · ‹route› · story ‹n›`. Inside it, one box per region, laid out as the real page is: the box's label is the component name in code, NEW or MODIFIED, and realistic content from the record traced through on Data. Number the regions the user acts on or that the feature changes: (1), (2) and so on. Children of a frame take coordinates relative to it.
4. **Beside the frame:**
   - **Screen** (violet): route, the layout it reuses (or why none fits), the story that delivers it, and the flows it serves.
   - **Regions** (light blue): each numbered region, its component, its status (NEW, MODIFIED or existing; a component reused from another page is existing), and what it shows or does.
   - **Interactions** (light blue): each control and what it does, by flow letter and step.
   - **To decide** (orange): only when the screen rests on an open item. The screen is then provisional.
5. **States:** smaller frames under the screen, one per state the behaviour adds. Always the empty state and the one-value-wrong record from Data, with the exact error message.

In markdown, each screen is a `##` section: a line with route, layout, story and flows, a wireframe in a `text` code block (ASCII boxes, not mermaid), a regions table, then States, Interactions and To decide.

## Layout hygiene

- A card's text fits inside it. Trim the text before growing a card into its neighbour.
- Story stacks are placed by the real bottom edge of the card above, not by estimated heights.
- A new section goes below the ones it follows, never inside one. Push later sections down to make room.
- On Mockups, a region box sits fully inside its frame, and no two region labels overlap.
- Check with a screenshot and the canvas lints after every layout change.
