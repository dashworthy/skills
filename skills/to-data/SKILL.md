---
name: to-data
description: Design the data a user story or change needs, against the schema that already exists. It reuses existing tables first, then gives every new or changed table its columns with type, required or nullable, backfill and keys, real foreign keys with delete behaviour, and unique constraints, never JSON columns for structured data. Adds an ER diagram when tables, columns or foreign keys change, one record traced through (in, out, and one value wrong), and the migration order. When nothing needs to change, it says so and stops. Writes a Data section into the story being worked, or data.md in the feature's plan folder. Use when working a story that changes what's stored, or when asked to design the tables, schema or data model for a feature, even if no story exists. For removing data, use subtractive-engineering.
argument-hint: "[a story file, or the feature or change]"
---

# To data

Say this first: `Using the to-data skill for <story or change>, written to <story file or data.md path>.`

## What this guarantees

- The design starts from the real schema. Every existing table it touches is named as it is today.
- Every new or changed column has a type, required or nullable, a backfill, and a comment.
- Structured data goes in real columns and child or join tables with foreign keys, never in JSON columns, even where an existing feature does that.
- No table or column is added that an agreed rule doesn't need. When nothing needs to change, the answer is "no data change", and nothing is drawn.
- Nothing open is settled indirectly. A column comment, a default or an example that would pick an answer becomes an open question instead.
- No migration is written. The design is for the story's builder.

## 1. Find what's agreed, and what exists

- **What it must hold:** the story's rules and acceptance criteria, or, without a story, the spec's rules, the Discovery's decisions or the conversation. Only what was agreed counts ([interpretation is not a requirement](../../principles/interpretation-is-not-a-requirement.md)).
- **What exists:** read the migrations, models and schema files for every table the change touches. Note each table's columns, keys and constraints as they are now. If earlier stories already have a Data section, build on them: story 3's data starts where story 1's left off.

- **What's planned nearby:** the plan record's Planned work nearby, if there is one. A planned item that will store something in the same tables (a second currency, a history of changes, another owner) is a reason not to close that door, never a reason to build for it now.

Look these facts up rather than asking about them ([facts are yours, decisions are theirs](../../principles/facts-are-yours-decisions-are-theirs.md)).

## 2. Design the smallest change

Work in this order, and stop at the first step that settles it ([default to less](../../principles/default-to-less.md)):

1. **Nothing to store.** The rules can be met from existing columns, or by working the value out. Say "No data change", name the existing columns it reads, and stop.
2. **A column more** on an existing table, when the idea belongs to that record.
3. **A new table,** only when the idea has its own identity, lifecycle or invariants, or many of them belong to one record.

For each table:

- **Columns:** name, type, required or nullable, backfill for existing rows, and a short comment. A required column added to a table with rows needs a backfill.
- **Keys:** primary key, foreign keys with their delete behaviour, and unique constraints. Use the cardinality the rule really has. Many-to-many goes through a join table.
- **States:** one way to record a stage, a status or a timestamp but not both ([make state explicit](../../principles/make-state-explicit.md)). Rule out impossible combinations in the schema where you can ([make complexity impossible](../../principles/make-complexity-impossible.md)).
- **Retention:** how long rows are kept, if the rules say. If they don't, ask under Open questions.
- **Planned work:** check the design against each planned item nearby. If it would make one harder (a type or a unique key it would have to change), say so under Open questions with the smaller fix, and don't add columns for it ([don't block planned work](../../principles/dont-block-planned-work.md)).

## 3. Write it up

**On a story:** add a `## Data` section to the story's file, after Acceptance criteria. **Without a story:** write `.dashworthy/plan/<folder>/data.md` in the feature's plan folder (the newest for this feature, or a new one dated today). Either way, it holds:

1. **Tables:** one `###` per table, marked existing and changed, or new, with a table of its columns (name, type, required or nullable, backfill, comment). Then its keys and constraints.
2. **ER diagram:** only when a table, a column or a foreign key changes. Use a mermaid `erDiagram` with the changed tables and every existing table they point at, or that points at them. Label each line with its cardinality. Leave the section out entirely when nothing in the model changes.
3. **One record through it:** a realistic record going in, what's stored, and the same input with one value wrong, with what happens to it. Use the story's or the spec's real example values ([make it concrete](../../principles/make-it-concrete.md)).
4. **Migration order:** the steps in order, with each backfill, and any step that can't be undone last and named as such ([match care to reversibility](../../principles/match-care-to-reversibility.md)).
5. **Open questions:** anything the design needs that nobody agreed, such as whether an end date is included, what happens on delete, or how long rows are kept. Each has its owner. Nothing else in the section answers it.

If `.dashworthy/.gitignore` is missing, create it with the content below. Never overwrite it.

```
# Run output from dashworthy skills. Plans and shakedown feature files are kept.
document/
shakedown/*/
!shakedown/features/
```

## 4. Reply

In a few lines: where it's written, the tables added or changed (or "no data change"), the steps that can't be undone, and the open questions.

## What this does not do

- Write migrations, models or code. That's the story's implementation.
- Decide what the rules should be. A gap in the rules is an open question.
- Remove existing data or tables. That's `subtractive-engineering`.

## Red flags

| Thought | Reality |
|---|---|
| "A JSON column keeps this simple." | Real columns and child tables, always. |
| "A new table is cleaner." | A column on an existing record comes first. A table needs its own identity, lifecycle or invariants. |
| "I'll draw the ER diagram anyway." | Only when the model changes. Otherwise say "no data change". |
| "The comment can say it's the last paused day." | That settles an open question. Ask it instead. |
| "It's nullable, so it needs no backfill." | Say so explicitly, and say what null means. |
| "The `down()` makes it reversible." | A dropped column's data doesn't come back. Name the one-way steps. |
| "Status and a timestamp, to be safe." | One way to record a stage. |

## Principles

These come from the shared library in [`principles/`](../../principles/README.md). Open one when a decision turns on it.

- [Default to less](../../principles/default-to-less.md): no data change, then a column, then a table.
- [Existing capability wins](../../principles/existing-capability-wins.md): the existing schema first.
- [Reduce the state space](../../principles/reduce-state-space.md), [make state explicit](../../principles/make-state-explicit.md) and [make complexity impossible](../../principles/make-complexity-impossible.md): one way to record a stage, with impossible combinations ruled out in the schema.
- [Match care to reversibility](../../principles/match-care-to-reversibility.md): the schema is a one-way door, so its irreversible steps go last and are named.
- [Don't block planned work](../../principles/dont-block-planned-work.md): the design doesn't close a door a planned item needs, and adds nothing for it.
- [Facts are yours, decisions are theirs](../../principles/facts-are-yours-decisions-are-theirs.md): read the schema; ask what nobody agreed.
- [Make it concrete](../../principles/make-it-concrete.md): one real record traced through.
