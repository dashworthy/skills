---
name: to-stories
description: Turn a feature's spec (from to-spec), or an agreed Discovery, into plain user stories, one markdown file each. Every story has a statement ("As a ‹role›, I want ‹what›, so that ‹why›") whose outcome is a change a person can observe, the spec rules it delivers copied word for word with their numbers, acceptance criteria with real values for every rule, and its open questions with owners. Each planned rule lands in exactly one story, and rules already built get none. When a story is worked, to-data and to-mockups add its Data and Screens. Run it by typing its name.
disable-model-invocation: true
argument-hint: "[the feature, or the path to its spec.md or plan.md]"
---

# To stories

Say this first: `Using the to-stories skill for <feature>, from <spec.md or plan.md path>.`

## What this guarantees

- Every story is a plain user story, in one file, with four parts: the statement, Rules, Acceptance criteria and Open questions. There are no other sections until someone works the story.
- Every story's "so that" is one outcome: a change for a person that someone could observe.
- Every rule is copied word for word from the spec, keeping its number, so "rule 5" means the same thing everywhere.
- Every rule the spec marks (planned) is in exactly one story. Rules already built are in none.
- Every rule has at least one acceptance check, with real values, including the case where it goes wrong.
- Nothing is in a story that the spec or Discovery didn't agree.

## 1. Find what was agreed

1. **The spec:** `spec.md` in the feature's plan folder (`.dashworthy/plan/*-<slug>/`), from `to-spec`. Its rules are what the stories deliver.
2. **No spec:** use the Discovery in `plan.md`, but only if its gate carries "Gate passed, ‹date›: ‹the user's words›". Its agreed decisions and flows become the rules. Number them 1, 2, 3 across the feature, and cite the Discovery item behind each one (D2, F1).
3. **Neither, or a gate not passed:** list what isn't agreed yet and offer to carry on with the interview, or to write the spec first. Don't suggest answers to the open items, even as a recommendation: the interview asks them, with its own recommendations. If the user still wants stories, that's their call. Write them, and mark each one that rests on an unagreed item **provisional**, naming the item.

Read the code where a rule's built status or an example's values depend on it ([facts are yours, decisions are theirs](../../principles/facts-are-yours-decisions-are-theirs.md)).

## 2. Group the rules into stories

- **One outcome per story.** Group the planned rules by the change they make for one person. If a story's "so that" needs an "and", it's two stories, unless neither half is any use without the other.
- **Each story is useful once it's done, on its own.** Order the files so a story never needs one with a higher number. If a story can't be done before another, say so in one line under its Open questions.
- **Built rules get no story.** List them in your reply as already built.
- **Default to less** ([default to less](../../principles/default-to-less.md)). Write the fewest stories that keep one outcome each. Write no story, rule or check for anything the spec doesn't have.

## 3. Write each story

Copy [references/story-template.md](references/story-template.md) to `.dashworthy/plan/<folder>/stories/<NN>-<slug>.md`: `01-text-when-ready.md`, `02-note-when-no-text.md` and so on, numbered in the order they can be done. Then fill it:

**The statement.** "As a ‹role›, I want ‹what›, so that ‹why›." The "so that" is the outcome, and it follows these rules:

1. It's a change for a person, not something we build. Write "so that I know my bike is ready without phoning", not "so that SMS is integrated".
2. The role is a person or group from the spec's "Who it affects".
3. It can be observed: someone could watch it happen in the app, or check it afterwards.
4. It traces to the spec's "With this change" or its rules.
5. It's true once this story is done, without waiting for a later one.

**Rules.** The spec rules this story delivers, copied word for word, with their numbers. Keep "(planned)" off them here; every rule in a story is planned until the story is done. If a rule needs more detail before it can be built, put the question under Open questions. Don't add the detail yourself: the spec changes first.

**Acceptance criteria.** For each rule, at least one check that proves it, written with real values: the spec's example record, real names, amounts and dates. Include the case where it goes wrong. End each check with the rule it proves: "(rule 6)".

**Open questions.** Only the spec's Still open items that block this story, with their owners, plus anything this story raises that nobody has agreed. An owner is a person or role named in the spec or the conversation, or "Owner to name". Leave the section out when there's nothing open.

## 4. Check, then reply

Before replying, check:

- every planned rule is in exactly one story, and no built rule is in any;
- every rule is copied word for word;
- every rule has a check, and every check has real values;
- every "so that" follows the outcome rules;
- no ‹placeholder› is left.

Then reply in a few lines: each story file with its title and rule numbers, the rules already built, any rule left without a story and why, and the open questions.

## When a story is worked

When someone picks a story up:

- if it changes what's stored, run `to-data` on the story. It adds a **Data** section.
- if it changes a screen, run `to-mockups` on the story. It adds a **Screens** section.
- then hand the story to the project's implementation workflow (for example `openspec-propose` or `engineering:spec`).

## Updating

Run it again after the spec changes, and it updates the stories in place. File names stay the same. A changed rule is changed in the story that holds it. A new planned rule goes into the story whose outcome it serves, or into a new story numbered after the last. A rule marked "(removed)" in the spec comes out of its story. Say what changed.

## What this does not do

- Grill the user or settle open questions. That's `interview`.
- Write the spec. That's `to-spec`.
- Design data or draw screens. That's `to-data` and `to-mockups`, when a story is worked.
- Write implementation specs, tasks or code.

## Red flags

| Thought | Reality |
|---|---|
| "I'll tidy the rule's wording for the story." | Copy it word for word. A rule that needs changing changes in the spec first. |
| "This story needs a Data section now." | Stories are plain until they're worked. to-data adds it then. |
| "So that the feature is built." | That's an output. Write what changes for the person. |
| "Rule 2 is built, but it belongs with these." | Built rules get no story. List them as built. |
| "One big story keeps it simple." | One outcome per story. A second "and" is a second story. |
| "A check without numbers is clearer." | Use the real record, with real values, and include the failure case. |
| "They'll want a story for email too." | No story for anything the spec doesn't have. |
| "I'll suggest an answer to the open gap to speed things up." | Open items go back to the interview. to-stories doesn't answer them, even as a suggestion. |

## Principles

These come from the shared library in [`principles/`](../../principles/README.md). Open one when a decision turns on it.

- [Default to less](../../principles/default-to-less.md): the fewest stories that keep one outcome each, and nothing the spec doesn't have.
- [Interpretation is not a requirement](../../principles/interpretation-is-not-a-requirement.md): rules are copied, never extended; extra detail is a question.
- [Facts are yours, decisions are theirs](../../principles/facts-are-yours-decisions-are-theirs.md): read the code for built status and real values; open questions keep their owners.
- [Make it concrete](../../principles/make-it-concrete.md): every check uses real values.
- [Minimum viable functionality](../../principles/minimum-viable-functionality.md): each story's outcome is useful once that story is done.

## References

- [references/story-template.md](references/story-template.md): the user story.
