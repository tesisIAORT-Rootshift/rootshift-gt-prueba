# Metadata Schema

Every Ground Truth artifact **must** begin with this YAML frontmatter block. It has to be **valid YAML**: a quoted
value may continue on the next lines and a `>` / `|` block scalar is fine, but a raw `"` inside a quoted value, list
items under a key that holds a scalar, or a line that is neither `key: value` nor `- item` make the file *malformed* —
`check` and `gt-gate` stop on it and name the line, because the fields read from such a file may not be what it says.
This is the contract that makes the package machine-usable and the Explorer's *Trace* and
*Validate* features possible. No metadata → not Ground Truth.

```yaml
---
id: 01-goals-and-scope              # stable, unique, kebab-case; never reused
title: Goals & Scope               # human-readable
part: "01-project-context"         # which blueprint part
type: project-context              # see Types below
owner: "Head of X (suggested) — the accountable person"  # the human accountable
status: draft                      # draft | in-review | approved | needs-revalidation | deprecated
delivery_status: backlog           # user-story only: backlog | in-progress | in-review | shipped (build progress; distinct from status)
confidence: medium                 # high | medium | low
sources:                           # provenance — what adds content names where it came from (a story or a derived decision may leave this empty)
  - "deck: /sources/<file> (<month year>)   # one citation names exactly ONE file — no brace expansion ({a,b}.pdf is two citations)"
  - "doc: <system> — <page title> (<month year>)"
  - "wiki: <path> (<month year>)"
updated: 2026-06-22                 # last edit (any)
last_validated: "pending"          # ISO date a human last confirmed truth; 'pending' if never
validated_by: "pending"            # who validated (role/name)
applies_to: ["<surface-a>", "<surface-b>"]   # surfaces governed. On a MULTI-REPO project a user story's values
                                   # must resolve to a repo — directly by name, or via `repos[].surfaces`
                                   # in delivery.yml. That is what tells the orchestrator where to branch.
                                   # CANON ONLY (04-/05-): ["*"] = every surface — cross-cutting rules such as
                                   # 04-design-principles. prime.mjs places a "*" artifact in every story's brief
                                   # as an edge (whole, or a protected pointer); it carries no surface for the
                                   # "surface named by no canon" check, so it never hides a real mismatch.
design_frames: ["Kiosk — 01 · Welcome"]      # capability-spec / user-story with a UI, OPTIONAL: the design
                                   # frames that specify it, BY NAME — never node ids and never the values
                                   # themselves. The design tool is the oracle; ids die the afternoon a page is
                                   # reorganised, while the name is the handle Design maintains. design-qa
                                   # resolves each name inside the project's declared page
                                   # (`figma.mjs find "<name>" --in <page>`, design-qa/config.json `figmaPages`)
                                   # and refuses to guess: two frames of that name at two viewports are listed,
                                   # not chosen. FOUR STATES: `none` = this story has no UI. Absent (or `[]`) =
                                   # no frame is owed on a project that does not use design; on one that does,
                                   # a live unshipped story that says nothing is `design-undeclared` — not
                                   # dev-ready, a recorded hole for gt-gate, never a stop. `pending` (a bare string, quotes tolerated, case-insensitive) = a
                                   # frame IS owed and does not exist yet — the story is not dev-ready
                                   # (readiness rule 7, `designed`), and gt-gate carries it as a RECORDED hole,
                                   # never a stop (#375/#401): a builder may build the non-UI half or wait, and
                                   # records what it took. A list of names = the frames, resolved as above. Any
                                   # other value is reported as malformed.
asks: []                           # OPTIONAL, any artifact still waiting: what was asked of its owner, one entry per deferral, written by
                                   # `tools/ground-truth/defer.mjs` — "<date> · <who asked> → <owner>: <question>". "Defer to <person>"
                                   # changes `owner:` to that person and appends here; it is never a tracker comment.
related: ["01-audience-and-icp", "02-vocabulary"]   # cross-links (Explorer edges)
delivery: []                       # user-story only, OPTIONAL: the delivery record — one line per PR/merge,
                                   # e.g. "PR https://…/pull/161 — review queue visible (2026-07-29)". Written by
                                   # the delivery loop's bookkeeping, rendered in the Explorer's operator brief —
                                   # this is what links `delivery_status` to the place it actually happened. On a
                                   # bug record, "not fixed — <reason> (…)" is a run that took it and left it open
                                   # (`delivery.mjs --not-fixed`, #1766).
tracker_refs: []                   # user-story only, OPTIONAL: issue keys in the project's tracker, e.g.
                                   # ["PROJ-123"]. The link the deterministic GT↔tracker consistency check reads
                                   # (tracker-consistency.mjs) — only meaningful when delivery.yml declares an
                                   # issue_tracker; ignored otherwise. Nothing to copy, so nothing to drift.
                                   # A key (or the issue URL) here also names the story as a target: gt-gate
                                   # --target PROJ-123 and prime.mjs PROJ-123 resolve to it (#804).
                                   # Bookkeeping, so excluded from gt_hash (NON_NORMATIVE in tools/proof.mjs,
                                   # #980): writing a key on a built story is not "the model moved".
release: ""                        # user-story only, OPTIONAL: which release this is planned for (free id:
                                   # r1 | 2026-q4 | mvp). Empty = not planned yet, which is a legitimate state.
supersedes: []                     # user-story: the stories this one REPLACES. A decision names the decision it reverses the same way;
                                   # on a story it is what makes a reshaped story keep the ticket the work already has — the
                                   # replaced story's ticket is taken (same key) or closed as a duplicate of this one's, never
                                   # left open beside it (tools/ticket-plan.mjs). Each id must resolve to a story.
part_of: []                        # user-story: the story this one is a GRANULAR PIECE of. On a tracker-bound model the piece is a
                                   # sub-task of the parent's ticket, never a sibling of it (tools/ticket-plan.mjs). Each id must
                                   # resolve to a story; removing the parent reports the pieces as incoming references.
# gt_split: { suggested: true, accepted: false, children: [] }   # user-story: WRITTEN BY THE TOOLS, never by hand — the split suggested at approval (#1711)
# ships_alone: true                # user-story: this story ships on its own — its own pull request, not its repo's one branch for the ticket (#1764)
# --- the product layer: every key below is OPTIONAL, and absent = today (no build verdict, gate or brief reads these fields) ---
# kind: journey                    # project-context only: a person's progress left to right (journey.template.md)
# capability_outcome: "<measure>: <baseline> → <target> by <when>; stop below <threshold>"   # capability-spec: the measure it exists to move; the stop threshold is optional, recommended; `pending` allowed
# commitment: promise              # user-story: probe | bet | promise. Absent = promise. A HUMAN sets it; no agent ever does.
# measures: 03-cap-<slug>          # user-story: the capability whose capability_outcome this story instruments (#1027)
tags: ["positioning"]
---
```

