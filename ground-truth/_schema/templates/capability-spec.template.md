---
id: <part>-capability-<slug>
title: "Capability: <name>"   # the name, without "Capability: " and without a leading [Tag] such as [Manufacturing], is at most 60 characters; scope goes in the body, not the title
part: "03-capability-specs"
type: capability-spec
owner: "<role — person>"
status: draft
confidence: medium
sources: []
updated: 2026-06-22
last_validated: "pending"
validated_by: "pending"
applies_to: ["<surface-a>"]
related: []
tags: []
tier: "<C1|C2|C3|C4|C5>"   # C1 one known pattern · C2 a rule of ours decides something · C3 an external system is the source of truth or does what we promise
                           # · C4 this capability owns a probabilistic judgment · C5 it performs an act that leaves our custody, or is a bet nobody knows can be done
size: "<S|L>"              # S = a few actions, one information surface, one or two roles · L = many actions, several
                           # roles or surfaces. Count actions/roles/surfaces — not screens, not effort, not stories: how
                           # many stories this decomposes into is how it is sliced, never its size. tier × size = the CLASS (e.g. C2-S).
                           # DELIBERATELY INVALID until you choose: a copied template must fail the class check, not
                           # inherit a default nobody judged (docs/classifying-capabilities.md). C5-L is not a class: slice it.
# capability_outcome: "<measure>: <baseline> → <target> by <when>; stop below <threshold>"   # OPTIONAL, absent = today:
#                          the measure this capability exists to move. `; stop below <threshold>` is optional and RECOMMENDED: the
#                          evidence that would make us stop investing, written before the build, while nobody has sunk cost —
#                          without it check.mjs and dev-readiness report one [stop-threshold] line, never a block (#1021).
#                          Operator-approved (it adds content); `pending` = owed, not known yet. From a source, or an open question.
#                          Left out of gt_hash (it says WHY, not WHAT is built); no build verdict reads it. REPORTED only (#1027):
#                          the release-complete line lists it, and a release with no live story that `measures:` this
#                          capability is named by check.mjs on a model that adopted the product layer.
---

# Capability: <name>
<!-- Writing style, a recommendation (ASD-STE100): short sentences (~20 words) · one idea per sentence · simple tenses · the same word for the same idea · no idioms or jargon · short paragraphs (~6 sentences) · state the rule, then ONE concrete example. Nothing checks or blocks on this. A capability says WHAT and WHY in business language; how, edge cases, permissions and data live in its user stories. -->

> **Human-facing** unit of *value* — the "what & why" stakeholders validate. The executable detail
> lives in the **user stories** linked below (agent-facing).

## Purpose
The business outcome and why it matters. One paragraph.[^1]

## Actors
Who/what this serves (incl. any agents).

## Outcomes / success
<!-- A behaviour the capability must always show is an INVARIANT, not an outcome: write it under
     *Capability-level acceptance*, where the stories satisfy it. The measurable change this capability exists to
     make goes in `capability_outcome:` — one line, from a source, ending (recommended) with the stop threshold below
     which we would stop investing. Here: why that change matters to the business and the user, in a sentence or two.
     The story that makes the measure readable names this capability with `measures:`, in the release that ships it. -->

## Scope
**In:** … **Out:** … (name the capability that owns each hard part this one touches but does not own)

## Viability
<!-- OPTIONAL. Written only when a source states it; delete the section when it does not apply — never leave it
     blank. One line each, from a source; a concern a source raises but does not settle is an open decision: what
     would stop this capability being allowed or sustainable even if it works. It is capability text,
     so it reaches the builder brief of every story here and is part of the capability's gt_hash.
     On a model that adopted the product layer (it holds a `kind: journey` artifact, or a capability carries
     `capability_outcome`), dev-readiness and check.mjs REPORT a capability whose section is absent, empty or not
     approved — one line, never a block. There, keep the section and write `N/A — <why>` on a line that does not
     apply. **Approved by:** is the one line no agent writes: the accountable person writes their own name and the
     date once they have judged the lines above. -->
- **Legal:** …
- **Compliance:** …
- **Privacy:** …
- **Cost to serve:** …
- **Supportability:** …
- **Owner:** <the person accountable for this judgment — approval stays `validated_by` + the Operator-Approved trailer>
- **Approved by:** pending   <!-- the person who approved this judgment, with the date — written by that person, never by an agent -->

## Classification
<!-- Three sentences, so a reader can confirm the class without asking you (docs/classifying-capabilities.md):
     the statement that makes the tier true ("C3 because <system> is the source of truth for <what>"), the
     neighbouring tier it is NOT and why ("not C4: the model is the vendor's; we handle its output
     deterministically"), and the size by actions / roles / information surfaces. Then the two-sided test (the same
     doc, § Small, whole features): what a person can do when it is done, and each open item inside with whether it
     is settled. A capability that fails it is sliced before it is planned. -->
<tier>-<size> because …
Whole feature: … · Undecided inside: none

## Capability-level acceptance
Satisfied by the sum of the user stories below.
- [ ] …

## User stories (agent-facing)

> **Story-coverage rule (strict).** Every story named here is either **fully specced** — a link to
> its `us-*.md` artifact (acceptance criteria + evals) — or explicitly
> **`deferred — blocked by <OQ-n | Decision nnnn>`** with a real, named blocker. "Later", "future",
> or a bare title is not a valid state: if nothing blocks it, it must be specced. `check.mjs`
> enforces this (error once the capability is `approved`). Taken together, the stories cover the
> capability, and each behaviour the evidence describes is its own story — however many that makes.

- [ ] [<CODE>-1 — <title>](03-us-<slug>.md)
- [ ] [<CODE>-2 — <title>](03-us-<slug>.md)

> File and id convention, stated because a field engagement had to reverse-engineer it: a capability is
> `03-capability-<slug>` in a file named after its slug; a story is `03-us-<slug>` in `03-us-<slug>.md`.
> Ids are conventions, not checker-enforced patterns — what IS enforced is that every reference resolves
> (`related`, `capability`, `supersedes`), so the one hard rule is: be consistent within a Ground Truth,
> and never invent a second scheme mid-project.
- [ ] US-3 — <title> — deferred — blocked by OQ-<n>

## Evals
How we know the capability works (links to `06-eval-suite`). Each acceptance criterion is proven by an
integration or e2e eval against real boundaries; a unit-only proof does not count (`docs/engineering-baseline.md`).

## Open questions / human gates
## Sources & traceability
<!-- WHERE A CITATION GOES (#1013): the body says what is true now, and each citation is a Markdown footnote defined
     here. The sentence carries the marker after its stop — `A refund never exceeds the order total.[^2]` — and the
     definition is one line below: `[^2]: 07-decision-<nnnn>-<slug> (client call <yyyy-mm-dd>)`. Labels are unique; one
     line per definition. GitHub and the Explorer render it, and check, gt-gate and the builder brief read it exactly as
     a citation in the sentence. A citation already written in the sentence stays valid until a writer next edits the artifact, which moves it here
     first, in a commit of its own (`migrate.mjs --relocate-citations <id>`, #1015). The
     one reference that stays on its line is a `blocked by <OQ-n | Decision nnnn>` deferral under User stories — it is
     state, not a citation. Below the definitions: what evidence the spec drew from and what it left open. -->
[^1]: <source — interview: <role>, <date> · doc: <system> — <page> (<month year>) · 07-decision-<nnnn>-<slug>>
