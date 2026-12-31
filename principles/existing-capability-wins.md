# Existing capability wins

> Before you write something or add a dependency, prove the project doesn't already have it.

## Why

Code that does what the app, its framework or an installed package already does is a second implementation to maintain. Behavior drifts between the two copies, and bugs get fixed in one of them only. The capability usually exists already, sometimes under a name the task didn't use. A new dependency is a lifetime obligation too: upgrades, security advisories, licenses and everything it pulls in.

## Ask

Look in this order, and don't skip ahead:

1. **The app:** existing services, helpers, components, traits, queries and workflows that do this or most of it.
2. **The framework and the packages already installed**, at the versions in the lockfile. Caching, queues, events, validation, authorization, HTTP clients, retries, serialization, scheduling and file storage are usually covered.
3. **The framework's official ecosystem packages**, checked for compatibility.
4. **Third-party packages the project or the organization already uses and approves.**
5. **A new dependency**, only after the first four fall short.
6. **Custom code**, only when nothing above meets the real requirement at an acceptable cost.

At each level, ask:

- Did I search by behavior, not only by the word in the ticket?
- Does this method or option exist in the version actually installed?
- Is the gap real, or is the API just unfamiliar, or does it need a little configuration or a small adapter?

## Where to look

- New helpers and utility modules.
- Hand-rolled retries, caches, HTTP clients and date or money handling.
- A second package doing what an installed one already does.
- A wrapper whose only job is to rename another API.
- A fresh "service" beside an existing one with the same job.
- Code a framework feature has replaced since the code was written.

## Guardrail

- Use the supported public API of what exists. Don't couple to its undocumented internals just to avoid a dependency.
- Don't upgrade or swap dependencies as a side effect. That is a separate decision with its own risk.
- A new dependency passes only when all of these are written down:
  - the exact unmet requirement;
  - what was checked at each higher level, and why each falls short;
  - the package's maintenance, license, security and transitive cost.
- If any of that is unproven, the dependency doesn't go in.

## Done well

The change reuses, extends or composes what was already there. Any new dependency or custom code comes with the record of what was searched and why each existing option fell short. "It's missing" is never said without showing the search.
