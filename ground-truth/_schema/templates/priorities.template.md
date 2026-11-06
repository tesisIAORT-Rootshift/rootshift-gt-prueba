---
id: 01-priorities
title: "Priorities — what matters most, in order"
part: "01-project-context"
type: priorities
owner: "<stakeholder / DRI>"
status: draft
confidence: medium
sources: []
updated: <yyyy-mm-dd>
last_validated: "pending"
validated_by: "pending"
applies_to: ["<project>"]
related: ["01-goals-and-scope"]
tags: ["priorities"]
---

# Priorities

> The most decision-relevant artifact in the model: **what the stakeholders care about most, in what
> order, and why.** Goals say *what* success is; priorities say *what wins when you can't have it all*.
> Capabilities and stories inherit from this — a story's `priority:` frontmatter (P0/P1/P2) is what the
> orchestrator orders the backlog by, and it should trace back to a priority here. Re-validate when the
> stakeholders' emphasis shifts (this is expected — flip it to `needs-revalidation`).
>
> **On a tracker-bound model** (the team plans in the tracker's sprints) this artifact carries the RULE — which
> tier the team works first, what a sprint is for — never a per-ticket list copied from the board: the tracker
> holds that order, `ready.mjs` reads it live, and a copy describes the plan of the day it was typed (#782).

## Ranked priorities

| # | Priority (outcome) | Tier | Why it matters (cited) | What it trades against | Owner |
|---|--------------------|:----:|------------------------|------------------------|-------|
| 1 | ‹the thing that matters most› | **P0** | ‹source: interview/deck/metric› | ‹what we'd sacrifice for it› | ‹who cares› |
| 2 | ‹next› | **P0** | … | … | … |
| 3 | ‹…› | P1 | … | … | … |
| 4 | ‹…› | P2 | … | … | … |

**Tiers:** **P0** = must win / non-negotiable this phase · **P1** = important, sequence after P0 ·
**P2** = valuable, do when P0/P1 are safe. Keep the ordering honest — if everything is P0, nothing is.

## Explicit non-priorities (for now)
- ‹things stakeholders explicitly said are NOT the focus this phase› — record them so scope creep is visible.

## How this drives delivery
- Capability specs and their user stories carry a `priority:` field (P0/P1/P2) tracing to a row above.
- The orchestrator's backlog mode builds in `priority` order; the Explorer surfaces it.
- When a decision changes what matters (decision-log), update this artifact and re-validate.
