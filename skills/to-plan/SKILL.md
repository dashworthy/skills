---
name: to-plan
description: Turn an agreed Discovery (the output of the interview skill) into a plan, as a markdown file (the default) or a tldraw canvas, from the plan template. Builds How it works (plain-language summary and flows, then behaviour), an optional Proposal for new features (principles, decisions, components), Data (relational tables with columns, keys and backfill, an ER diagram when the data model changes, and one record traced through), Structure (folders, interfaces, pages and components), Stories (delivery order and story cards with done-when checks), a final Mockups page with every screen drawn from the project's real components, its regions, states and interactions, and Definitions (every business, feature, technical and plan word a newcomer would need explained, with an example), then hands each story to the project's spec workflow. Refuses to build on a Discovery whose gate is not passed. Use when asked to write up, build or lay out the plan for a feature that has been grilled or discovered, to break it into stories, or to plan a feature, even if tldraw isn't mentioned. Not for one-line changes or bugs with one obvious fix.
argument-hint: "[-markdown | -tldraw] <feature, or path to its canvas or plan file>"
---

# To plan

Say this first: `Using the to-plan skill for <feature> on <canvas or plan file path>.`

## Options

| Flag | Builds the plan as |
|---|---|
| `-markdown` (default) | A markdown file from `plan-template.md`: one `#` part per page, diagrams in mermaid |
| `-tldraw` | A tldraw canvas from `plan-template.tldraw`: one page per part |

With neither flag, build in markdown, without asking. A flag can also come in plain words ("as markdown", "on the canvas"). If `-tldraw` is asked for and tldraw Desktop isn't running, say so and offer markdown instead of switching silently.

## What this guarantees

A feature reaches the spec stage with:

- a plan built only from what Discovery agreed, with nothing invented on the way
- data as real tables and columns, each with its type, nullability, backfill and keys
- a Mockups page with every screen built from components that already exist, every region labelled with the real component, or NEW or MODIFIED, and each screen's empty and error states
- stories that each end with something that runs, in a delivery order that shows what can be built side by side
- a Definitions part that explains every word someone new to the business, the codebase or software would stop at, so anyone can read the plan

The record (one canvas or one markdown file) stays the single source. Discovery keeps the history; the parts this skill builds hold only the agreed outcome.

## Start from an agreed Discovery

1. **Find the record:** the path given, else the newest `.dashworthy/plan/*-<feature-slug>/` folder, holding `plan.md` or `plan.tldraw`. With none, there is nothing agreed to plan from: say so and start the `interview` skill.
2. **Read the gate.** Discovery's gate card (or `## The gate` in markdown) must carry "Gate passed, ‹date›: ‹the user's words›". If it doesn't, list the items not yet agreed and offer to continue the interview. If the user still wants to go on, that's their call: build, and mark everything that rests on an unagreed item **provisional**, naming the item.
3. **Pick the format** from the flag, markdown by default (see Options). When it differs from the format Discovery was recorded in, copy the matching template into the same folder (`plan.md` or `plan.tldraw`) and carry Discovery across first, so the whole plan stays in one record. Say which file is now the record.

If `.dashworthy/.gitignore` is missing, create it with this content. Never overwrite it.

```
# Run output from dashworthy skills. Plans and shakedown feature files are kept.
audit/
document/
shakedown/*/
!shakedown/features/
```

The templates are in this skill's `assets/`: `plan-template.tldraw` and `plan-template.md`. A record made by `interview` already holds every part below as placeholders. Fill those rather than drawing new ones. If a part was deleted, copy it back from the template.

## Requirements

- **For a canvas:** tldraw Desktop and the `tldraw-offline` skill. Load it before the first canvas call. Read [references/canvas-pages.md](references/canvas-pages.md) before the first page: it is how every page is built and checked. A long page can go to the `tldraw-offline` subagent, one page per call, with the brief there.
- **For markdown:** nothing extra. Mermaid diagrams are fine in the file.

## Workflow

Copy this checklist into your task list, one task per line, and tick each off as it finishes. Steps 2 to 8 are one part each: one page on a canvas, one `#` part in markdown.

- [ ] 1. Gate read; format set (markdown unless `-tldraw`)
- [ ] 2. How it works page
- [ ] 3. Proposal page (new features only; otherwise deleted)
- [ ] 4. Data page, with its ER diagram when the data model changes
- [ ] 5. Structure page, with pages and components
- [ ] 6. Stories page
- [ ] 7. Mockups page, one screen per page or component in Structure
- [ ] 8. Definitions page, from every part
- [ ] 9. Hand-off to the project's spec workflow

