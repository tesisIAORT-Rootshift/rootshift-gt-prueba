---
id: 07-decision-<nnnn>-<slug>   # the NUMBER comes from `node tools/ground-truth/next-decision.mjs` — it reads every branch's claims, not this folder at one commit; two lanes that both scanned the folder once shipped one number twice (#216)
title: "<nnnn> · <the decision, in a line>"
part: "07-decision-log"
type: decision
owner: "<who owns this area>"
status: draft            # the RECORD, not the call. FIRST-PARTY (the decider is stating it here) → approved now, see below.
confidence: medium
sources:                  # where the decision was made or stated. Optional on kind: derived (its basis is decided_by), and once `evidence` names a kept excerpt.
  - "transcript: /sources/<file> (<date>) — where the decision was made/stated"
evidence:                 # one entry per MOMENT — raised | decided | confirmed | reversed — each a kept excerpt holding the verbatim quote
  - "decided: sources/kept/<topic>-<what>.md"      # the excerpt says channel, platform, where, on, said_by — never a link
updated: <yyyy-mm-dd>
last_validated: "pending"
validated_by: "pending"
applies_to: ["<project>"]
domain: <product | design | technical | business>   # CLOSED VOCABULARY — what kind of call this is; the log is read by it. A design RULE for every screen is not a decision: it goes to 04-design-principles
decided_by: ["<person-id>"]      # who made the call — ids from the people registry (01-project-context/people.md), which says client or rootstrap. On kind: derived, the basis instead: "derivation from <id>, <id>"
proposed_by: []                  # who raised or recommended it — people ids
consulted: []                    # who gave input without deciding — people ids (optional)
decided_on: "<yyyy-mm-dd or 'unknown'>"          # when it was decided
raised_on: "<yyyy-mm-dd or 'unknown'>"           # when it was first RAISED — client latency L = decided_on − raised_on
kind: recorded            # CLOSED VOCABULARY (recorded | derived | open) — every reader tests `kind == open` by equality, so any other spelling reads as ANSWERED and `check` reports it. recorded = a person decided (mine from transcripts) · derived = nobody stated it, it FOLLOWS from named artifacts (born approved once the guardian reviews it — Reviewed-By is its approval) · open = a real fork, a person must choose
resolves_by: unknown      # OPEN decisions only — HOW this gets answered, because "open" hides three different situations:
                          #   ask     someone has the answer; `owner:` names who to ask
                          #   spike   nobody knows; the body says what to try
                          #   read    the answer is already written; the body says where to look
                          #   work    it resolves itself when a named story ships
                          #   unknown not yet classified — the honest default, and `check` counts these so they do not stay the stable state
supersedes: []            # a REVERSAL: id(s) of the earlier decision this overturns — required when the client changed their mind
related: []               # the stories this question touches — where a drafted question goes by default: recorded, the builder takes a default and the reviewer reads it. A story names it in depends_on only if the answer changes the code or data model (a person decides); `blocks-build` in tags stays the Operator's override (#1491)
tags: ["decision"]        # add "reversal" when supersedes is non-empty · a person adds "tentative" to a call taken in discovery: the release-complete line asks to confirm (remove the tag) or reverse (supersede it) at the demo · `post-ship-review` (with `release:` and `outcomes:`) records a release's post-ship verdicts
---

# <nnnn> · <the decision>
<!-- Writing style, a recommendation (ASD-STE100): short sentences (~20 words) · one idea per sentence · simple tenses · the same word for the same idea · no idioms or jargon · short paragraphs (~6 sentences) · state the rule, then ONE concrete example. Nothing checks or blocks on this. -->

