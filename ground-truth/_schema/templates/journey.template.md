---
id: 01-journey-<actor>-<slug>        # e.g. 01-journey-acme-buyer-restocks
title: "Journey: <who> <makes what progress>"
part: "01-project-context"
type: project-context
kind: journey                        # a different thing, not a different type — same pattern as engineering-context + kind: flow
owner: "<role — person>"
status: draft                        # draft → in-review → approved, like every artifact; it ADDS content, so the Operator approves it
confidence: medium
sources: []                          # where the job and the steps come from — an interview, a moment-story, a recording
updated: <yyyy-mm-dd>
last_validated: "pending"
validated_by: "pending"
applies_to: ["<project>"]
related: []                          # the capability ids the steps name. The ONE edge: journey → capability. No capability or story names the journey's id
tags: []
---

# Journey: <who> <makes what progress>

> **OPTIONAL, and absent is today.** No tool reads `kind: journey`: `check`, `gt-gate`, `ready` and `dev-readiness`
> treat a journey as any other project-context artifact. **Several journeys per project are fine** — one per primary
> actor is the usual cut. A journey is a project artifact, not a meeting narrative: it says what a person is trying to
> get done and the order they do it in, so a capability can name the step it serves and a release can say what part
> of the journey it makes real. **The edge runs one way:** this journey's `related:` and its Steps name the
> capabilities; a capability names the step it serves IN WORDS in its Purpose, and neither a capability nor a story
> ever names this journey's id (not in `related:`, not in a body) — `proof.mjs` follows `related` transitively from
> a capability and its stories, and an edge to the journey would make it a hub inside every capability's
> `gt_hash`. Delete any section below that the evidence does not
> support — never leave a blank.

## Job

<!-- OPTIONAL. One line, in the person's terms:
     "When ⟨circumstance⟩, help me ⟨progress⟩, so ⟨outcome in their terms⟩".
     Example: When the shelf runs low on a Friday, help me reorder in one go, so the store never runs out over the weekend. -->
When ⟨circumstance⟩, help me ⟨progress⟩, so ⟨outcome in their terms⟩.

**Replaces:** ⟨the alternative the person fires — the workaround they use today⟩
**Evidence:** ⟨a moment-story citation: a SPECIFIC past instance in `sources/` ("the last time…")⟩ — or the literal
word `assumption`, which marks this job a discovery task, not a fact.

## Steps

<!-- OPTIONAL. Numbered, left to right, one line each: actor · what they do · capabilities that serve it (ids).
     A step no capability serves yet says so with "—": that is a gap you can see, not an error. -->
1. ⟨actor⟩ · ⟨what they do⟩ · ⟨03-capability-…⟩
2. ⟨actor⟩ · ⟨what they do⟩ · —

## Releases

<!-- OPTIONAL. One line per `release:` id the stories carry: what someone can be shown working, end to end, across
     this journey when that release lands. A release with no line here is still valid — absence is a value (#337).
     An optional `; stop below <threshold>` at the end is the evidence that would stop investing in this release, as on
     capability_outcome — a person's judgment, never drafted without a source (#1016). -->
- ⟨r1⟩ — ⟨what someone can be shown working end to end⟩
