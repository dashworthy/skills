# Finding implicit state machines

The signals below find candidates. A hit is not yet a machine. Classify each one using step 2 of SKILL.md.

The searches are plain `grep -rnE` patterns over words that mean the same thing in any stack. Point them at the folders step 0 found: where the schema or migrations live, where the server code lives, and where the client code lives. Then add the idioms your stack uses for the same idea. For example, a stored column might be declared as a migration call, an annotation, a schema file or a class field. Find out which, and search for that too.

## Contents

- Stored state
- Hidden state (worked out from other fields)
- Where moves happen
- Rules that depend on state
- Jobs, integrations and time
- Client and UI state
- Gaps to record

## Stored state

Fields and types that hold a state directly:

```bash
grep -rnE "\b(status|state|stage|phase|step|mode|outcome|result)\b" <schema dirs>
grep -rnE "\b(enum|type|class)\s+[A-Z][A-Za-z]*(Status|State|Stage|Phase|Step|Mode|Outcome)\b" <code dirs>
```

Look at each enum or union. Some hold a state but are named as a kind (`*Kind`, `*Type`). If an event's "kind" says that something moved, the list of kinds hints at the transitions.

## Hidden state (worked out from other fields)

Nullable timestamps and booleans often add up to a state that nothing names:

```bash
grep -rnE "\b[a-z_]+_(at|on)\b" <schema dirs> | grep -iE "null"
grep -rnE "\b(is|has|was|can)_[a-z_]+\b|\b(is|has|was|can)[A-Z][a-zA-Z]+\b" <schema dirs> <code dirs>
grep -rnE "(is|not) null|isnull|== null|=== null|!= null|!== null|\bnil\b|\bNone\b" <code dirs> | grep -E "_at\b|At\b"
grep -rnE "\b(active|pending|open|closed|stale|archived|deleted|trashed|draft|published)\b\s*\(" <code dirs>
```

Look for these:

- Pairs such as `started_at` and `finished_at`, `sent_at` and `paid_at`, or `published_at` and `archived_at`. Each combination of null and not null is a state, and some of those combinations should be impossible.
- Named queries or filters such as `active`, `pending`, `open` and `stale`. Each one defines a state. Two that overlap, or that leave a gap between them, mean the state was never written down.
- A soft-delete marker alongside a status field: "retired" and "deleted" may be the same state stored twice.
- A related record that stands for a state, such as a lock row, a latest run or a pending approval.
- Counters such as `attempts` and `retries` used to decide what comes next.

## Where moves happen

Writes show the transitions, and the places that write without a guard:

```bash
grep -rnE "\b(status|state|stage|phase)\b['\"]?\s*(=|:|=>)\s*[^=]" <code dirs>
grep -rnE "\b[a-z_]+_at\b['\"]?\s*(=|:|=>)\s*[^=]" <code dirs>
grep -rnE "\b(status|state|stage|phase)\b.{0,12}(==|!=|===|!==)\s*['\"]" <code dirs>
grep -rnE "(switch|match|case|when|in|includes|contains).{0,20}\b(status|state|stage|phase)\b" <code dirs>
```

For every write, record where it happens (a request handler, a service, a background job, a data-layer hook or callback, a seed or fixture), what the state was before, and whether anything checks that.

## Rules that depend on state

These are the same rules repeated in other places, which the guard should own or feed:

- Permission and authorization checks that look at a status.
- Validation that depends on a status, such as fields that are required or forbidden only in some states.
- Serialization that hides or shows fields by status.
- Feature flags or settings that act as a mode.

```bash
grep -rnlE "\b(status|state)\b" <code dirs> | grep -iE "polic|permission|abilit|authori|guard|rule|validat|schema|serializ|resource|presenter"
```

If a permission check, a validator and a request handler each check "not retired" in their own way, record that as a gap: one rule repeated in three places.

## Jobs, integrations and time

- Background jobs: retries, backoff, re-queueing, failure handlers, batches, chains and uniqueness locks. Each job has a lifecycle, and a job that records its progress on a record is moving a machine.
- Webhooks and external systems: a payload's `status`, `action` or `event` mirrored onto a local record. Check for events that arrive out of order or twice, and for states the external system has that the app doesn't.
- Event logs and event types: a list of events often describes the transitions of a machine that is stored somewhere else.
- Time-based states: `expires_at`, `last_seen_at`, `held_until`, a TTL or a heartbeat. The state changes with no write at all, because the clock moves it. Record the predicate that decides it ("stale when last seen over N minutes ago") and every place that repeats it.
- Locks and holds: free, held, expired, taken over. Check what happens when two people race for one.

## Client and UI state

Several flags that together make one mode:

```bash
grep -rnE "\b(is|has|show|open)[A-Z][a-zA-Z]*\b.{0,30}\b(true|false)\b" <client dirs>
grep -rnE "\b(loading|saving|submitting|pending|error|failed|success|done)\b" <client dirs>
grep -rnE "\b(status|state|mode|step|phase)\b.{0,12}(==|!=|===|!==)\s*['\"]" <client dirs>
grep -rnE "\b(reducer|dispatch|machine|transition)\b" <client dirs>
```

Look for these:

- A loading flag beside an error and a result, or a saving flag beside a saved flag and a save error. If flags can be set at once when they shouldn't be, they form one machine.
- An editor or canvas with modes such as viewing, editing, dragging, connecting, selecting, read-only, locked by someone else, or holding a draft with unsaved changes.
- Wizards and steppers driven by a `step` number.
- A dialog flag plus a target id (`open` plus `editingId`). A dialog open with no target is an impossible state.
- Optimistic updates, polling, and live connections (connected, reconnecting, offline).
- Server statuses compared as strings in the UI to decide which buttons to show. That is a rule copied from the server, so record it under the server's machine.
- Hand-written client types that copy a server enum. They are the other end of one machine, and they can drift apart from it.

## Gaps to record

For each candidate, note which of these apply. They drive the ranking.

- **Impossible state can be reached**: two flags or timestamps can hold values together that mean nothing.
- **Unguarded write**: a write that never checks the current state.
- **Rule repeated**: the same allowed-move rule appears in more than one place, or appears on both the client and the server.
- **Dead end**: a state that isn't final but has no way forward or out.
- **Unnamed state**: a state with no label, colour or view, so users see nothing or see a raw value.
- **Race**: the state is read outside the lock or transaction that writes it.
- **Silent refusal**: a forbidden move fails without a message, or with one that doesn't say what state the thing is in.
- **Drift**: two copies of the list of states (server and client, or two enums) that already differ, or that could.
