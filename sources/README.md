# sources/ — drop everything here

Prototypes, PRDs, PDFs, docs, decks, call transcriptions, screenshots.
Any format, any age, any mess.

The intake (gt-interviewer) catalogues every file and cites it in the
Ground Truth it drafts. Everything here is **git-ignored by default**
(`sources/*` in .gitignore; this README excepted) — project-private,
read in place, never committed.

## `sources/_work/` — the scratch space, invisible to the census

Anything an agent or operator needs mid-task — probes, backups, notes-in-progress — goes here (or in any
`_`-prefixed entry). The source-coverage census skips it, so scratch never reads as an unextracted
source. It is still git-ignored like the rest of `sources/`.

## `sources/kept/` — the one exception, and it IS committed

Raw sources are ephemeral: confidential, large, and gone from a fresh
clone. That is fine for most of them, because the approved derived work
carries the model. It is not fine for the handful of quotes a decision
actually rests on — cite one of those from an ignored file and nobody
but the laptop that did the intake can ever check it.

So when a quote is load-bearing, **preserve the excerpt** here:

```
sources/kept/<topic>-<what>.md      e.g. sources/kept/discovery-quotes.md
```

A few lines, attributed and dated, verbatim — enough to re-open the
claim, small enough to commit and review. Cite THAT path, not the raw
transcript. `gt-gate` tells the two absences apart: a missing raw file
is ordinary, a missing kept excerpt is a defect.

Privacy is the same test as `ground-truth/assets/`: an excerpt graduates
out of the raw source only if it is shareable at this Ground Truth's
audience level. When in doubt, ask the Operator.
