---
id: 09-run-<release>-<env>-<n>     # written by `node tools/regression-run.mjs open` — never by hand
title: "Regression run · <release> on <env> · <smoke | full>"
part: "09-regression-runs"
type: regression-run
owner: "<the QA person who opened it>"
status: draft            # the RECORD: draft while testing → in-review when every selected eval has a result → approved
                         # when a person signs it off. GO / NO-GO for the release is a decision, not this status.
confidence: high
sources:
  - "eval-select: --release <release> [--essential] [--shipped] (<date>)"   # how the selection was derived
updated: <yyyy-mm-dd>
last_validated: "pending"
validated_by: "pending"
applies_to: ["<surface(s) under test>"]
release: "<release id>"      # REQUIRED — what this run verifies
env: "<environment>"          # REQUIRED — the delivery.yml environment the results are produced against
selection: smoke             # smoke (the essential evals) | full (every eval of the release's stories) | ids (named by hand)
evals: []                    # REQUIRED — the selected eval ids, FROZEN at open: what this run owes, whatever the evals become later
opened_by: "<people id>"
opened_on: <yyyy-mm-dd>
related: []                  # the stories (or capabilities) the release touches
tags: ["regression-run"]
---

# Regression run · <release> on <env>

What this run owes is `evals` above, fixed when it opened. Each result is a row below, written by
`eval-verdict.mjs` (directly, or through `eval-run.mjs`) whenever a verdict carries this run's id
(`--run 09-run-…`). Never edit a row by hand: a correction is a new verdict, and the newest row for an eval is its
result. `node tools/regression-run.mjs status --run <id>` reads it back: passed, failed, could not run, never ran,
ran on another environment.

## Results

| eval | verdict | cause | by | at | env |
|---|---|---|---|---|---|
