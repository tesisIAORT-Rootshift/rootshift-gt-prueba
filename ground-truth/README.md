# Ground Truth — the blueprint

The **Ground Truth** is a project's single source of truth: agent-native markdown that the software is
*derived* from. It's organized in numbered parts, and every artifact carries the metadata defined in
`_schema/metadata-schema.md`. Build production work only from `approved` artifacts.

## The parts
| Part | Holds |
|------|-------|
| `01-project-context` | goals, audience / ICP, stakeholders, constraints + success metrics, non-goals, open questions — and, optionally, journeys (`kind: journey`): the person's progress left to right, the job it serves, the releases cut across it |
| `02-domain-model` | vocabulary, entities, business rules, content types |
| `03-capability-specs` | capabilities (what the product *does*) + their user stories (Given/When/Then) |
| `04-engineering-context` | stack, architecture, conventions, security, deployment (`kind: context`) — and **flows**: the sequence of one operation across systems, one file each (`kind: flow`, `realizes:` the stories it is built from) |
| `05-integration-contracts` | external systems (CRM, payments, chat, …) and their contracts |
| `06-eval-suite` | how each acceptance criterion is verified |
| `07-decision-log` | numbered ADRs — material decisions, never rewritten, only superseded |
| `08-findings` | what is WRONG, one file each — evidence, severity, and whether it is fixed yet. A finding is not a decision: a decision asks *which option do we choose*, a finding asserts *this is broken*, and most have no fork at all. Its lifecycle is its own: `open` → `resolved` (fixed, cite the fix) · `accepted` (won't fix, say why) · `invalid` (false positive, say why) |
| `09-regression-runs` | one file per regression run — the release and environment it verifies, the evals it owes (frozen when it opened) and every result recorded against it, with the tester. An eval keeps only its LAST verdict; the run keeps what this release's run found ([`regression-run.template.md`](regression-run.template.md)) |
| `10-estimations` | one file per run of the delivery estimator — the Ground Truth commit and priors it pinned, its seed and W, P50 / P80 / P95 and the curve, who ran it. Born `draft`; a person approves it before anyone outside the team reads it, and the next approved run supersedes it ([`estimation.template.md`](estimation.template.md), `docs/estimation/approval.md`) |
| `_schema` | the metadata contract + artifact templates |

## How to create one
1. Start with **`01`** (why, and for whom) and **`07`** (capture decisions as you make them).
2. A **capability is a function, not a page** (see `docs/identifying-capabilities.md`). Each gets a spec
   (human-facing) plus user stories (agent-facing, with acceptance criteria) — use the templates in
   `_schema/templates/`.
3. Every artifact gets the full **metadata block** (id, title, part, type, owner, status, confidence,
   sources, `delivery_status`, `last_validated`). See `_schema/metadata-schema.md`. The body says what is true now:
   a sentence's citation is a Markdown footnote defined under `## Sources & traceability` (the schema's Sources convention).
4. **You never validate this by hand.** The agent that writes an artifact re-verifies the whole model before it reports — consistency and readiness are part of the process, not a command you run.
5. Track delivery honestly: `delivery_status` (`backlog → in-progress → in-review → merged → shipped`) on each user story —
   the coverage view and the dashboard read it. Bump `last_validated` only when an eval or a human verifies.

## Lifecycle
`draft → in-review → approved` (build from `approved`; a user story approves WITH its capability —
see the schema's review-unit section); a source change flips an artifact to
`needs-revalidation`. The `ground-truth-guardian` agent checks integrity; `capability-spec-writer`
drafts specs from approved context; `qa` / `eval-runner` verify against the acceptance criteria.

The Ground Truth is **living, not a kickoff phase**: intake starts it, and every new document,
transcript, or piece of feedback that arrives mid-project evolves it — affected artifacts flip to
`needs-revalidation` and come back for re-approval. Seeing `needs-revalidation` is the lifecycle
working, not a failure.