## Field rules

| Field | Required | Notes |
|-------|----------|-------|
| `id` | ✅ | Stable identity. The Explorer and agents reference artifacts by `id`, not path. |
| `title` | ✅ | For a `user-story`, prefix with the capability code + number for cross-reference: `CODE-1 · …`, `CODE-2 · …`. Each capability gets a short uppercase code. |
| `part` | ✅ | One of the blueprint parts (`01-project-context` … `07-decision-log`), or `_schema`. |
| `type` | ✅ | `project-context`, `domain-entity`, `vocabulary`, `business-rule`, `capability-spec`, `user-story`, `priorities`, `interview-agenda`, `media-asset`, `case-study`, `engineering-context`, `integration-contract`, `eval`, `decision`, `finding`, `regression-run`, `estimation`. |
| `owner` | ✅ | A role and/or person. "Unowned" is not allowed; use `owner: "TBD — needs assignment"` and raise an open question. |
| `status` | ✅ | Drives what agents may build from. See lifecycle below. |
| `confidence` | ✅ | `high` requires a primary source **and** human validation. |
| `sources` | ✅ except on a `user-story` and a `kind: derived` decision | At least one, on what ADDS content the model did not hold. Prefer primary (interview, SOP, live page, data) over secondary; date each. A **user story** rests on its capability's sources and a **derived decision** on the basis in `decided_by` — neither owes a citation of its own (`[]` or absent is fine). **If you quote, cite the excerpt.** An entry that quotes somebody's words (`«…»`, `“…”`, or `"…"` beside the word *verbatim*) names the committed excerpt they come from: `sources/kept/<topic>-<what>.md`. Quoting is never required — an ordinary citation (`interview: <role>, <date>`) is evidence too — but a quote without a kept path is reported as `unverifiable-quote`, and one the excerpt does not hold as `unverified-quote` (both warnings, never blocks). |
| `last_validated` | ✅ | `pending` until a human confirms. An `approved` artifact must have a real date. |
| `applies_to` | ✅ | Keeps scope explicit; lets agents load only relevant context. |
| `asks` | ➖ | **What was asked of the owner, and by whom.** One entry per deferral: `"<date> · <who asked> → <owner>: <question>"`, appended by `tools/ground-truth/defer.mjs`, never erased by the next. The other half of a deferral is `owner:` — **"defer to <person>" is an owner change** (the item's `owner:` becomes that person, so `validate.mjs --list --owner <person>` and `ready.mjs --owner <person>` show it in their queue), never a comment on a tracker ticket (#858). Only an item still waiting can be deferred: a decision with `kind: open`, or an artifact not yet approved. |
| `related` | ➖ | Cross-links become the Business Twin graph edges. |
| `design_frames` | ➖ | On a `capability-spec` / `user-story` with a UI. Four states: a list of names, `pending`, `none`, or absent. On a project that uses design (a `design:` source in delivery.yml, or any live story or capability naming a frame or `pending`), a live story that is not shipped must say which: absent, or an empty list, is `design-undeclared` — not dev-ready (readiness rule 7, the draft column) and a recorded hole for `gt-gate`, never a stop; on a project with no design, absent owes nothing. `none` = the story has no UI; `pending` = a frame is owed and does not exist yet — the story is not dev-ready (readiness rule 7) and `gt-gate` carries it as a recorded, never-blocking hole (#375/#401); a list of names = the frames, resolved by name (never node ids) through design-qa — and, on an `approved` story or capability, a **design source**: a UI diff convokes design-qa on it even when delivery.yml declares no `design:` block (`review-panel.mjs`), and the doctor then asks for that one line (`design: { figma: <file> }`) so the file the frames live in is named (#806). |
| `capability` | ➖ | On a `user-story`: the parent capability's `id`. |
| `depends_on` | ➖ | **The real build-order block.** On a `user-story`: `["<story-id>", …]` — stories that must merge first, or decisions that must be made (machine-checked: an unresolvable id is a finding, building before a dependency merges is a warning). **Two thresholds (#1777):** a story dependency is met to BUILD on once it is `merged` (gt-gate, ready, dev-readiness and the brief read `lib.mjs depMerged`; the brief says the story builds on code QA has not passed yet), and the dependent is `shipped` only once every dependency is `shipped` (`check` flags one that is not, `shipped-before-dependency`). A dependency QA sends back below `merged` (its `delivery:` record shows it was merged before) flags each dependent already built on it (`check`: `rebase-on-dependency`, gt-gate and the brief too) to be rebased onto the fix once it merges and verified again; `delivery.mjs` names them at the bounce and again when the fix merges. A story started before a dependency that never merged keeps the plain "built before its dependency" warning. Nothing is refused. If an artifact cannot be written or built until a decision is made, name that decision **here** — that is the block, it is derived from the model rather than remembered, and it is what an eval whose own note says its conditions cannot be written until a decision is made should carry — that claim and the tag the gate reads were two different things, and nothing reconciled them. Anything else named here — a capability, an entity, the open-questions register — cannot ship or be decided, so it is read as context (a `depends-on-type` finding says to move it to `related`), never as a block. An open question a story rests on is read from its body. |
| `contract` | ➖ | **User-story, OPTIONAL — absent = today** (#1708). The `integration-contract` (05-) id, or a list of ids, naming the API this story **provides or calls**. When a story `depends_on` a story that has not merged, and both name the same contract with `status: approved`, the dependency does not hold the build: the dependent is **contract-first**. It builds on its own branch from the repo's base branch, never stacked on the dependency's branch, against the contract, with mocks or fixtures where the endpoint does not exist yet. It merges after the dependency does, rebased and verified against the real endpoint (capability-delivery-loop step 2). gt-gate, ready, dev-readiness and the brief read it through one predicate (`lib.mjs sharedApprovedContracts`). A draft contract, a contract on one side only, or an id that is not an integration contract relaxes nothing (`check` names the last as `dangling-ref`). The version the dependent started on is recorded by `delivery.mjs` in its `delivery:` entry (`contract-first: <id>@<hash>`, a hash of the contract's text). While the story is in progress or in review and the contract differs from that, `check` flags it `contract-changed` until the re-check is recorded (`delivery.mjs --contract-rechecked`). |
| `tags` | ➖ | Free labels, with **one reserved word**: `blocks-build` on an open decision is **the Operator's explicit override** — *nobody may build anything that touches this until it is answered*. It is rare by design and it is a choice, not a state. Since #401 an open decision blocks nothing on its own: a story that touches one carries it as a recorded gap and the build proceeds, and `readiness` reports untagged open decisions as **expected**, never as a gap to close. So do **not** tag by default — reach for it only on the bright line (#375): money, permissions, personal data, a client-facing promise, or two stories that disagree. For an ordinary "this must happen first", use `depends_on`. Nothing derives this tag, and nothing should: deriving it would put the stops back that #401 removed. A second reserved word, `tentative` on a `recorded` or `derived` decision, is a person's mark that it was taken in discovery: the release-complete line lists it to confirm or reverse at the demo (removing the tag confirms it; a superseding decision reverses it). It changes no gate, hold or readiness verdict (#1018). A third, `post-ship-review` on a `recorded` decision that names a `release:`, marks the release's post-ship review: its `outcomes:` hold the verdicts, and the release-complete line says it was reviewed (#1024). |
| `delivery_status` | ➖ | On a `user-story`: **build progress** (backlog/in-progress/in-review/merged/shipped), distinct from `status` (spec lifecycle). `in-review` = a PR is open; `merged` = the PR merged and the post-merge verification (`full` mode) has not passed it yet — enough for a dependent to build on, never for it to ship (#1777), and a bounce's fix PR moves it back to `in-review`; `shipped` = verified (in `self-review` mode, the merge). Tracked in Git, mirrored to the DB. A story delivered in several PRs stays `in-progress` until its last part merges; each part's PR is appended to `delivery:` (`delivery.mjs --pr`), and each part runs with `run.mjs start --scope "<part>"` and `prime --scope "<part>"`. The better answer is still to split the story. Where the story's repo declares `vcs.integration_branch` in `delivery.yml`, `delivery.mjs` also writes `merged_into:` — the branch the merge landed on: the integration branch reads "on integration branch" (merged, not on the default branch yet) until the final PR's bookkeeping records the default branch (#1812). |
| `release` | ➖ | On a `user-story`: **which release this is planned for** — a free identifier (`r1`, `2026-q4`, `mvp`), no lifecycle, nothing derived from its name. It is the only planning layer above the story, and it sits on the STORY because "part of a capability ships now, part later" is exactly what slicing means. **Slicing is derived, never declared:** a capability whose stories carry more than one `release` IS sliced, and the Explorer reads the split off the stories (`4 in r1 · 2 in r3 · 1 unplanned`) — a derived answer cannot disagree with reality, a `sliced: true` field can. **Absence is a value:** a story with no `release` is *not planned yet*, which is a legitimate state — no finding, no gap, and never defaulted to a release (the `null`-never-`main` lesson, #330). Moving a story between releases is one field on one file, never a PR and never an approval: a plan that costs a review cycle to change is a plan people keep in a spreadsheet instead. **It is also the work order where no `priority` speaks:** `ready.mjs` lists the stories with no priority by release — the natural sort of the ids (`r2` before `r10`), not-planned-yet last — before capability, and `--release <id>` lists one release; a tracker-bound model mirrors its sprint here (#782). **On a tracker-bound model** (delivery.yml binds `issue_tracker` and the team plans in its sprints or milestones) **do not type it by hand:** the tracker holds the order, `ready.mjs` reads each ticket's current sprint, and a copy typed from a snapshot goes stale the first time the team re-plans — `tracker-consistency` names a release that mirrors a sprint its ticket has left (#782). |
| `supersedes` · `part_of` (user-story) | ➖ | **How a reshaped story relates to the work that already has a ticket.** `supersedes: ["<story>"]` — this story replaces that one (a decision names the decision it reverses through the same field). `part_of: ["<story>"]` — this story is a granular piece of that one. Declared, never guessed from wording, and each id must resolve to a story (`check` reports one that does not: the ticket plan would otherwise read the story as unrelated work and file a second ticket for it). On a model bound to an issue tracker, `tools/ticket-plan.mjs` reads them: a story that supersedes a ticketed story edits that ticket or closes it as a duplicate of its own; a `part_of` piece is a sub-task of its parent's ticket; nothing that relates to ticketed work ever gets a sibling (#854). |
| `priority` | ➖ | On a `user-story`: explicit backlog order — the delivery loop's backlog mode works stories by it (lower first) before falling back to capability grouping / Operator order. On a tracker-bound model leave it untyped, like `release`: the tracker's sprint order is what `ready.mjs` reads (#782). |
| `supersedes` · `part_of` · `follows` · `new_work` (user-story) | ➖ | **How a story created in a run relates to the work that exists (#859).** A decision that reshapes an existing story is an EDIT to that story, not a new file beside it; when a new story file is right, it says what it relates to: `supersedes: ["<story>"]` (it replaces that one), `part_of: ["<story>"]` (a granular piece of that one), `follows: ["<story>"]` (the next step after that one — same capability, not a replacement), each naming a story of the **same capability**; or `new_work: "<decision-id>"` (none of those: new scope, introduced by that decision — a live decision in the log). `check` warns (class `story-relation`, never a block) on a story file ADDED on the current branch, under a capability that already had stories, that names none; the first story of a capability and every story already on the base branch are exempt. |
| `origin` | ➖ | **User-story, OPTIONAL — absent = specced first, as today.** `change-first` = the change was made before this Ground Truth was written: a `light` task with no story (`tools/lane.mjs`) ships one PR and then writes the delta — a new story, or the story it touched amended — at `status: draft` (an amended approved story: `needs-revalidation`), with the PR in `delivery:` and `delivery_status` never past `merged`; a new delta names what it relates to like any new story (`follows` / `part_of` / `supersedes`). **Until a person approves it, `readiness()` counts it as a gap on every run** and the Explorer lists it under Health → Change-first for the Operator's Approve (the existing outcome, one per delta, refused if the text moved since the page was built). Reported, never a block: the next story on the capability builds as it would beside any draft story (#1067). |
| `gt_split` | ➖ | **User-story, written by the tools — absent = no split was suggested (#1711).** One flow mapping on one line: `{ suggested: <bool>, accepted: <bool>, children: [<ids>] }`. `validate.mjs --approve` writes `{ suggested: true, accepted: false, children: [] }` on a story it printed a `suggested split: contract / back / front` line for — a C2-L (or larger) story over the size rule in `tools/split-size.mjs` (its applies_to resolves to more than one delivery repo, or it names more code paths than `split_suggest_files:`). `split-story.mjs --id <story>` accepts it: three draft pieces `<id>-contract`, `<id>-back`, `<id>-front`, each `part_of` the story, depends_on contract → back/front (the back and the front each on the contract only), and the story records `accepted: true` with their ids and waits on them in its depends_on; `ready.mjs` never lists it to build, and once every piece ships lists it to verify end to end. Only a story at `backlog` splits. A story that carries the field is never suggested again, and neither is a piece (a story with `part_of`). Advisory: no verdict, exit code or approval path reads it; the harvest does. Bookkeeping, so outside gt_hash (`NON_NORMATIVE` in `tools/proof.mjs`). |
| `ships_alone` | ➖ | **User-story, OPTIONAL — absent = it rides its repo's branch (#1764).** The delivery shape is one branch and one pull request per repo per ticket: each story is built by its own builder, in dependency order, and commits onto its repo's branch; the pull request opens after the repo's last story and is reviewed once (`tools/delivery-shape.mjs`, printed by `run.mjs start`). `ships_alone: true` keeps a pull request of its own for this story, as a contract-first story keeps one (#1708), until the Operator's "finish" / "why so many" folds the rest of the ticket onto the open branches; a person marks it. It makes the shape ambiguous, so the first pickup on the run asks about it once, with the assumption that it ships alone, and never waits. Advisory: no gate or verdict reads it. It changes how the work ships, not what is built, so it is outside gt_hash (`NON_NORMATIVE` in `tools/proof.mjs`). |
| `runner` | ➖ | **Evals only, and it DERIVES the kind of eval this is (#438).** Who executes this eval and owns its verdict: `playwright` \| `vitest` \| `maestro` \| `manual`. A runner a machine can drive (`playwright`, `vitest`, `maestro`) makes this an **executable** eval; `manual` or no runner at all makes it a **criterion** — prose a person or an agent reads and judges. Both are real evals and both owe a verdict; what is not real is a suite implying every line is a check a machine could run. The kind is **derived, never declared**: a field would be a door (relabel an executable eval and the runner it owes disappears), so the only way to change the kind is to add the runner. Omit it and the project's default runner applies — an eval without a runner behaves exactly as it always has. `maestro` means a device: the eval runs against a booted simulator/emulator. |
| `exec` | ➖ | **Evals only — WHAT RUNS THIS EVAL, and the field that makes an executable eval executable.** For `maestro`, the flow (`design-qa/flows/<name>.yaml`) the kit exercises. For every other machine runner, **the command, verbatim, as the project would type it** (`npx vitest run tests/auth-5.spec.ts`) — `eval-run.mjs --eval <id>` runs exactly that and takes the exit code as the verdict. **Required for any executable runner** (#495): an eval that cannot be executed still counts toward coverage, and that is a verified-looking claim nobody verified. Rootshift never composes an invocation it was not given, so `runner: vitest` alone is a tool name, not a way to run anything. **Whoever writes the test writes it, at the moment it knows the answer:** the builder, on the evals its story satisfies; the `automate-eval` skill, on a manual or criterion eval it automates after the story shipped — the same artifact gains `runner` and `exec`, so its manual history and its automated runs stay one record (#1115). Nobody else does. Measured 2026-09-16: of 1,266 evals across 16 models, 184 named a runner, 0 had ever been run. |
| `essential` | ➖ | **Evals only — is this eval part of the story's MINIMUM coverage (#1115).** `true`: the happy path, and a negative that tests an acceptance criterion directly — without it the story's criteria are not minimally verified. `false`: complementary — an edge, an alternative path, a secondary negative; it adds coverage and blocks nothing. **Absence is a value:** an eval with no `essential` is *not classified yet*, never read as either. It changes no approval, no gate and no verdict: every eval is still approved and run the same way. What reads it: the person approving a story's evals (the essential ones first, so a partial approval approves the right ones), and the smoke selection of a regression run (the essential evals of the stories it touches). `capability-spec-writer` sets it on every eval it drafts. Any other value is reported by `check`, never blocking. |
| `story_type` · `story` · `criterion` · `severity` · `environment` · `build` · `root_cause` (user-story) | ➖ | **A bug record (#1701).** `story_type: bug` makes a `user-story` a **bug**: one file per bug, beside the stories, from `bug-record.template.md` (id `<part>-bug-<slug>`, file `bug-<slug>.md`). Absent `story_type` is a feature story — today's meaning. Every reader that moves work (board-sync, ready, `validate.mjs --list`, the owner queues, `delivery.mjs`) reads a bug through the same type filters as a story, with the same `status` and `delivery_status` lifecycle: a merged fix is `merged`, and QA's re-run of the failed criterion passing earns `shipped`. `story` (required — an error when missing, dangling, or another bug) is the story it fails; `criterion` (a warning when missing) is the label of the scenario it fails, as the story writes it, or `none` for a defect no criterion covers; `severity` (required — an error outside the set) is `blocker` \| `critical` \| `major` \| `minor` \| `trivial`, filed on a tracker's four levels through one map (`common.mjs` `RECORD_SEVERITY_LEVEL`: blocker and critical Critical, major Major, minor Moderate, trivial Low); `capability` is the failed story's (a warning when it differs); `environment` and `build` say where it was seen; `root_cause` is one of the six `bug-report` names, needed only to file it on Jira (`ticket-plan` refuses a Jira Bug the record cannot classify). **A bug is never coverage:** no capability rollup, story count, release total, estimate or `has zero user-story artifacts` counts it, and it is never a build-order dependency. It owes no Given/When/Then, no scenario rubric, no eval of its own, no design frame and no story relation. **Approval** is a bug-specific route: a bug naming an approved story and a criterion other than `none` DERIVES (the reviewer approves it, `--reviewed-by`); `criterion: none`, or none named, adds content and a person approves it. A bug never rides with its capability's approval. **A delivery run takes it as scope (#1766):** a run on its story, or on that story's capability, fixes the open ones, `severity: blocker` first — in the story's build when the run builds the story, else as a unit of the delivery shape of its own. One the run cannot fix stays open, with `not fixed — <reason>` in its `delivery:` (`delivery.mjs --not-fixed`), which the next brief shows. |
| `severity` · `state` · `evidence` · `trigger` · `resolution` | ➖ | **Findings only — what is wrong, and whether it is fixed.** `severity`: `critical` \| `high` \| `medium` \| `low` (a finding's four words; a bug record's `severity` is its own five-word scale, in the row above). `state`: `open` \| `resolved` \| `accepted` \| `invalid` — a finding's lifecycle is NOT a decision's (`open` → `recorded` never meant *fixed*, and there was nowhere to say it). `evidence` cites where it is wrong, cite-or-strip like every other citation. `trigger` says when it stops being deferrable (*"before the first real patient"*). `resolution` is REQUIRED once `state` leaves `open` and carries the fix, the reason for accepting it, or why it was a false positive — a finding that left `open` with nothing said is the thing this type exists to stop. |
| `last_run` · `last_verdict` · `last_cause` · `last_run_id` · `last_run_joined_by` · `last_judged_by` · `last_env` · `last_judged_by_person` | ➖ | **Evals only — the verdict lives on the artifact.** Whoever runs the eval writes the moment (`last_run`, ISO), the verdict (`pass` \| `fail` \| `could-not-run`), the failure class when there is one (`app-defect` \| `locator-drift` \| `timing-race` \| `env-difference` \| `stale-eval` \| `unknown`) and the run it ran in. That write is the record: `check` reads it off the commit and emits the `eval` telemetry row — nobody runs a command to record a verdict. An eval with no `last_run` has never been executed, and the Explorer says so. `last_judged_by` (`person` | `runner`) says who produced the verdict — `eval-run.mjs` writes `runner` because an exit code produced it, `eval-verdict.mjs` on its own defaults to `person`. It is never inferred from `runner:`: a criterion eval a project scripted was judged by a machine, and an executable one somebody read by hand was judged by a person. `last_env` (#1115) names the `delivery.yml` environment the verdict was produced against — `eval-run.mjs` writes the one it resolved (`--env`, else `RS_EVAL_ENV`, else `qa`); `eval-verdict.mjs --env <name>` writes the one a person judged against. Part of the tuple: a verdict that names none removes it, so a pass on `qa` never reads as a pass on `staging`. Absent on a project that lists no environments. `last_judged_by_person` (#1115) names the tester — a people-registry id from `eval-verdict --by` (else `RS_OPERATOR`) — because the commit author is the wrong answer when one account commits a team's verdicts; part of the tuple. `last_run_joined_by: target` (#1090) says `last_run_id` was resolved, not named: `eval-verdict.mjs` with no `--run` writes the one open run on a target the eval covers, opened before the verdict — the run the close's window witness counts it for — and none when two runs could claim it; part of the tuple. A verdict whose `--run` is a `regression-run` (part `09-regression-runs`) also lands as a row on that run, which keeps every result of one release's run: the eval itself keeps only the last. |
| `kind` (decision) | ➖ | **Decisions only, and a CLOSED vocabulary:** `recorded` (a person decided) · `derived` (nobody stated it; it follows from named artifacts) · `open` (a real fork, a person must choose). Every reader tests `kind == open` by equality, so any other spelling — `proposed`, `pending`, a typo — reads as ANSWERED: the decision satisfies a `depends_on` and leaves the list of what the model waits for. `check` reports an unknown value; it never blocks. **A decision another one supersedes takes `kind: recorded` + `status: deprecated`** — it WAS answered (by the record that overturned it) and it no longer governs. There is no `kind: superseded`: `kind` says how the answer came to be, `status` says where the record sits, and the supersession is the `supersedes:` edge on the later record (#452). |
| `fast_path` (decision) | ➖ | **`copy` or absent (#1813).** On a `kind: recorded` decision: the copy fast path of the [gt-evolution-loop](../../delivery-system/loops/gt-evolution-loop.md) — a wording change the story's owner gave in their own words during the run, recorded born `approved` on the `Operator-Approved` trailer that names them, beside blockquote amendments on the stories carrying the text, which stay `approved`. `check-approvals.mjs` takes it without `Reviewed-By` only on a commit that is that record plus added blockquote lines on stories not shipped; check 12 reads it in the Ground Truth PR's review. Absent = the normal loop. |
| `domain` (decision) | ➖ | **Decisions only, CLOSED:** `product` · `design` · `technical` · `business` — what kind of call it was, so the log can be read by it. `check` reports an unknown value; a missing one is COUNTED in its census line, never warned per record. |
| `decided_by` · `proposed_by` · `consulted` (decision) | ➖ | **People ids** from the people registry (see *Decision trace* below): who made the call, who raised or recommended it, who gave input. The registry says whether each is `client`, `rootstrap` or `third-party`, so a decision says *exactly who, on which side*. Free text (`"the PO"`) stays legal — every decision written before the registry carries it — and is counted in the census, never warned. On `kind: derived`, `decided_by` is the derivation basis, never a person. |
| `evidence` (decision) | ➖ | One entry per **moment** — `"<raised \| decided \| confirmed \| reversed>: sources/kept/<file>.md"` — each a kept excerpt holding the verbatim quote and where it was said. A decision with evidence owes no separate `sources` entry. A link is never evidence. |
| `kind` (engineering-context) | ➖ | **Engineering-context only.** `context` (default) = technical background · `flow` = the SEQUENCE of one operation across systems, in its own file so it can be cited, depended on and approved on its own. Same pattern `decision` uses for `open \| recorded`: a different thing, not a different type. A `flow` must carry a `## Sequence` section with two or more numbered steps, each naming an actor and a system (`actor · what they do · system`) — `check` verifies that shape and never the cut between steps. |
| `kind` (project-context) | ➖ | **OPTIONAL — absent = today.** `journey` = a person's progress left to right: the job it serves, the numbered steps (`actor · what they do · capabilities that serve it`), the releases cut across it (`journey.template.md`). The same pattern as `engineering-context` + `kind: flow`: a different thing, not a different type. **Unread by every delivery tool** — `check`, `gt-gate`, `prime`, `ready` and `dev-readiness` treat a journey as any other project-context artifact. **The edge runs one way:** the journey's `related:` and its Steps name the capabilities; a capability names the step it serves in words, and neither a capability nor a story ever names the journey's id (in `related:` or a body) — `proof.mjs` follows `related` transitively from a capability and its stories, so an edge to the journey would make it (and every sibling capability) part of each capability's `gt_hash`. It adds content, so the Operator approves it. Several per project are fine (one per primary actor). |
| `capability_outcome` | ➖ | **Capability-spec, OPTIONAL — absent = today.** The measure the capability exists to move, in one line: `<measure>: <baseline> → <target> by <when>; stop below <threshold>` (quote it — it holds a colon). **The `; stop below <threshold>` clause is optional and recommended:** the stop threshold is the evidence that would make us stop investing in this capability, written before the build, while nobody has sunk cost. It is part of this one string — no separate field, no reader, no check; it says "stop below", never "stop condition" (the method's word for when a loop halts). `pending` is allowed: the measure is owed and not known yet. It adds content, so the **Operator** approves it; a writer drafts it only from a source, else an open question — but only on a model that has adopted the product layer (it holds a `kind: journey` artifact, or any capability carries `capability_outcome`); on any other model a missing outcome raises no question and no warning — and writes the stop threshold only when a source states it (a missing stop threshold is no question and no warning). Behavioural invariants are not outcomes — they belong in *Capability-level acceptance*. **No build verdict, gate or brief reads it, and it is excluded from `gt_hash`** (`NON_NORMATIVE` in `tools/proof.mjs`). Two lines REPORT it, never blocking (#1027): the release-complete line lists each capability's outcome beside it, so the demo reports against it, and on an adopted model `check.mjs` and `dev-readiness` name a release whose outcome no live story in it `measures:`. It says WHY the capability exists, not WHAT is built, so revising a target or a stop threshold is not "a different Ground Truth than the one built". Adding the name to that denylist re-hashes no existing model — a model that never carried the field hashes exactly as before. |
| `measures` | ➖ | **User-story, OPTIONAL — absent = today** (#1027). The capability whose `capability_outcome` this story instruments: one id, `measures: 03-cap-<slug>` — an explicit field, never a tag, so a target that resolves to nothing can be said. The edge runs story → capability, **never to the journey** (#922's one-way rule). It is how a release's outcome becomes readable after the release: on a model that adopted the product layer, `check.mjs` and `dev-readiness` REPORT a release whose capabilities carry `capability_outcome` (`pending` included: the measure and its story are both owed) and in which no live story `measures:` them — one line per release, never blocking; whoever plans the release adds the story or leaves the line. A `measures:` naming no capability (missing, a story, a journey) is reported the same way, on any model. A writer sets it only on a story drafted from a source that names the measure. **Excluded from `gt_hash` and never followed by the proof's closure** (`NON_NORMATIVE`, the PURPOSE family): it says which outcome the story serves, not what it builds. |
| `outcomes` | ➖ | **Decision tagged `post-ship-review`, OPTIONAL** (#1024). One line per `capability_outcome` of the release named in `release:`: `"<capability>: moved \| flat \| unknown — <evidence>"` (quote it; `unknown` = can't tell, no instrumentation). The verdicts are the Operator's, written in the post-ship run of the [gt-evolution loop](../../delivery-system/loops/gt-evolution-loop.md); the release-complete line counts them (`post-ship reviewed <decided_on>: 1 moved · 1 flat · 1 can't tell`) and never derives one. A word outside the three is counted as `unreadable`. Reported, never a gate. |
| `commitment` | ➖ | **User-story, OPTIONAL — absent = `promise`**, which is today's meaning: every story is a promise until a person says otherwise. `probe` = built to learn; what it shows is evidence either way · `bet` = built expecting it to work, with the risk said out loud · `promise` = it ships as specified. **Human input only:** no agent, writer or classifier sets it — it is a statement of intent, and an agent that set it would be choosing what the client was promised. A release's commitment is **derived** from its stories — read off them, never declared on the release. **It changes no finding, no readiness verdict, no gate, no builder brief and no review** — **but it is part of the story's `gt_hash`, on purpose:** promoting a shipped `probe` to `promise` changes the intent the delivery must be held to, so the proof flagging that delivery is correct. Since #1022 it sets two things, and only those (the decision of 2026-10-08): the **depth of post-merge verification** — a `probe` is a smoke on the golden path plus the learning question the story states, a `bet` is today's QA plan plus an explicit check of the risk it names, a `promise` is today's plan (the qa-loop; `run.mjs start --loop qa-loop` prints it) — and the **client-facing words**: the release-complete line says a release's derived commitment when it is less than a promise, and `board-sync` labels a probe or bet story's ticket with its words only under `issue_tracker.upkeep: apply`. A promise, or no commitment, is today's output, byte for byte. |
| `realizes` | ➖ | **Flows only.** The user stories this sequence is realized by. THE edge that gets a flow into a story's builder brief regardless of `applies_to` — the one place technical canon is selected BY the story instead of swept in by a shared surface. A dangling id is a `dangling-ref` finding, never a block; an `in-review`/`approved` flow with none is documentation nobody builds toward, and `check` says so. |
| `touches` | ➖ | **Flows only, optional.** The 04-/05- artifacts this sequence rests on. `check` reports a dangling id as a finding with the near-miss named; `gt-gate --target <story>` reports it as a hole of THAT story (exit 2, `mechanical`, never drafted as a decision) — the other stories keep building. |
| `validated_by` | ➖ | Who validated — a **human** (role/name), or on a derived artifact the independent reviewer as `<agent>@<version>`; `pending` until then. An `approved` artifact should name its validator (warned by `check.mjs`). |
| `media` | ➖ | Attached `media-asset` ids / paths (images, video, docs). |

> **Storage note:** **Git is the system of record** for these markdown artifacts (the
> agent-native, canonical format). The database is the **engine** — search/graph/chat/RLS —
> **rebuilt from Git**; **media** lives in object storage; the **Explorer commits to Git** behind a
> UI (a commit per validated change = the history). Not relational-shredded.

## Status lifecycle

```
draft ──▶ in-review ──▶ approved ──▶ needs-revalidation ──▶ (back to in-review)
                               └────────────▶ deprecated
```

- **draft** — authored, not yet reviewed. Agents may read; must flag if building from it.
- **in-review** — in the validation queue with a stakeholder. On a `user-story` this is an
  **exception flag**, not a queue — see "The capability is the review unit" below.
- **approved** — an independent judgment confirmed it: a human's on anything that adds content, the independent reviewer's on a **derived** artifact (a story under an approved capability; a decision with `kind: derived`) — see "Who approves" below. **Only `approved` artifacts may drive production builds and fixed-bid capabilities.**
- **needs-revalidation** — a source changed or time elapsed; treat as not-approved until re-checked.
- **deprecated** — superseded; kept for history with a pointer to the replacement.

### The capability is the review unit (user stories)

Stories are never validated one by one. A `user-story` is born `draft` and stays there while its
capability heads to review; **approving the capability approves its draft stories in the same act**
(`validate.mjs` stamps the whole unit — one review, one commit). On a story, `in-review` means one
thing: **"there is an open tema here"** — and it must be verifiable: the story names an **open**
decision (in `related`/`depends_on` or its body). A flagged story naming no open decision — or only
resolved ones — is a checker **contradiction** (blocks); it never rides along with its capability's
approval, and it becomes selectable (explicit `--ids`) only once its tema is resolved. A story
`approved` under a capability that is not approved is **drift** (warned). A **late story** — added
after its capability was already approved — is approved by explicit `--ids` (joining an approved
unit is an explicit act; `validate.mjs --list` surfaces them), and it does not need a human: see next.
`delivery_status` is unrelated — it tracks build progress, not review.

### Who approves — a human, or on a derived artifact the reviewer

Approval is an independent judgment (VISION axiom 7: independence is the invariant, a human keystroke is
not). **What adds content the model did not hold** — a capability, a business rule, an entity, a contract, a
mined or quoted decision record — is approved by the Operator: `Operator-Approved: <name>, <date>` on the
commit. **What DERIVES from an approved artifact it names** is approved by the independent reviewer that
judged the derivation, with `Reviewed-By: <agent>@<version>, <date>` in place of the human's trailer:
`validate.mjs --ids <id> --approve --reviewed-by <agent>@<version>`. Two shapes derive, and only these:

- a **user story** whose `capability` is `approved` — the capability is the priced, human-approved unit and
  the story is a slice of it; a story under a capability that is not approved is new scope, and a human
  approves it (with the capability);
- a **decision** with `kind: derived` — nobody made a call; the record says what the model already entails,
  with its basis named in `decided_by`.

The reviewer is dispatched by the loop — an installed agent whose frontmatter declares `role: reviewer`, named at the
version it carries today, and `validate.mjs` refuses any other name. The agent that wrote the artifact may be that
reviewer when the review is adversarial (run in the reviewer's role, by an adversarial reviewer agent or model): the
trailer resolves the agent, never who ran it. `check-approvals.mjs` reads the same two shapes off the landed history
and refuses `Reviewed-By` as an approval on anything else; a landed trailer naming no reviewer is reported, never
rewritten.

## Confidence rubric

- **high** — corroborated by a primary source and validated by the accountable owner.
- **medium** — single credible source, internally consistent, not yet human-validated.
- **low** — inferred, stale, or sources conflict. Must be resolved at a **human gate** before
  it underwrites a priced capability. (See `07-decision-log` for how conflicts are routed.)

## Sources convention

Write sources so a reader can find the original:
- `doc: <system> — <page title> (<month year>)`
- `wiki: <path> (<month year>)`
- `live: https://example.com/<path> (fetched 2026-06-22)`
- `interview: <role>, <date>` · `deck: /sources/<file>`
- `prototype: /sources/<file-or-url> (<month year>)` — source of the **navigation flow** (screens, routes, sequence);
  cited by a `kind: flow` engineering-context artifact, never as the source of a business rule. Design stays with
  Figma; current behaviour stays with the running product.
- `screenshot: /ground-truth/assets/<capability-id>/<screen>.png (<date>)` — source of **current behaviour**: a
  visual inventory of the running product, one image per screen, taken with a headless browser and stored in the
  Ground Truth's assets; cited from the capability (also linked via `media`). A screen with no capability is a finding.

**A citation in the body is a footnote (#1013).** `sources:` says where an artifact comes from; a sentence's own
citation — the decision it follows, the call it was said on — is a standard Markdown footnote, so the body says what
is true now and reads in one sitting: the marker ends the sentence (`…at most 3 times.[^1]`) and its definition is one
line under `## Sources & traceability`, the last section (`[^1]: 07-decision-<nnnn>-<slug> (client call <date>)`).
Every reader — `check`, `gt-gate`, `prime`, the Explorer — counts it exactly as a citation written in the sentence
(`lib.mjs` reads both forms), and a definition nothing cites is still read as a line. `check` reports a marker with no
definition (a dangling reference) and a definition no marker cites; a marker inside code is text. The convention is
optional and never blocks: a citation in the sentence stays valid, and existing content moves only when a writer next edits it — first, in a
commit of its own, by `migrate.mjs --relocate-citations <id>`, which writes nothing but a verified relocation (#1015). A
`blocked by <OQ-n | Decision nnnn>` deferral is state, not a citation, and stays on its line.


## Decision trace — who, when, where it was said

The original of a decision lives with a person — an inbox, a DM, a recording in someone's drive. The Ground Truth
keeps the **quote** and the **facts about where it was said**, never the material and never a link to it.

- **People registry** — an artifact with `type: people` (template `people.template.md`, usually
  `01-project-context/people.md`) holding one table: `| id | name | org | role |`. `id` is a lowercase slug;
  `org` is `client` · `rootstrap` · `third-party`. Decisions and excerpts cite the id.
- **Kept excerpt** — `sources/kept/<topic>-<what>.md` (template `kept-excerpt.template.md`), committed. Its body
  is the verbatim quote; its frontmatter (optional, flat) says where it was said:

  | field | |
  |---|---|
  | `channel` | CLOSED: `call` · `meeting` · `email` · `slack` · `chat` · `whatsapp` · `doc` · `figma` · `ticket` · `other` |
  | `platform` | the tool, as a reader knows it — `Google Meet`, `Gmail`, `Slack · <workspace>` |
  | `where` | a DESCRIPTION of the place — the meeting and minute, the channel and thread date, the email subject. **Never a URL.** |
  | `on` | `yyyy-mm-dd`, the day it was said |
  | `said_by` | people ids of whoever said the quoted words |
  | `held_by` | **internal, optional** — who holds the original, for the team to answer a client who asks for it. It never reaches the Explorer, its index or Ask: those are built from a whitelist that leaves it out. |

- **On the decision** — `domain`, `decided_by` / `proposed_by` / `consulted`, and `evidence` (the table above).

`check` counts what is MISSING in one census line — decisions that name who decided (by side), that rest on a
quote, whose quote says where it was said, that carry a domain — and reports, never blocks, what is WRONG: an
unknown `domain`, `channel`, `moment` or `org`; a person id nobody registered; a tagged excerpt with no date or no speaker; a `decided_by` that disagrees with who is quoted at the `decided` moment;
and **any URL** in an excerpt or an evidence entry. A link that slipped into an excerpt is also redacted from
every published surface until someone removes it.

## Id conventions (stated, because they were only discoverable by inspection)

| type | id | file |
|---|---|---|
| capability | `03-capability-<slug>` | `03-capability-specs/<slug>.md` (or `03-capability-<slug>.md`) |
| user story | `03-us-<slug>` | `03-capability-specs/03-us-<slug>.md` |
| decision | `07-decision-<nnnn>-<slug>` | `07-decision-log/<nnnn>.md` |
| estimation | `10-estimation-<n>` (written by `estimation.mjs run`) | `10-estimations/10-estimation-<n>.md` |

Ids are **conventions, not enforced patterns** — the checker enforces that every reference *resolves*
(`related`, `capability`, `depends_on`, `supersedes`), not what the strings look like. The consequence:
consistency within one Ground Truth is mandatory in practice, because a second scheme breaks `related:`
resolution on the first cross-reference. Follow the table; do not invent locally.
