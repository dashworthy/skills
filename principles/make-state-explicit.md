# Make state explicit

> When something has a fixed set of states and only some moves between them are allowed, write those states and moves down in one place.

## Why

A state machine is implicit when its states and rules live in `if` chains, nullable timestamps, pairs of booleans and string comparisons spread across many files. Users see the bugs: a button that does nothing, a record that's "retired" and "editable" at once, a spinner that never stops. Developers have to read every file to learn one rule, and an agent copies the one check it found and misses the rest. Written down in one place, the states and moves can be read, tested and enforced, and a new state can't be added without saying where it may go.

## Ask

- Which kind is it?
  - A **classification**, such as a kind, provider or category that never changes or can change freely with no consequences, isn't a machine. Leave it alone.
  - A **free toggle**, which has two states, either move allowed and no side effects, only needs a type and a label.
  - A **machine** has some moves that are forbidden, have side effects or are final. Make it fully explicit.
  - A **hidden machine** has no single field that holds the state. It is worked out from timestamps, flags or related rows. It's the most valuable kind to fix and the riskiest.
- Are the states one named type that every layer uses (a backed enum, a sealed type, a union of literals), or raw strings repeated across layers?
- Are the allowed moves data (a table of from → to beside the states), with an exhaustive match so that a new state fails the type check until it has a row?
- Does every write go through one guard named with a domain verb (`void`, `publish`, `retire`)? Does the guard refuse a bad move with a message that names the from-state, the to-state and the reason?
- Does the guard read the current state under a lock or with a compare-and-set, in the same transaction as the write? Otherwise two requests can race past it.
- Does the server send the state, its label and the moves this user may make now, so that no screen or caller works the rules out again?
- In the UI, are a component's modes one tagged union moved by named events, with each mode's own data (the record being edited, the node being dragged) inside its variant? Or are they flags that can be true together?

## Where to look

- **Stored state:** status, state, stage, phase, step and mode columns and enums. Also `*Kind` and `*Type` fields that change over time.
- **Hidden state:** nullable timestamps that mark a stage. Pairs such as `sent_at` with `paid_at` make several states, and some of those pairs should be impossible. Also look at:
  - booleans that combine into a mode;
  - named queries such as `active`, `pending` or `stale` that overlap or leave gaps;
  - a soft-delete marker next to a status;
  - a lock row or a pending approval that stands for a state;
  - retry counters that decide what happens next.
- **Moves:** every place that writes the field, including handlers, jobs, model hooks and bulk updates, and whether each one checks the state it starts from.
- **Rules repeated:** permission checks, validation and serialization that each test the status their own way.
- **Time and the outside world:**
  - states the clock changes with no write, such as `expires_at`, `last_seen_at`, heartbeats and holds;
  - webhook statuses copied onto a local record, which can arrive twice or out of order;
  - lifecycles of jobs, locks and imports.
- **The client:**
  - loading, saving and error flags;
  - a dialog flag with a target id;
  - wizard step numbers;
  - editor and canvas modes;
  - server statuses compared as strings to decide which buttons show;
  - hand-written types that copy a server enum and can drift from it.

The gaps worth fixing are:

- impossible states that can be reached;
- writes that skip any guard;
- one rule repeated in several places, or on both the client and the server;
- states that aren't final but have no way out;
- states with no label or view;
- races;
- refusals with no message;
- two lists of the states that differ.

## Guardrail

- Not every enum is a machine. A transition table on a classification only adds noise.
- Pin today's behavior with tests before you change it.
- Keep stored values: enum backing values must equal the strings already in the database, payloads, URLs and client types.
- For a hidden machine, first add one function that derives the state from the fields and move every reader onto it. Moving to a stored status is a separate change with a data migration, and the user decides it.
- Close only the moves that should never have been possible, and say which ones you closed.
- Build on any status helper, history table or guard the app already has. Use a state machine library only if the app already has one or the user agrees, because the language's own enums and unions cover almost every case.
- Don't wrap state that a library already tracks, such as a form's submitting state or a request hook's loading state, in a second machine.

## Done well

Each real machine has:

- one named set of states;
- its moves as data beside them;
- predicates such as `isOpen()` on the type, not rebuilt at call sites;
- one guard that every write goes through;
- one table-driven test with a row per state, which is a deliberate second copy of the table;
- a test per write path showing that a forbidden move is refused and leaves the state unchanged;
- a response that lists the moves allowed now.

Clients show only the moves the server says are allowed. An agent searching for the column lands in one file and can read the rules without tracing a branch.

```
type InvoiceStatus = Draft | Sent | Paid | Void          // stored as 'draft', 'sent', 'paid', 'void'

InvoiceStatus.next():  exhaustive match self
    Draft      -> [Sent, Void]
    Sent       -> [Paid, Void]
    Paid, Void -> []                                       // final

voidInvoice(id, actor, reason):  in one transaction
    invoice = load id, locked for update
    if not invoice.status.next() contains Void:
        refuse "INV-12 is already paid, so it can't be voided."
    invoice.status = Void; record history; side effects after commit
```
