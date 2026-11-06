---
id: 04-<slug>                       # e.g. 04-payments-provider · for a flow: 04-flow-<slug>
title: "<what this is, in a line>"
part: "04-engineering-context"
type: engineering-context
kind: context                       # context = technical background (default) · flow = the SEQUENCE of one operation across systems (see below)
owner: "<role — person>"
status: draft                       # draft while incomplete → in-review → approved. Same lifecycle as every artifact; validate.mjs reviews it.
confidence: medium
sources:
  - "<file or transcript> (<date>) — where this comes from"
updated: <yyyy-mm-dd>
last_validated: "pending"
validated_by: "pending"
applies_to: ["<surface or repo>"]   # what this context is about — prime.mjs hands this artifact to any story sharing a surface
related: []
tags: []
# --- flow only (kind: flow) ---
# realizes: ["03-us-<id>", ...]     # the stories this sequence is realized by. THE edge that gets a flow into a story's brief regardless of applies_to.
# touches:  ["04-<id>", "05-<id>"]  # optional: the technical canon this sequence depends on. check.mjs verifies each resolves.
---

# <title>

> **What this part is.** The technical canon: constraints, conventions, integration shape and known
> pitfalls that a builder needs and that no single story can carry. It is the layer that used to be
> prose — real content, no contract — and it now has the same template, lifecycle and checker as every
> other artifact. It reaches the builder through `prime.mjs`, matched by `applies_to`.
>
> **Why `kind` and not a new type.** A sequence across systems is a different thing from background
> context and deserves its own file and its own ID — but not its own type. `decision` already tells
> `open` from `recorded` with `kind`; this part tells `context` from `flow` the same way. One thing to
> learn, not two.

## Overview

<!-- What this covers and why a builder needs it. Two or three sentences. -->

## Engineering constraints

<!-- The non-negotiables: versions, protocols, limits, conventions this code must respect. One per line. -->

## Notes for engineering

<!-- What is easy to get wrong here, and the shape that has worked. -->

## Open questions

<!-- Anything unresolved. Each one that BLOCKS a build becomes a decision (07-) with kind: open — do not leave it here as prose. -->

## Sources & traceability

<!-- Which source says what. Cite the excerpt in sources/kept/ when the quote is load-bearing. -->

---

<!-- ═══════════════════════════════════════════════════════════════════════════════════════════════
     kind: flow — replace the sections above with these. A flow is ONE operation, end to end.
     ═══════════════════════════════════════════════════════════════════════════════════════════════

# <nn> · <the operation, in a line>

> **A flow is the sequence, not the story.** The story owns who may do what (its Actors & permissions
> table), the preconditions, and the verifiable criterion for each branch. The flow owns the ORDER —
> who acts, on which system, one step after another — and which branches exist. It is approved by the
> stakeholder who knows how the operation actually runs. `realizes:` names the stories; without at least
> one, an approved flow is documentation nobody builds toward, and `check` says so.

## Sequence

One line per step: **actor · what they do · system** — and the data or error when it matters. A step
is a new line when the actor or the system changes; two actions by the same actor on the same system
are one step. Same ordinal with a letter (3a, 3b) means the steps START TOGETHER; say whether the flow
waits for each. This is guidance for a human, not a grammar for a parser: `check` verifies the shape
(a numbered list, an actor and a system per line), never the cut.

1. customer · confirms the cart · orders API · items, total · cart expired → 409
2. API · reserves stock · ERP · sku, qty · no stock → 409
3a. API · charges · payment gateway · token · declined → retry — blocks
3b. API · triggers anti-fraud · risk service · profile · timeout 2s → continue — does not block
4. customer · sees the confirmation · web · order number

## Alternatives and errors

<!-- Every branch that leaves the happy path, as a line: where it forks, what happens, where it rejoins or ends. -->

## Risks

<!-- What the stakeholder should worry about in this sequence. A line without a system is a business rule and belongs here, not in the sequence. -->

## Sources & traceability

<!-- The conversation or document this sequence was confirmed against. -->
-->
