# Principles

Principles are reusable thinking tools, not skills. A skill is a workflow that applies some of them to one kind of problem; a principle says how to think, wherever it's used. Each lives in its own file so a skill can open only the ones a decision needs.

Every skill in the plugin that makes a judgment call links the principles it applies, in a **Principles** section, so the skill holds the procedure and the principle holds the reasoning. subtractive-engineering leans on them most, asking what an existing system could stop maintaining. For new work, interview, to-spec, to-stories, to-data and to-mockups all [default to less](default-to-less.md).

## The principles

### Simplicity

How much to build, and what to remove.

| Principle | The line | Used by |
|---|---|---|
| [Default to less](default-to-less.md) | Every recommendation is the smallest option that still delivers the outcome. A bigger option has to say what it buys. | correct, interview, proposing-components, to-data, to-mockups, to-spec, to-stories, writing-documentation |
| [Deletion first](deletion-first.md) | Before you improve something, ask whether it can go. | grooming-backlog, subtractive-engineering, writing-documentation |
| [Question requirements](question-requirements.md) | A requirement is a hypothesis about value, not an instruction. | grooming-backlog, interview, subtractive-engineering |
| [Interpretation is not a requirement](interpretation-is-not-a-requirement.md) | What the user asked for and what you assumed they meant are two different things. Only the first is in scope. | grooming-backlog, interview, subtractive-engineering, to-data, to-spec, to-stories |
| [Minimum viable functionality](minimum-viable-functionality.md) | Keep the customer outcome, not every feature that currently feeds it. | interview, subtractive-engineering, to-stories |
| [Constraints over flexibility](constraints-over-flexibility.md) | A deliberate limit can remove more complexity than any flexible design can manage. | subtractive-engineering |
| [Defaults over configuration](defaults-over-configuration.md) | Choose one good default unless a real use case needs another option. | proposing-components, subtractive-engineering |
| [Complexity is a liability](complexity-is-a-liability.md) | Every concept, option, state, dependency and behavior is an obligation that never stops costing. | subtractive-engineering |
| [Complexity leverage](complexity-leverage.md) | Prefer the change that removes the most downstream obligations for the least cost. | subtractive-engineering |
| [Optimize lifetime cost](optimize-lifetime-cost.md) | Weigh what something costs to build, change, run, support and eventually remove. | subtractive-engineering |
| [Avoid complexity displacement](avoid-complexity-displacement.md) | A simplification only counts if total complexity, for the system and its customers, goes down. | interview, subtractive-engineering |
| [Preserve customer value](preserve-customer-value.md) | Optimize for customer outcomes and business value, not for minimalism as an aesthetic. | grooming-backlog, interview, subtractive-engineering |
| [Break compatibility deliberately](break-compatibility-deliberately.md) | Backwards compatibility is a promise with a running cost; make it on purpose. | subtractive-engineering |

### Design

How to shape what you do build.

| Principle | The line | Used by |
|---|---|---|
| [Existing capability wins](existing-capability-wins.md) | Before you write something or add a dependency, prove the project doesn't already have it. | correct, interview, proposing-components, reviewing-components, root-component-check, subtractive-engineering, to-data, to-mockups, writing-documentation |
| [One owner per behavior](one-owner-per-behavior.md) | Each rule lives in one place. Merge real duplicates into that owner and delete the copies. Don't abstract over code that only looks alike. | correct, grooming-backlog, reviewing-components, root-component-check, subtractive-engineering, writing-documentation |
| [Separate the shape from the domain](separate-shape-from-domain.md) | Build generic parts that know nothing about the business, name them by their shape, and keep the business in the code that uses them. | proposing-components, reviewing-components, root-component-check |
| [Fewer concepts](fewer-concepts.md) | Minimize the number of distinct ideas developers and customers must hold in their heads. | subtractive-engineering, writing-documentation |
| [Reduce the state space](reduce-state-space.md) | Make unnecessary states and combinations impossible instead of writing code to handle them. | correct, proposing-components, subtractive-engineering, to-data |
| [Make state explicit](make-state-explicit.md) | When something has a fixed set of states and only some moves between them are allowed, write those states and moves down in one place. | correct, subtractive-engineering, to-data |
| [Make complexity impossible](make-complexity-impossible.md) | Change the rules or the model so whole categories of bad or unnecessary behavior can't happen. | correct, subtractive-engineering, to-data |

### Components

How to build UI components, taken from the shadcn/ui methodology and written for any framework and base library.