**One page per step, in order.** A step is done only when its page is filled, checked, saved and reported, and only then does the next one start. Never fill two pages in one edit, one snippet or one subagent call, and never leave a page for later to come back to. On a canvas, each page follows [the page step](references/canvas-pages.md#the-page-step): fill the template's cards in place, run `scripts/page-check.js` until the page is `ok` (no ‹placeholders›, nothing off the house style, no lints), look at a screenshot, save, then report one line. In markdown, a part is done when none of its ‹placeholders› are left and it is saved.

What each part holds, card by card, is in [references/plan-layout.md](references/plan-layout.md). The order matters: each part is built from the one before. Stories slice everything above them, and Mockups come after Stories so each screen can name the story that delivers it. Definitions is built last, because it explains the words of every other part, but it sits right after Discovery in the record, so a reader meets it before the plan itself.

### 2. How it works

Rewrite the agreed Discovery flows in the user's words, for people with no technical knowledge, with a summary. Words they may not know go on Definitions (step 8). Then the Behaviour cards for the people who build it. A flow box with no agreed source on Discovery doesn't go in.

### 3. Proposal

Only for new feature development, where there's no existing design to fit into. Delete it when the feature changes something that already exists. Principles first, then what the review decided, then a component sketch.

### 4. Data

One entry per table: grey (existing and changed) or blue (new). Every column has its type, required or nullable, backfill and a comment. Structured data goes in real columns and child or join tables with foreign keys, never JSON columns, even when an existing feature does that. Then one realistic record traced in, out, and with one value wrong.

Between the two, the **ER diagram** section: whenever the feature adds a table, a column or a foreign key, draw those tables and the existing tables they touch, each foreign key an arrow labelled with its cardinality. Delete the section when nothing in the data model changes.

### 5. Structure

The proposed folders and interfaces, with every name marked as a proposal, and new folders listed for approval. Then pages and components: inventory the project's components (a component catalog if one exists) and the existing pages nearest each screen. Reuse an existing layout; propose a new one only where none fits, and say why.

### 6. Stories

- **Story 0** is the smallest thing that runs, with no feature yet.
- Each story after it is a vertical slice that ends with something that runs. It says what it needs and leads to, what it covers, the files it adds (as proposed names), the decisions it carries (by G and D number), what it does not cover, and **Done when** checks with real values in and out.
- **Delivery order:** a diagram where an arrow runs from a story to each story that needs it. Stories in the same column can be built side by side.
- Approved follow-ups become their own stories, never folded into the feature's.
- Anything not yet agreed goes in an orange **To decide** line on the story it blocks. Nothing else in the plan may settle it: no file whose only job is that behaviour, no column comment that picks a meaning, no worked example that assumes an answer. Where a part can't be written without one, mark that line **provisional** and name the To decide item it rests on.

### 7. Mockups

The last page of the plan. One screen per page or component in Structure's Pages and components, in story order. Each screen has:

- **the screen itself**, laid out as the real page is: a frame on the canvas, an ASCII wireframe in a `text` block in markdown. Every region names the real component it uses, or says **NEW** or **MODIFIED**, and shows realistic values from the record traced through on Data, never lorem ipsum.
- **a line** with its route, the layout it reuses, the story that delivers it and the flows it serves
- **a regions list** saying what each numbered region shows or does, with its status as exactly one of NEW, MODIFIED or existing. A component reused from another page is existing.
- **its states**: always the empty state and the one-value-wrong record from Data with its exact message, plus any state the behaviour adds
- **its interactions**: each control and what it does, by flow letter and step

Copy the styling of an earlier plan's Mockups page when one exists. A screen that rests on a To decide item says so in an orange **To decide** line and is marked provisional. If the project has a page-design skill (for example `designing-pages`), a screen with a new layout or new component still goes through it before its tasks are written. If the user also wants a clickable mockup, publish it as an Artifact and link it at the top of the page; the page stays the record.

### 8. Definitions

The part right after Discovery, built last. Read every part of the record, Discovery included, as someone who knows nothing about the business, this codebase or software, and list every word they would stop at. When in doubt, put it in. Four groups, alphabetical within each:

- **The business:** the trade's own words (for example proration, dunning, billing cycle, SKU, lead time).
- **This feature's names:** its roles, statuses, screens, settings and records, as the plan spells them.
- **Technical words:** every one the plan uses, such as table, column, row, foreign key, nullable, backfill, migration, route, component, job and endpoint. Spell out every abbreviation (API, ER, FK, PK).
- **Plan words:** the plan's own vocabulary (Discovery, the gate, G, D, F and FU numbers, story, Done when, provisional, To decide, NEW, MODIFIED and existing). The template has them written; delete the ones the plan doesn't use.

Each entry has:

- **the meaning** in one or two plain sentences, using no word that isn't itself defined, and never the word being defined
- **an example** from this feature with real values, from the record traced through on Data where one fits
- **Used in:** the parts that use it

Where the project uses a word more narrowly than everyday speech (an "account" that is a company, never a person), say so and mark it **narrower here**. When the plan uses two names for one thing, define the code's name and list the other as "see ‹name›". Definitions explains, never decides: a word whose meaning rests on a To decide item says "To decide: ‹item›" instead of choosing one. Discovery's "Words used here" list is the starting point; this part replaces How it works' word list.

### 9. Hand-off

Hand each story to the project's spec workflow (for example `openspec-propose` or `engineering:spec`), linking the record. The hand-off happens in chat, not in the record: Mockups stays the last part, with nothing added after it. When later work deviates from the plan (schema, pages, flows, removed or renamed features), update the record in the same piece of work, Definitions included, so it stays the source.

## Working the record

- **Canvas:** keep the template's house style ([canvas-pages.md](references/canvas-pages.md#house-style)): fill and duplicate template cards rather than creating shapes, which take tldraw's handwritten defaults. Draw diagrams with tldraw-offline's mermaid recipe followed by `scripts/house-style.js`, never node by node. Say "the page check is ok and the canvas is saved" only when both are true.
- **Markdown:** keep the template's headings and order. One `#` part per canvas page.
- **Write as you go.** Save after each part, not at the end. A session can end at any turn.

## Resuming

Open the record. Parts still holding ‹placeholders› are unbuilt; built parts are settled. On a canvas, run `scripts/page-check.js`: it lists the placeholders left on each page, so the first page that isn't `ok` is where to pick up. If Discovery changed since a part was built (a reopened decision, a new gap), rebuild what rests on it first and say what changed. Rebuild Definitions after any part changes.

## What this does not do

- Grill or re-decide anything. A question that comes up goes back to `interview`, or onto a story's To decide line.
- Write specs, tasks or code.
- Design single components in depth. That's the project's page-design skill.

## Red flags

| Thought | Reality |
|---|---|
| "The gate isn't stamped, but it's mostly agreed." | List what's open and let the user choose. Don't decide for them. |
| "This needs a quick decision; I'll pick one." | Planning doesn't decide. Send it back to the interview or put it on To decide. |
| "It's on To decide, but the example needs a number." | A worked example, a column comment or a file that assumes the answer has decided it. Mark it provisional and name the item. |
| "A JSON column keeps this simple." | Real columns and child tables, always. |
| "A new page is cleaner than fitting into the old one." | Reuse an existing layout first, and say why when none fits. |
| "Placeholder text is fine in a mockup." | Use the values traced through on Data, and draw the empty and wrong-value states too. |
| "They ruled it out, but a hook for later is cheap." | Out of scope means no columns, branches or hooks for it. |
| "Story 1 can be the whole data layer." | Each story ends with something that runs. Slice vertically. |
| "I'll fill the remaining pages in one pass." | One page per step: filled, checked, saved and reported before the next. Batched pages are where steps get skipped. |
| "A quick `createShape` is fine for this card." | It comes out handwritten, black and unfilled. Duplicate a template card, or set every house-style property. |
| "The mermaid diagram is drawn, so the flow's done." | Mermaid draws in tldraw's defaults. Run `scripts/house-style.js` on it, then the page check. |
| "The subagent said the page is clean." | Run the page check yourself before ticking the step. |
| "Everyone knows what a foreign key is." | Definitions is for a reader who doesn't. Put in every word a newcomer would stop at, technical ones too. |
| "Definitions can say 'a backfill is the backfill step'." | A definition uses only plain or already-defined words, and gives an example from this feature. |

## References

- [references/plan-layout.md](references/plan-layout.md): every part after Discovery, card by card, for canvas and markdown.
- [references/canvas-pages.md](references/canvas-pages.md): the page step, the house style, diagrams, subagent briefs and the page check.
- `scripts/page-check.js`: checks each canvas page for placeholders, off-style shapes and lints.
- `scripts/house-style.js`: puts a mermaid-drawn diagram into the house style.
- `assets/plan-template.tldraw`, `assets/plan-template.md`: the templates.
