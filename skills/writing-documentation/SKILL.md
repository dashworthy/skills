---
name: writing-documentation
description: Write, edit or trim a page of a product's documentation (a docs site, docs/*.md, a README's usage sections, in-app help pages) to one standard. Pages are task-first and hold only what an average user needs, with real examples taken from a real run or the running app, in ASD-STE100 Simplified Technical English. Use when adding or changing a docs page, porting a feature's behaviour into the docs, reviewing a page for slop or density, or when asked to "document", "write the docs for", "update the docs", "clean up" or "de-slop" a page. For a designed PDF or an architecture handoff for maintainers, use document. For a PR description, use writing-pr-descriptions.
argument-hint: "[page to write or clean up, or the feature to document]"
---

# Writing documentation

The docs answer one question per page: how does an average user get this done. Everything else is cut. An LLM can read the code for internals, so the docs do not explain them.

The reader uses the product: someone who runs its commands, fills in its screens or calls its API. They are not someone working on its code.

## Where a page lives

Before you write, find how this project's docs work, and follow it:

- **Where pages live.** A folder of Markdown (`docs/`, `resources/docs/`, a versioned folder), a docs site, or pages in the app itself.
- **What a page draws with.** Read the docs' own README or component catalog, and open a rendered catalog page if there is one. Learn the project's Markdown extensions or components for steps, callouts, tables, commands and troubleshooting.
- **How a page is wired in.** Copy an existing page: its route, its place in the navigation, the permission it needs, and its tests. A page that is a screen of the app gets the same tests as any other screen.

Use the project's component for each job below. With none, use plain GitHub Markdown.

| Job | Use it for |
| --- | --- |
| Title and lead | Every page: a noun, then the problem in a sentence or two |
| Sections and subsections, listed in the page's table of contents | The tasks on the page |
| A note callout (`> [!NOTE]`) | A link to related material |
| A warning callout (`> [!WARNING]`) | Something that breaks a run, loses work or exposes data |
| A quoted line | A message exactly as the product shows it |
| Numbered steps, with a block kept inside its step | A procedure in the product's screens or commands |
| A small named table | A small set of choices or fields |
| Inline code | Literal text: a command, a path, a key, a value, a status or a message as the product prints it |
| An internal link, built the way the project builds links | Another docs page, or a screen of the product |

## Workflow

1. **Find the task.** Name what the reader wants to do. If no reader would do it, it is not a page or section.
2. **Get real output and real words.**
   - Run every command you will show with the current build, the way the project runs it (its dev container, DDEV, Sail, `docker compose` or the local toolchain), in a scratch project when it changes things. Run every config example through the project's validator when it has one. Copy the output, and trim it only. When a step needs a person (an approval, a gate, a payment), take its output from an existing real example.
   - Open every screen you describe in the running app. Use a browser tool such as Claude in Chrome when one is available. Copy button labels, field names, statuses and messages exactly as the product shows them.
   - Check what a role may do in the code (the policy, the permission check, the request), not from memory.
   - Do not describe a screen you have not opened, or show output you have not captured. If you cannot run or open it, say so in your final message.
3. **Write to the template** (below). Then apply the keep, cut or move test to every paragraph.
4. **Check against "Signs of slop".** Fix each hit. Then run the document skill's STE lint on a Markdown page, and fix every error:

   ```bash
   node "${CLAUDE_PLUGIN_ROOT}/skills/document/scripts/ste-lint.mjs" <page.md>
   ```

5. **Build and check** with the project's own commands, from its `package.json`, `composer.json`, `Makefile` or CI config. Build the front end first when tests read its output. Then open the page and look at it, at desktop, tablet and phone sizes when it renders in a browser.

When you clean up a page, change only that page. Leave other pages as they are, even when they break these rules, and name them in your final message.

End with a short reply:

- The pages you changed.
- Each command you ran for the page's examples and output, written out in full, and each screen you opened. "I ran each command on the page" does not name them.
- Anything you could not run or open.
- The results of the lint and the checks, by name.

## Rules

**Scope**

- Document tasks, not machinery. Internals get one sentence at most, then a link.
- Cover the common options. The full list stays in the schema, the config file, the form or the settings page.
- Put a pitfall next to the feature it affects, as a WARNING.
- Advanced material goes last on the page, or on its own page.
- Guides hold only what an average user wants. Complete one-line lists are kept only for CLI commands, public config keys and breaking changes.
- Say which role may do a task when not everyone may, such as "A project manager or an admin can stop any run."

**Page shape**

- Title is a noun. Then a 1–3 paragraph introduction: the problem it solves, the one concept to know, where it is configured or where it is in the product.
- Sections follow the user's work: create, configure, use, variants, then advanced.
- Task headings are verb phrases ("Start a run"). Concept and decision headings state the answer ("A gate always stops the run"). Sentence case.
- End on the last useful section. No summary, no "next steps" (except the getting-started page).

**Words** (ASD-STE100 Simplified Technical English)

