---
name: component-root-audit
description: A step-by-step process for auditing a UI component library, in any framework and on any base library, to sort every component into a root (a generic part any app could use) or a use case (a root narrowed to one job, such as a "reason dialog" that is only a Dialog with a field, or a "problems list" that is only a Collapsible). It finds the use cases that bypass a root that already exists or need one that doesn't, checks which roots the base library already ships, mocks up the missing roots, and publishes the findings for review. Use it whenever someone asks whether their components are really generic, wants to find one-off or duplicated components, asks which components should be primitives, or wants to tidy the layering of a design system or component library, even if they never say "audit" or "root". For a single component being written or changed right now, use root-component-check instead.
---

# Component root audit

Work through these steps in order. Each one says what to find out and when it's done. Don't assume a framework or a base library: find out what the project uses, and do each step in its terms.

## Step 1: Discover the stack

Find out, from the project itself:

- **Framework**: from the dependency manifest and the extensions of the component files.
- **Base component library, and its kind**:
  - *styled*: a package whose components are used as they ship.
  - *copied-in kit*: source the project pulled in and now owns, usually with a config file that records it.
  - *headless*: behaviour without looks, under the project's own styling.
  - *none*: the project's components are all its own.

  Some projects have two layers (a kit over a headless package). Find it from the manifest, any kit config files, and what the component files actually import, most often.
- **Where the project's own roots live**: the folder a kit's config names, folders named like primitives, or the folders most other folders import components from.
- **The project's rules**: contributing docs, agent instructions, lint rules. The code you write later follows them, and they often explain why a component took a shortcut.

**Done when** you can state the framework, the base library and its kind, where the roots live, and the rules that apply. If any of these is unclear, ask the user before going on.

## Step 2: Find the reference list

Decide what roots are checked against: the components the base library ships. Read that list from the library's own docs, or from the installed package when the docs aren't to hand. For a copied-in kit, use the kit's catalogue, not just the parts the project pulled in. With no base library, ask the user whether to compare against a library they'd consider adopting, or skip coverage.

**Done when** you have the list and can say where and when it came from.

## Step 3: Inventory the components

List every component the project defines. For each one, record its files, what it exports, what it imports (local roots, the base library, other packages), and its description if it has one.

Leave out things with no UI of their own: hooks, composables, stores, helpers, themes, tokens, CSS-only items, and bundles that only gather other components. Say what you left out.

For a large library, split the reading across subagents by family (one per feature area). Give each the rubric from Step 4 and its slice of the inventory, then merge their verdicts and spot-check them.

**Done when** every component has a row, and the totals are known.

## Step 4: Classify each component

Ask of each one: could it be described as "a *root* for *this domain*"? Put it in exactly one bucket:

| Bucket | Meaning |
|---|---|
| Root | Generic. No domain in its name, props or types; it would make sense in an unrelated app. |
| Composes roots | A use case built cleanly on the roots it needs. |
| Reaches past a root | A use case that redraws an existing root with markup of its own, or imports the package under a root instead of the root itself. |
| Needs a new root | A use case whose generic shape (a timeline, a row item, a board, a stat…) has no root in the project. |

Imports are evidence, not the verdict. Open the file before you settle anything that isn't obvious. Watch for:
- **Lookalikes**: something that looks as if it needs an interactive root may be a static drawing.
- **The wrong layer**: a component may import a lower-level package because the root around it lacks something. Find out what it works around; that's the fix.
- **Name clashes**: two files exporting the same name for different things.

A root that is generic in shape but tied to one domain's types stays a root. List it separately as a candidate to lift out.

**Done when** every component has a bucket, a "built on" entry (the roots it uses, or should use) and a one-line note, and the four bucket totals add up to the inventory total.

## Step 5: Check coverage

For every root, record whether the base library ships it as-is, ships it and the project changed it (say what changed), shows it only as an example or recipe, or doesn't ship it (name its closest equivalent). Do the same for each root you'll propose. Also list what the library ships that the project doesn't use, and mark the items this audit calls for.

If you judged "changed" from dependencies or descriptions rather than comparing with the library's source, say so.

**Done when** every root and every proposed root has a coverage entry.

## Step 6: Look for shared causes

Read across the "reaches past a root" list for one gap behind several entries. Examples: a missing variant, a missing export, behaviour a root lacks in a context it wasn't built for. One fix to a root that clears several bypasses is the headline of the report.

**Done when** each bypass has a cause, and the shared ones are grouped.

## Step 7: Design the missing roots

For each root that doesn't exist, starting with the one the most components need, produce:
- **A rendering** in the project's own look, showing the use cases it would carry. Mark sample content as samples.
- **The root's source**, in the project's framework and conventions. If the base library already ships it, the first step is adopting the library's version: show only what the project adds.
- **One or two compositions**: a real use-case component rewritten on the root. Read the real file first so you keep its actual names. Label simplifications as sketches.

Say plainly that the code hasn't been run through the project's checks.

**Done when** every missing root has all three.

## Step 8: Publish the findings

The audit is for the user and their team, so publish it as a page they can open and share (an artifact, if that tool is available; otherwise a standalone HTML file). Lay it out in this order:
1. The finding as the title, with the bucket counts. A wall of every component name, coloured by bucket, each linked to its row.
2. Coverage of the roots, with counts.
3. Missing roots: rendering, who needs it, coverage, and code with Copy.
4. Bypasses, the shared causes first, each with its fix.
5. Roots tied to a domain.
6. The full inventory, filterable and searchable: component, bucket, coverage, built on, note.
7. Method: the stack found in Step 1, the reference list and its source, what was left out, and what wasn't checked.

Check every count against the data before you publish.

**Done when** the page is published and the user has the link. Summarise the headline findings in the reply.

## Step 9: Settle the follow-up

When the user picks a finding to act on, read the code the fix touches and work out the design. Then put the real decisions to them in one round of questions, with a recommended option for each: how wide the fix goes, behaviour trade-offs, whether consumers move in the same change. Don't ask about anything the code or the project's conventions already settle.

If the user wants another session to do the work:
1. Find that session by listing the agents, and use its name exactly as listed.
2. Send it a brief that stands on its own:
   - a first line that says what the work is
   - when to start
   - the repo path and starting branch, and that it should ask the user before committing, pushing or opening a PR
   - the problem and the files involved
   - the decisions, marked as settled
   - the helpers and patterns to reuse
   - what to change and the traps you found
   - the checks the project requires
   - a link to the published audit
3. Tell the user it is queued, not started.
4. When the session replies, pass on anything that changes the plan, and offer to update the published audit to match.

**Done when** each decision has an answer and the work is either started here or handed off with the user's knowledge.