| Principle | The line | Used by |
|---|---|---|
| [Own the source](own-the-source.md) | The code for every component the app ships lives in the project. Change it at the source; don't override it from outside. | proposing-components, reviewing-components |
| [Borrow the hard behavior](borrow-hard-behavior.md) | Take focus, keyboard handling, ARIA, positioning and dismissal from a tested headless primitive. | proposing-components, reviewing-components, root-component-check |
| [Compose from parts](compose-from-parts.md) | Ship a component as small named parts the caller puts together, not one component with a prop for every region. | proposing-components, reviewing-components |
| [One interface for every part](one-interface.md) | Every part passes through its element's native attributes, merges the caller's classes, and marks its slot and state in the markup, with the same names everywhere. | proposing-components, reviewing-components |
| [Declare variants as a finite set](declare-variants.md) | A component's looks are a declared table of axes, values and one default, not loose booleans and one-off classes. | proposing-components, reviewing-components |
| [Style through semantic tokens](semantic-tokens.md) | Components use role-named tokens, never raw colours or sizes, so a theme or dark mode changes in one place. | proposing-components, reviewing-components |
| [Layer from primitive to page](layer-primitive-to-page.md) | Primitives, components, blocks, pages: each imports only from the layers below, and the domain enters at blocks. | correct, proposing-components, reviewing-components, root-component-check |
| [Declare what a component needs](declare-dependencies.md) | Each component states the packages, components, tokens and files it depends on, so it can be added, moved or removed as one unit. | proposing-components, reviewing-components |

### Evidence

How to know something is true, and that it's done.

| Principle | The line | Used by |
|---|---|---|
| [Claims need evidence](claims-need-evidence.md) | Every finding points at the code or data that shows it, says how sure it is, and has survived a check that could have disproved it. | correct, document, grooming-backlog, interview, reviewing-components, scoring-pr-risk, shakedown, subtractive-engineering, to-spec, writing-documentation, writing-pr-descriptions |
| [Verify the real thing](verify-the-real-thing.md) | Done means you checked the real result yourself, with a check that could have failed. | correct, document, grooming-backlog, interview, shakedown, writing-documentation |
| [Make it concrete](make-it-concrete.md) | Use real values, named people and the real code. An example that doesn't show the actual problem doesn't count. | grooming-backlog, interview, proposing-components, shakedown, to-data, to-mockups, to-spec, to-stories, writing-documentation |
| [Age is not evidence](age-is-not-evidence.md) | An item isn't irrelevant because it's old. A closure names what changed. | grooming-backlog |

### Working with people

Who decides, what you may touch, and how carefully.

| Principle | The line | Used by |
|---|---|---|
| [Facts are yours, decisions are theirs](facts-are-yours-decisions-are-theirs.md) | Look up anything the code, the data or a tool can answer. Put every decision to the person who owns it, and wait for the answer. | correct, grooming-backlog, interview, proposing-components, shakedown, subtractive-engineering, to-data, to-mockups, to-spec, to-stories |
| [Change only what's yours](change-only-whats-yours.md) | Write only inside the scope you were given, and only to records you created. Report what else you find; don't fix it. | correct, grooming-backlog, interview, reviewing-components, shakedown, subtractive-engineering, writing-documentation |
| [Match care to reversibility](match-care-to-reversibility.md) | Move fast through two-way doors. Stop for approval at one-way doors, and judge risk by the worst outcome, not the average. | correct, grooming-backlog, interview, reviewing-components, root-component-check, scoring-pr-risk, shakedown, subtractive-engineering, to-data, to-spec, writing-pr-descriptions |
| [Follow the house conventions](follow-house-conventions.md) | Match the project's patterns, names, templates and style over your own preference. | correct, interview, proposing-components, reviewing-components, root-component-check, to-mockups, writing-documentation, writing-pr-descriptions |
| [An open item is a promise](an-open-item-is-a-promise.md) | Every open item tells someone it will be done. Keep it open only while that's true. | grooming-backlog |
| [Don't block planned work](dont-block-planned-work.md) | Before a design is settled, read the planned work in the same area. Build only what's asked, but don't make what's planned harder. | interview, to-data, to-spec |

## The format

Every principle has the same sections, so a skill knows where to find what it needs:

- **The line:** the principle in one sentence, under the title.
- **Why:** the reasoning, in a few sentences.
- **Ask:** the questions that apply it.
- **Where to look:** the places in a product or codebase where it usually pays off.
- **Guardrail:** when following it would do harm.
- **Done well:** what's true when it has been applied.

A principle explains how to think; it never prescribes an implementation. Where to look in a specific kind of system belongs in a skill's `references/attack-vectors.md`.

## Adding one

Add a principle only when a skill keeps reasoning badly for want of it, and it doesn't fit inside an existing one. A short list of well-developed principles is worth more than fifty shallow ones. Give it the six sections, add its row above, and link it from each skill that should apply it.
