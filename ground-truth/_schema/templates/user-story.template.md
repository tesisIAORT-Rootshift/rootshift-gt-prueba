---
id: <part>-us-<slug>
title: "<CODE>-<n> · <short story title>"   # CODE = the capability's short uppercase code; <n> is the next free number, never a letter suffix; the name after the id is one clause of at most 100 characters, the criteria go in the body
part: "03-capability-specs"
type: user-story
owner: "<role — person>"
status: draft              # ONLY while incomplete. A story that has everything it needs is DONE, not draft —
                           # it approves with its capability (the review unit), never one by one. `in-review` on a
                           # story means one thing only: it rests on a named OPEN decision. Be assertive: `draft`
                           # left on finished work turns the gate into 100 lines that all say "approve me", and a
                           # reader who skims those skims the real hole too.
delivery_status: backlog   # build progress: backlog | in-progress | in-review | merged (QA has not passed it) | shipped
confidence: medium
sources: []                # optional on a story: it rests on its capability's sources. Cite here only what THIS story adds.
updated: 2026-06-22
last_validated: "pending"
validated_by: "pending"
applies_to: ["<surface-a>"]
capability: <part>-capability-<slug>   # the parent capability
design_frames: []                 # REQUIRED on a project that uses design (a `design:` source, or any story
                                   # naming a frame); left `[]` or absent there, the story is not dev-ready
                                   # (`design-undeclared`). Three answers: `["<frame name>"]` = the frames, by
                                   # NAME (never node ids) — design-qa resolves them; `pending` (bare string) =
                                   # a frame is owed and does not exist yet — not dev-ready until it does, and
                                   # the builder gets it as a recorded hole, never a stop; `none` = this story
                                   # has no UI. On a project with no design, omit it.
supersedes: []                     # OPTIONAL: the stories this one REPLACES — its ticket is taken over, never duplicated
part_of: []                        # OPTIONAL: the story this is a granular PIECE of — a sub-task of its ticket, never a sibling
depends_on: []                     # OPTIONAL, default none: the stories that must merge first (or decisions that must be made) —
                                   # the build order; merged is enough to build on, and this story ships only once they all
                                   # ship (#1777). A split (split-story.mjs, #1711) fills it: contract → back and front.
# commitment: promise              # OPTIONAL: probe | bet | promise. Absent = promise (today's meaning). A HUMAN sets it — never an agent.
# contract: <05-id>                # OPTIONAL: the integration contract this story PROVIDES or CALLS. Depending on an unmerged story that
                                   # names the same APPROVED contract, this one builds against the contract now (contract-first, #1708).
related: []
tags: []
follows: []                        # A STORY CREATED IN A RUN NAMES WHAT IT RELATES TO: `supersedes` / `part_of` / `follows` a story of
                                   # this capability, or `new_work: "<decision-id>"`. A decision that reshapes an existing story is an
                                   # edit to THAT story, not a new file. (The first story of a capability needs none.)
---

# User story: <title>
<!-- Writing style, a recommendation (ASD-STE100): short sentences (~20 words) · one idea per sentence · simple tenses · the same word for the same idea · no idioms or jargon · short paragraphs (~6 sentences) · state the rule, then ONE concrete example. Nothing checks or blocks on this. -->
<!-- Amendments: keep them short, as a blockquote right under the section they change, e.g.
     > **Amended <yyyy-mm-dd>** — <what changed>. Source: <citation>. Decision: <07-id or —>.
     Put the rationale in the decision rather than repeating it here. A recommendation. -->

> **Agent-facing.** This is the executable unit: an agent implements it; an *independent* eval
> verifies it. It is a communication + acceptance unit, **not** an estimate.

**As a** `<actor>` **I want** `<goal>` **so that** `<benefit>`.

**Demonstrates:** `<what someone can be shown working when this ships>`
<!-- One line, and it is what makes this a story rather than a piece of one: the smallest portion of the
     journey that CAN BE SHOWN WORKING. "The candidate sees the real vacancies." If it cannot be
     demonstrated on its own, it is not a story — a slice that cannot be shown until a sibling ships is
     either two stories mis-cut as one, or one story mis-cut as two. Optional line, no gate: the check is
     the demo. Measured: one field run took a whole functional area as the unit — 4,229 changed lines,
     seven readers, four rounds — and nobody had marked where the first showable thing was, so nobody
     could stop there. -->

## Actors & permissions
| Actor | Can | Cannot |
|-------|-----|--------|

## Preconditions
- …

