# Avoid complexity displacement

> A simplification only counts if total complexity, for the system and its customers, goes down.

## Why

Removing backend code by creating manual customer work, support load, operational chores, hidden data syncing or fragile frontend logic isn't a win. It moves the cost somewhere it's harder to see.

## Ask

- Where does the removed complexity go?
- Who does the work now?
- Do support, operations, security or data quality get harder?
- Did total lifetime cost fall, or did it just move?

## Where to look

Features replaced by "the customer can do it in a spreadsheet"; logic moved into the client; a homegrown subsystem replaced by a vendor with its own integration, outages and contract; denormalized copies that now need syncing.

## Guardrail

Count customer effort, support load, operational risk and any new boundary explicitly, next to the code removed. Fewer lines isn't less complexity: a compact but opaque version is harder to change, not simpler. Never remove validation, authorization, error handling, observability, accessibility or data protection in the name of minimalism.

## Done well

The complexity that left the code didn't reappear anywhere else, or what reappeared is named and smaller.