> **`status` describes the RECORD, never the call.** `kind` + `decided_by` say whether the decision was
> made; `status` says only whether this write-up of it has been confirmed. Keeping the two apart is what
> stops a decision a person already took from reading, everywhere, as one still waiting on a person.
> - **First-party — the decider is stating it here.** The person who made the call is in the room (or is
>   the one writing). There is nothing to confirm: the decider **is** the validator. It is born
>   **`status: approved`**, with `decided_by`, `validated_by` and `owner` naming them and `last_validated`
>   set to today. Never park a first-party decision in `draft` waiting for an act nobody owes — `check`
>   surfaces that as drift.
> - **Quoted-source — the decider answered in writing.** An email, a numbered reply, a document: keep the
>   decisive passage as a committed `sources/kept/<topic>-<what>.md` excerpt and cite that path in `sources`.
>   Paraphrase in the record is fine; if the record quotes the words, `check` compares them with the excerpt
>   (a warning when they differ). It is born **`status: in-review`**, never `draft`: the evidence is stronger
>   than mined — the decider composed the words and they are preserved — but the prose framing them is still
>   the agent's and can misread it, so it waits for one confirming read. Filed as mined it reads as an
>   operator backlog; filed as first-party an agent self-approves its own interpretation. Neither is true.
> - **Mined — an agent extracted it from a source.** Nobody has confirmed the write-up is faithful to what
>   was actually decided, so it lands `draft`/`in-review` and the Operator validates the RECORD (batched,
>   `validate.mjs`) — never the decision, which was already made and is already shown as decided.
>
> Whichever of the three applies, apply it to the WHOLE batch. Decisions written from the same source by
> the same route belong at the same status; `check` reports a split as drift, because same evidence
> reaching different statuses is almost always a batch someone forgot to validate.
>
> **Three kinds of decision-log entry, same shape.**
> - **`kind: recorded`** — a decision the client/team **already made** (usually mined from a transcript or
>   call). Capturing it here *reinforces* it: it's visible, cited, and won't get relitigated. This is the
>   default for anything the intake finds in the sources.
> - **`kind: derived`** — nobody stated it, and it **follows necessarily** from decisions already recorded, an
>   approved NFR or the structure of the client's own material. **Derive before you raise.** The guardrail that
>   makes this safe: `decided_by: "derivation from <id>, <id>"` — the basis, naming artifacts that exist, **never a
>   person**. A derived answer is never attributed to the client; putting words in a client's mouth in a document
>   that goes back to that client is worse than a long open list. `check` errors on a derived record with no basis.
>   The body says what was checked and how the answer follows. It satisfies a `depends_on` like `recorded` does.
> - **`kind: open`** — a decision **still to be made**: two answers both defensible, with materially different
>   consequences. *Not written down* is not a fork. It surfaces in the Explorer's Decisions panel for the
>   Operator/client to decide (via the decision-loop). Flip `kind` to `recorded` once decided.
>
> **🔄 Reversals — when the client changed their mind.** If this decision **overturns an earlier one**,
> do NOT edit or delete the old entry — write this new one, set `supersedes: [<earlier-decision-id>]` and
> `tags: [..., "reversal"]`, and fill the **🔄 Supersedes** section below **exhaustively** (alternatives
> reconsidered, why the change, cost). The reference is **required and must resolve** — `check.mjs` errors
> if `supersedes` names a decision that doesn't exist, and if a `reversal` tag carries no `supersedes` —
> so the Explorer always renders a working link (this 🔄 **reverses** #NNNN; #NNNN is 🔄 **reversed by**
> this). List more than one id if it consolidates several prior calls.

## Decision
‹What was decided, plainly.›

## Context / why
‹Why it came up and why this call — cited to the source (`[transcript: …]`).›

## Options considered
- ‹option A› — ‹why not / why›
- ‹option B (chosen)› — ‹why›

## Who & when
- **Decided by:** ‹person›  ·  **Proposed by:** ‹person›  ·  **On:** ‹date›  ·  **Where:** ‹the call / email / thread it was stated in›

> **The trace is data, in the frontmatter.** `decided_by` / `proposed_by` / `consulted` name people by their
> id in the **people registry** (`01-project-context/people.md` — `| id | name | org | role |`, org `client` ·
> `rootstrap` · `third-party`), so every decision says *exactly who, on which side*, without retyping it.
> `evidence` lists each moment — `raised`, `decided`, `confirmed`, `reversed` — as a kept excerpt
> (`sources/kept/…`, template: `kept-excerpt.template.md`) holding the verbatim quote plus where it was said:
> `channel` (call · meeting · email · slack · chat · whatsapp · doc · figma · ticket · other), `platform`,
> `where`, `on`, `said_by`. **No links, ever:** the original lives in someone's inbox, DM or drive; the quote
> is what is kept, and `where` *describes* the place. Who holds the original (`held_by`) is internal — it
> stays in the excerpt and never reaches the Explorer, its index or Ask.

## Consequences
‹What this commits us to / rules out.›

## 🔄 Supersedes (if a reversal) — be exhaustive
Only when this overturns an earlier decision. Reference each prior decision **by id in `supersedes:`
above** *and* as a **markdown link here** so it's one click away — a mention isn't enough. Then document
it fully:
- **What was decided before** — [link to the prior decision](07-decision-<nnnn>-<slug>.md), and what it committed us to.
- **What changed** — the new direction, and the trigger (which call / what new information).
- **Alternatives reconsidered** — the options weighed at the reversal (including staying the course), and
  why each was rejected or chosen. Don't collapse this to one line; a reversal without its alternatives
  is just an assertion.
- **Why the change** — the reasoning, cited to the transcript/call where the client changed their mind.
- **Cost of the change** — what rework / sunk cost the reversal implies, if any.