## Acceptance criteria — scenarios (Given / When / Then)
**Scenario: <name>**
- **Given** …
- **When** …
- **Then** …

## Scenario coverage (exhaustive or explicit N/A)

> Every category below is either **checked, with ≥1 concrete Given/When/Then above that covers it**, or
> rewritten as **`N/A — <reason>`**. Silence is not an option; "N/A — the story is read-only" is.
> One happy-path scenario is a title, not a spec — `check.mjs` warns on stories past draft that keep a
> single scenario without every non-happy category explicitly N/A'd.

- [ ] Happy path(s)
- [ ] Failure & error paths (invalid input, denied, timeout, partial failure)
- [ ] Edge & boundary values (empty, zero, max, duplicates, concurrency)
- [ ] Permissions & access (per the Actors table: who CANNOT, and what they see instead)
- [ ] Data rules & validation (formats, invariants, persistence)
- [ ] Empty/zero states (first-run, no-data views)

## Implementation spec — the builder's guide (fill what the evidence supports; N/A the rest)

> Depth kills deviation. Ground the story in the code that exists, state the invariant that must
> hold, and pin exact shapes where "right" is exact. Anything no primary source confirms is an open
> decision under human gates — never a guess. **Human-written content here is load-bearing:** update
> runs MERGE these sections (refresh evidence, mark stale paths) — they never regenerate or drop
> hand-authored lines.

### Where it fits, read first-hand
<!-- The exact files this story touches and what each does TODAY — evidence you cite, not paraphrase.
     And, when the invariant below is a GUARD: every ENTRY POINT it has to hold at — each control,
     route, handler or caller that can reach the behaviour. A guard on one path is not a guard. -->
- `path/to/file.ext`: what it does today, and why this story touches it
- entry points for the invariant: `<control / route / handler>`, `<…>` — the full list, or say none apply
- `N/A — greenfield: no existing code governs this story`

### Invariant (binding)
<!-- The behavior that must hold when this ships, in 2–3 sentences, with its failure posture
     (fails closed / degrades / retries). Example: "Every callback is authenticated in every
     environment except local development; an unauthenticated callback is rejected before any
     decode or write."

     STATE THE PROPERTY, NEVER THE EDIT. "Remove the Retry button for this failure" is an edit: it
     can only be checked against what its author had in mind, and a builder that does exactly what it
     says can leave an identical submit next to it — which is what happened, and it cost three review
     rounds. "After a response we could not read, a second submit is impossible from every entry
     point" is an invariant: someone who did not write it can verify it, and it names what to look at. -->

### Reference shapes
<!-- Exact schemas, contracts, API shapes or reference snippets the implementation must match —
     fenced code blocks. `N/A — <reason>` when the story has no exact shape to pin. -->

## Definition of done
- [ ] All scenarios pass their evals · accessible (WCAG) · no placeholder content (per a business rule)
- [ ] **Someone who did not build it can be shown it working end to end**, against the real local API — not "the review panel has nothing more to say"

## Evals (each scenario → at least one)
<!-- Integration or e2e by default (docs/engineering-baseline.md): real boundaries — a real DB or container, real
     HTTP, Playwright for a user flow. A unit-only proof of a scenario does not count; a unit eval says its reason. -->
| Scenario | Eval | Pass condition |
|----------|------|----------------|

## Notes / human gates
<!-- A human gate is STRUCTURED STATE, never only prose (#141): write the marker AND name its decision on
     the same line — "copy must be authored by a native speaker (07-decision-00NN-…)" — or in the footnote its marker
     cites ("…by a native speaker.[^1]", `[^1]: 07-decision-00NN-…` below). The decision names this story in
     its related: — the default, recorded: the builder takes a default and the reviewer reads it. Add the id
     to depends_on only if the answer changes the code or data model (a person decides): that holds the build
     until it is answered. An unencoded marker is a recorded gap until it names one; gt-gate
     --draft-decisions writes the decision for you (#1491). -->
Decisions an agent must not resolve alone — route to a human.

## Sources & traceability
<!-- Cite the way the capability does (#1013): the sentence says what is true now and carries a footnote marker after its
     stop (`…retried at most 3 times.[^1]`); the definition is one line here (`[^1]: 07-decision-<nnnn>-<slug>`). Check,
     gt-gate and the builder brief read it exactly as a citation in the sentence; one written in the sentence stays valid.
     Only what THIS story adds — it rests on its capability's sources. Delete the heading when there is nothing to cite. -->
