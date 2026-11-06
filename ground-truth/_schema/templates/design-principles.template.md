---
id: 04-design-principles
title: "Design principles"
part: "04-engineering-context"
type: engineering-context
kind: context
owner: "Design — <name>"             # Design owns this artifact and validates it (first-party — no Operator second approval)
status: draft                        # draft → in-review → approved, validated by its owner (validate.mjs / the Explorer)
confidence: medium
sources:
  - "<design system doc, Figma page or call> (<date>) — where these rules were stated"
updated: <yyyy-mm-dd>
last_validated: "pending"
validated_by: "pending"
applies_to: ["*"]                    # "*" = every surface. prime.mjs places this artifact in EVERY story's brief (whole, or a protected pointer); design-qa reads it before every review.
related: []
tags: ["design", "principles"]
---

# Design principles

> **What this is.** Eight to twelve product-level rules that transcend any one screen — the things a
> builder and a design reviewer apply everywhere, whatever the frame shows. Durable prose: it points at
> nothing that can move, so it cannot rot the way a frame reference does.
>
> **Nobody has to start this file.** The agent that writes Ground Truth creates it from this template
> the first time a design RULE appears, and sorts every design item on its own: a rule for every screen
> comes here, a choice about one screen goes to `07-decision-log` with `domain: design` (the
> `ground-truth` skill, *A design rule is not a design decision*).
>
> **Writing rules** (ASD-STE100, see rootshift #231): one sentence per principle, twenty words or fewer,
> one idea; then ONE concrete example. Same word for the same idea throughout. No idioms, no jargon.
> A principle is a product rule ("destructive actions are never the default focus"), never a token or a
> component name — those live in the design system in code and in the frame.
>
> **Anchors are stable.** `### P3 — …` is what a design-qa finding cites (`04-design-principles#P3`) and
> what a builder reads back. Renumbering is a change to every citation: add at the end, retire in place
> ("P4 — retired <date>, see P9"), never reuse a number.
>
> **Changing a principle that shipped work already follows** is handled like any change to shipped work:
> the evolution loop writes a NEW story (or a decision, when the built behaviour is the one to keep) —
> never a silent edit here plus a reopened story.

### P1 — <rule, one sentence>
Example: <one concrete case — a screen, a state, a control — where the rule decides the design>.

### P2 — <rule, one sentence>
Example: <…>.

### P3 — <rule, one sentence>
Example: <…>.

<!-- add P4 … P12 as needed; retire in place, never reuse a number -->
