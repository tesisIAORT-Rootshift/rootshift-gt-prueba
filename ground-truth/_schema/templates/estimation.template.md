---
id: 10-estimation-<n>      # written by `node tools/ground-truth/estimation.mjs run` — never by hand
title: "Estimation · P50 <w> · P80 <w> · P95 <w> weeks · team <n> · GT <commit, 12>"
part: "10-estimations"
type: estimation
owner: "<who ran it>"
status: draft            # draft → approved by a human (validate.mjs --ids <id> --approve, Operator-Approved) → superseded
                         # by the next approved run. `superseded` is never written: the successor's `supersedes` edge says it.
confidence: low          # the cold-start priors are not calibrated
sources:
  - "estimate.mjs --seed <n> --iterations <n> --team <n> over GT <commit> (priors <version>)"
updated: <yyyy-mm-dd>
last_validated: "pending"
validated_by: "pending"  # the human, written by validate.mjs in the approving act
applies_to: []           # the whole engagement
gt_commit: "<full sha>"  # REQUIRED — the Ground Truth commit the run read; a dirty ground-truth/ is refused
cutoff: <yyyy-mm-dd>     # REQUIRED — that commit's date: the model this estimate saw ends here
priors_version: "<version>"   # REQUIRED — delivery-system/estimation/cold-start-weights.json `version`
priors_sha256: "<hex>"   # REQUIRED — the bytes of that file: a change under the same version still makes it stale
seed: <n>                # REQUIRED
iterations: <n>          # REQUIRED
tracks: <n>              # REQUIRED — W, one track per person
team_n: <n>              # REQUIRED — the team size N the run played (#1391)
team_source: declared    # REQUIRED — given (--team) | declared (delivery.yml team + agent_tracks) | assumed (that came out as one person)
# team_roles: "dev=3,qa=1,design=0,po=1"   # only for a team by role (#1409): the composition it played
# role_effects: "qa.rate prior · …"        # only for a team by role: each effect's source, fitted (n) or prior
label: "prior only — not calibrated"
inputs_complete: true    # false when a capability has no class (listed in the run below)
p50_days: <days>         # REQUIRED — working days from kickoff; P50 ≤ P80 ≤ P95
p80_days: <days>
p95_days: <days>
ran_by: "<name>"         # REQUIRED — --by, else RS_OPERATOR / the team map / git user.name
ran_on: <yyyy-mm-dd>
supersedes: []           # written by the approving act: the estimation this one replaces
release: "<id>"          # OPTIONAL — the release it estimates (run --release, #1418); absent: everything
simulate_from: <yyyy-mm-dd> # OPTIONAL — a draft saved from the Explorer (#1429): the day its dates count from, on what was left then
variants: <n>            # OPTIONAL — what-if scenarios in "## Scenarios" (run --variant, #1390); absent when none
tags: ["estimation"]
---

# Estimation · P50 <w> · P80 <w> · P95 <w> weeks

One paragraph: the commit, the cut-off, W, the three quantiles in working days, and the label.

## The run

```json
{ "the whole result of estimate.mjs --json": "label, inputs, quantiles, range, curve, shape, graph, not_modelled" }
```

## Scenarios

Present only with `variants`: one line per variant (its label, changes and shift at P80), then one ```json block —
`{ "variants": [{ "label", "ops", "changes", "team", "quantiles", "critical_path", "curve", "incomplete", "unclassified", "shift" }] }`
(docs/estimation/scenarios.md).
