---
id: 08-finding-<nnnn>-<slug>
title: "<nnnn> · <what is wrong, in a line — the defect, not the task>"
part: "08-findings"
type: finding
owner: "<who owns the area this is wrong in>"
status: draft            # the RECORD's lifecycle (draft → in-review → approved), exactly as every other artifact. What the FINDING is doing is `state`, below.
confidence: medium       # high requires evidence you verified yourself, not a claim you were told
sources:
  - "<where the claim comes from — a scan, a review, a transcript, an incident>"
updated: <yyyy-mm-dd>
last_validated: "pending"
validated_by: "pending"
applies_to: ["<surface(s) this is wrong in>"]   # the surface filter narrows on this; one finding, its own surfaces
severity: high           # CLOSED VOCABULARY (critical | high | medium | low) — how bad it is if nothing is done
state: open              # CLOSED VOCABULARY (open | resolved | accepted | invalid). A finding's lifecycle is NOT a decision's:
                         #   open      it is wrong and nothing has been done
                         #   resolved  FIXED — `resolution` cites the fix (a commit, a PR, a story that shipped)
                         #   accepted  will not be fixed — `resolution` says WHY it is acceptable, and who accepted it
                         #   invalid   a false positive — `resolution` says what was actually true
                         # `recorded` never meant *fixed*, which is why a finding filed as a decision could not be closed.
evidence: []             # where it is wrong, cite-or-strip: ["repo/path.ts:L120-L134", "<url>"] — a finding with no evidence is an opinion
trigger: ""              # when it stops being deferrable ("before the first real patient", "before the next release"). Empty means: now.
resolution: ""           # REQUIRED once `state` leaves open. The fix, the reason for accepting, or why it was a false positive.
related: []              # the story that fixes it, the decision that accepted it, the capability it is wrong in
tags: ["finding"]
---

# <nnnn> · <what is wrong>

## What is wrong
<!-- The defect as an assertion, in the system's own terms. Not a task, not a question, not a fork:
     "the production API validates logins against a dev tenant" — never "decide whether to revert". If it
     reads as a choice between options, it is a decision and belongs in 07. -->

## Evidence
<!-- What makes this a fact rather than a suspicion: the file and lines, the query and its output, the
     incident. Each item also belongs in `evidence:` above, where a reader can resolve it. -->

## What it costs
<!-- Who is hurt and how, if nothing is done — the reason `severity` is what it is. A severity with no
     consequence written under it is a number somebody will argue with instead of act on. -->

## Resolution
<!-- Empty while `state: open`. When it moves: the fix and where it landed, the reason it was accepted and
     by whom, or what was actually true. This is the section that makes a finding closeable, which the
     container it used to live in could not do for one finding at a time. -->
