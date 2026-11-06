---
id: <part>-bug-<slug>          # the stories' part prefix, e.g. 03-bug-<slug> beside 03-us-*; the file is bug-<slug>.md next to them
title: "Bug · <what is wrong, in one clause>"
part: "03-capability-specs"
type: user-story
story_type: bug                # makes this user story a BUG RECORD (#1701); absent = a feature story
owner: "<role — person>"       # who fixes it, or who triages it until someone does
status: draft                  # derives (the reviewer approves it) when it names an approved story and its criterion;
                               # `criterion: none` adds content, and a person approves it. Never rides with its capability.
delivery_status: backlog       # the story lifecycle: backlog | in-progress | in-review | merged (the fix merged, QA has not
                               # re-run the criterion) | shipped (QA's re-run of the failed criterion passed — delivery.mjs --to shipped).
                               # A delivery run on its story or capability fixes it; one it cannot fix stays open, and
                               # `delivery.mjs --not-fixed "<reason>"` writes why into `delivery:` (#1766)
confidence: medium
sources: []                    # optional: where the report came from (a QA run, a client's thread) — never the reporter's personal data
updated: 2026-06-22
last_validated: "pending"
validated_by: "pending"
applies_to: ["<surface-a>"]    # the failed story's surface — where the fix ships
capability: <part>-capability-<slug>   # the failed story's capability (check warns when it differs)
story: <part>-us-<slug>        # REQUIRED: the user story whose acceptance criterion this bug fails
criterion: "Scenario: <name>"  # the scenario it fails, as the story labels it; `none` for a defect no criterion covers
severity: major                # REQUIRED: blocker | critical | major | minor | trivial
environment: "<env>"           # where it was seen — a name delivery.yml `environments:` declares, when it declares any
build: "<version or commit>"   # the build it was seen on
# root_cause: "Development related"   # OPTIONAL — one of the six bug-report names; required only to file it on Jira
tracker_refs: []               # the ticket filed for it, when a tracker is bound — the record and its ticket are ONE bug
related: []
tags: []
---

# Bug: <title>
<!-- One file per bug. A bug is a user story of type bug: the same lifecycle, the same board, the same queues. It owes no
     Given/When/Then of its own — the scenario it fails is quoted under Expected — no scenario rubric, no eval of its own
     (QA re-runs the failed criterion's eval) and no design frame. It never counts as a story of its capability. -->

## What happens
<!-- What the person saw, in their words. A quote from a reporter who is not the person filing carries who and where. -->

## Steps to reproduce
1. …

## Expected
<!-- The failed criterion's Then, quoted from the story. -->
> **Then** …

## Environment
<!-- Device, browser, account type, data state — what reproduces it. No credentials, no personal data. -->

## Evidence
<!-- OPTIONAL: screenshots, video, logs, the failed eval run. Delete the heading when there is none. -->
