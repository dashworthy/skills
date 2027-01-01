# <Component> proposal

> The decision in two lines: new component, change or adoption; which layer it's in; and why.

## Shape and layer

"A *shape* for *this job*", and the layer.

## What exists

What the project and the base library already have, with evidence (file:line, or the library's catalogue entry).

## Anatomy

| Part | Element | Slot | Optional | Holds |
|---|---|---|---|---|

A text sketch of the nesting.

## Interface

For each part: the native element, pass-through, class merging, refs, slot and state attributes, and polymorphism. Then the props that aren't native attributes:

| Prop | Type | Default | Why |
|---|---|---|---|

## Variants

| Axis | Value | Default | Used by |
|---|---|---|---|

## Tokens

| Part | Tokens |
|---|---|

New token pairs, with light and dark values. Stated exceptions.

## Behavior

The primitive, the part each of ours wraps, what it provides, and any behaviour we build (with its keyboard map and tests).

## What it needs

Packages, components, tokens, helpers, files and targets, and the registry entry.

## Usage

The smallest use, then real uses rewritten on the component.

## Migration

What it replaces, by file:line, and whether each caller moves in this change.

## Decisions

| Question | Answer | Settled by |
|---|---|---|

## Principles check

| Principle | How it's met |
|---|---|