- One word where one will do. Instructions up to 20 words a sentence, descriptions up to 25.
- "You", active voice, present tense. No sales words.
- One point per paragraph or bullet. Prose between blocks: 1–3 sentences.
- Bold the first use of a new term. Code only for literal text: commands, paths, keys, values, output, and statuses as the product prints them.
- Write a label exactly as the product shows it, in bold when it is a button or a link the reader clicks: click **Start run**.
- Use the same word for the same thing on every page. Take the words the product's screens and existing pages already use.

**Examples**

- One realistic example per concept, carried through the page. A second only for a real variant.
- One sentence before each block, such as code, steps or a table, says what it does and ends with a colon.
- Every example and output is real: a command and its output, or a name, a status or a message the product shows. `# ...` or `// ...` may skip irrelevant lines.
- Never edit captured output or a captured message by hand. To change an example's value, such as a placeholder, run it again with the new value and copy the new output.
- Show output only when the output is the point.
- Placeholder names (`foo`, `my-thing`) are slop. Use a realistic name, such as `acme-api`.
- Never show a real credential, token or customer's data. Use the project's placeholder style.

**Callouts**

- Only two kinds: a note links to related material; a warning marks something that breaks a run, loses work or exposes data. One or two sentences. Rarely more than one per screen.

**Troubleshooting**

- Only for problems users really see, at the end of the page, under `If something goes wrong`: one entry per symptom, then the message exactly as the product shows it, then the cause and the fix in one or two sentences. Quote the whole message, with every part that is the same on every computer, such as `myapp: error:`. A part that differs on each computer, such as the path to a program, may be cut. For a command, give the real command to try. Use the project's troubleshooting block when it has one.

## Keep, cut or move: test each paragraph

- **Keep** if the reader needs it to do a task, choose between options, or avoid a failure.
- **Cut** if it explains how the code works inside, repeats the code or what the screen already says, praises the product, or covers a case fewer than about 1 in 20 users will hit.
- **Move to the schema, config or form** if it describes one option most users never change: the config file's comment or the field's hint is the place for it.
- **Move to the end** if it needs the rest of the page first.
- **Move to If something goes wrong** if it starts with a message the user sees.
- **Make it a WARNING** if skipping it loses work, exposes something, or breaks a run.

## Page template

````
# <Feature noun>

<Introduction: the problem, the one concept, where it is configured or where it is in the product. 1 to 3 short paragraphs.>

## <Do the main task>          one real example
## <Configure it>              common options only
## <Do a related task>         one H3 per task, one example each
## <Variant or advanced task>
## If something goes wrong     optional: one entry per message users really see
````

## Signs of slop

- The opening defines the product instead of the problem.
- Headings such as "Overview", "Details", "Notes", "Conclusion", "Summary".
- The page ends with a recap.
- Sales words: simple, powerful, seamless, robust, easy, just.
- Filler openers: "Of course", "Note that", "It's worth noting", "In addition".
- A table of every option copied from the source, or every field copied from the form.
- Paragraphs about internals: class layout, queues, call order, file formats, lock or replay mechanics.
- Two examples that show the same thing.
- Placeholder names (`foo`, `my-thing`) where a real name fits.
- Output nobody captured from a real run, or a label, status or message the product does not show.
- Bold used for emphasis inside a sentence.
- A long paragraph between two blocks.
- Two words where one will do.

## Principles

These come from the shared library in [`principles/`](../../principles/README.md). Open one when a decision turns on it.

- [Deletion first](../../principles/deletion-first.md): Step 1. If no reader would do the task, the page or section goes; and in the keep, cut or move test, cut comes before any rewrite.
- [Default to less](../../principles/default-to-less.md): the Scope rules. Cover the common options, keep only what an average user wants, and give a second example only for a real variant.
- [One owner per behavior](../../principles/one-owner-per-behavior.md): internals stay in the code, the full list of options stays in the schema, config or form, and a rarely changed option moves to its config comment or field hint. A page that copies them drifts from them.
- [Fewer concepts](../../principles/fewer-concepts.md): the introduction gives the one concept to know, and the same word names the same thing on every page.
- [Existing capability wins](../../principles/existing-capability-wins.md): use the project's docs component for each job before writing new markup.
- [Follow the house conventions](../../principles/follow-house-conventions.md): where a page lives, how it is wired in, and the words the product's screens and pages already use.
- [Claims need evidence](../../principles/claims-need-evidence.md): Step 2. Every example comes from a real run or a screen you opened, and what a role may do comes from the code, not from memory.
- [Verify the real thing](../../principles/verify-the-real-thing.md): Steps 2 and 5. Open the screen, run the command, then build the page and look at it at each size. Say what you could not run or open.
- [Make it concrete](../../principles/make-it-concrete.md): the Examples rules. One realistic example per concept, carried through the page, with real names and real messages.
- [Change only what's yours](../../principles/change-only-whats-yours.md): a cleanup changes only the page you were asked about, and names the others.
