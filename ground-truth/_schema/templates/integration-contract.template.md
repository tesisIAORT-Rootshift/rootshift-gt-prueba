---
id: 05-<slug>                       # e.g. 05-erp-stock-reservation
title: "<the integration, in a line>"
part: "05-integration-contracts"
type: integration-contract
owner: "<role — person>"
status: draft                       # draft while incomplete → in-review → approved. validate.mjs reviews it like every artifact.
confidence: medium
sources:
  - "<vendor doc, transcript or file> (<date>) — where this contract comes from"
updated: <yyyy-mm-dd>
last_validated: "pending"
validated_by: "pending"
applies_to: ["<surface or repo>"]   # prime.mjs hands this contract to any story sharing a surface — it is what the code is written AGAINST
related: []
tags: []
---

# <title>

> **What this part is.** The contract between this system and one it talks to: what crosses the
> boundary, in which direction, who owns the truth when the two disagree, and what happens when the far
> side does not answer. Before this template existed, this part of the Ground Truth was never assembled into the builder
> brief — a story integrating against a contract was built by an agent that had never seen it. It now
> reaches the builder above insights and above engineering-context in keep-priority, because losing a
> design note is a thinner brief and losing the contract is a wrong build.

## Purpose

<!-- What this integration is for, in the business's words. Two sentences. -->

## Interface points

<!-- Each place the two systems touch: endpoint / event / file / queue — direction, payload shape, auth. One per line. -->

## Ownership of truth

<!-- For each piece of data that lives on both sides: which system is canonical, and what the other one does when they disagree. -->

## Failure behaviour

<!-- Timeouts, retries, idempotency, what the user sees when the far side is down. This section is where most escaped defects come from — do not leave it thin. -->

## Open questions

<!-- Anything unresolved. Each one that BLOCKS a build becomes a decision (07-) with kind: open — do not leave it here as prose. -->

## Sources & traceability

<!-- Which vendor doc, call or excerpt says what. Cite sources/kept/ when the quote is load-bearing. -->
