# Guide sources: wiki articles and Easter Egg transcripts

Every fact in a guide should trace back to a source Bryen supplied or approved. This folder holds one **fact sheet** per
map; the raw material stays out of the repo.

## Lanes
- **Opus - Main (Claude):** sources, fact sheets, guide data (`maps/*/src/data`, `apps/hub/src/data`), tests. Branch `opus/zh-sources-*`.
- **Gandalf - Astra (GPT):** layout, CSS, components, artwork. Its own branch. Opus does not touch those files; a data change that
  needs a layout change is written up for Astra, not built.

## Flow
1. Bryen supplies a source: a wiki article, a main Easter Egg video transcript, or a side Easter Egg video transcript.
2. Save it, unedited, as `sources/raw/<slug>/<kind>-<short-name>.txt`, where `<kind>` is `wiki`, `main-ee`, `side-ee` or `speedrun`.
   `sources/` is gitignored: the repo is public and the text belongs to its authors. A copy also goes to Mongo
   `mithrandir.notes` key `source:zombies:<slug>:<kind>:<short-name>` so it survives this PC.
3. `npm run sources:init -- <slug>` creates the raw folder and `docs/sources/<slug>.md` from `_TEMPLATE.md`.
4. Write the facts into the sheet **in our own words**, one fact per bullet, each with a citation (format below).
   Where sources disagree, the bullet goes under **Conflicts** with both sides; the guide keeps its wording until Bryen decides.
5. Compare the sheet with the guide data. Fix wrong facts in the data files, add missing ones, and list every change under
   **Guide changes**. The content tests (`npm test`) still guard against silent removals.
6. `npm run sources:status` shows every Easter Egg map: guide type, videos, raw sources, sheet, and lines the guide itself
   marks as unconfirmed.

## Citations
- `[S2 14:05]` source S2 at 14:05 (video), `[S1 §Rituals]` section of an article, `[S2 ch.3]` video chapter.
- `[S1]` with no locator is allowed but counted as "needs locator" by the status tool. `[S1|S2]` means one or both;
  it is only for notes merged before this format existed.
- Every bullet under Main Easter Egg, Side Easter Eggs, Speedrun, Conflicts and Missing from the guide needs at least one citation.
- Speedrun research for a map may live in its own sheet, `docs/sources/<slug>-speedrun.md` (same format, `map: <slug>`).

## Rules (checked by `scripts/sources.test.mjs`)
- Front matter `map:` matches the file name.
- Sources table: unique ids `S1, S2, …`; kind is `wiki`, `main-ee`, `side-ee`, `speedrun` or `other`; `where` is a URL or `not recorded`.
- No copying: when the raw files exist locally, any run of 12 words copied from them fails the test.
- Never invent a fact, a timestamp or a URL. If a locator or link is unknown, leave it out and say so.
