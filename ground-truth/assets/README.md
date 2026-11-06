# ground-truth/assets/ — visuals that are part of the model

Curated, derived images and diagrams kept from consumed documents — the architecture diagram out of a
PDF, the whiteboard photo that defined the domain, an extracted chart. **Committed and PR-reviewed like
any Ground Truth change** (unlike `sources/`, which is raw and git-ignored).

Convention: `assets/<artifact-id>/<nn>-<slug>.(png|jpg|svg)`, referenced from the artifact's `media:`
frontmatter as `ground-truth/assets/<artifact-id>/<file>` — the Explorer renders a gallery.
Extract from a PDF with: `node <rootshift>/tools/ground-truth/media.mjs pdf <file.pdf> --for <artifact-id>`.

Privacy: an asset graduates from a source only if it's shareable at this GT's audience level — when in
doubt it stays in `sources/` (ask the Operator).
