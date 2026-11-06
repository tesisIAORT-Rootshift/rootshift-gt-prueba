# delivery-system/memory/ — committed cross-run knowledge

This folder is **committed** project knowledge (unlike the git-ignored `delivery-system/runs/` ledger).

- `insights.jsonl` — the cross-run insight ledger. One JSON object per line
  (`{ts, text, tags, source, by}`): a lesson the NEXT run should know, not a run summary. Written by
  `tools/remember.mjs`; `tools/prime.mjs` injects the top-K relevant to each story into its brief.
  Pruning marks entries `superseded` — it never deletes (the record is append-only).
- `outcomes.jsonl` — the outcomes ledger. One structured event per terminal run (outcome, gates,
  review found/held, evals, bounces), written by `tools/outcome.mjs` before the runfile archives —
  the numbers the scorecard reads. One event per run_id (`--amend` appends, never rewrites).
- `history.md` — one line per terminal run, collapsed from `runs/archive/` by
  `delivery-system/status.mjs --compact`. The tracker issue is the durable record; this is the local trail.

Do NOT add `delivery-system/memory/` to `.gitignore` — it is meant to be versioned.
