# Defaults over configuration

> Choose one good default unless a real use case needs another option.

## Why

Every setting is a product surface and a test matrix. A good default removes a decision for everyone and a combination for the team.

## Ask

- Can the system choose this itself?
- Does one default cover nearly every real case?
- Is the setting used often enough to justify it?
- Could a written convention replace runtime configuration?
- Am I about to ask the user to choose something a sensible default settles? Use the default, say which one you used, and let them change it.

## Where to look

Settings pages; environment variables; per-user and per-account preferences; config keys with one value across every install; options nobody has changed from the default.

## Guardrail

Keep configuration where customers' situations really differ, or where any single default would do real harm.

## Done well

Fewer settings, and nobody asked for the removed ones back.
