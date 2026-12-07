# Content-only port, 2026-12-07

Owner decision (Bryen, 2026-12-07, "Content only"): main keeps its current design exactly. This branch
(`opus/zh-content-1207`, from `origin/main` at `ed0eee5a`) carries over only content, gameplay data, bug fixes,
tests and source tooling from the unmerged work. Every design change waits for the design lead (Gandalf - Astra).

Sources reviewed: `gw/zh-sunday-1206` (136 commits ahead of main, includes all 32 `claude-forge` commits) and
`opus/zh-sources-1207` (the 4 commits after `ce53daf7`).

Totals: 20 ported, 5 partly ported, 72 left for Astra (design), 43 left (other).

## Notes for Bryen and Astra

- **Side Easter Eggs:** new checked step lists for Gorod Krovi, Der Eisendrache, Shadows of Evil, Mob of the Dead,
  Zetsubou No Shima and Revelations. They render with the existing `GuideSteps` component in the existing
  `side-ee-info__guide` block (as Kino already does), above main's unchanged video embed. No CSS changed.
  The "Checked against ..." source line is a plain paragraph (its muted styling is design and was left out).
- **Mob of the Dead side EE card is not on the list yet:** the card guard needs 16:9 art and the only fit is the new
  crop `MOB-side.webp` (artwork, design). The page `/side-easter-eggs/mob` is live and in search; its header uses the
  existing `Featured/MOTD.webp`.
- **Shadows of Evil Step details:** the 2026-12-07 source facts are in (data only); main's existing Step details
  page shows them. The guide-surface layout and SoE v2/v3 stay out.
- **Origins and Revelations fact fixes made on the OG pages** (`maps/*/og/`) are not here because main does not have
  those pages. Candidate data corrections for a follow-up content pass on main's own Origins wording: 8 Panzers
  (not 10-15), 30 kills per soul box, 20 kills to charge each staff pedestal, 32 kills on each Fire grate, the four
  Fire torches within 15 seconds, the Ice/Wind upgrade map challenges, Ice tombstone 3 "by the giant robot arm".
  Revelations sourced step fixes (`ca6251dd`) likewise live in og/ data.
- **Lightning switch start fixes** (`15f5c335`, `767cb60b`, `0eafb5e9`) repaired a regression from the unreviewed
  Speed Run v2 WIP; main never had that regression.
- **Map rebuilds** (Gorod four tabs, Zetsubou five tabs, Mob four tabs, Der Eisendrache castle guide) are
  information-architecture and design changes; their content rewording travels with them and waits for Astra.

## Commit table

| Commit | Subject | Status | Reason |
|---|---|---|---|
| `fef92f0f` | docs: supersede rejected design spec and lock gameplay-first guide rules | Ported | Repo rules doc (CLAUDE.md); no site change |
| `ad4c722f` | fix(origins): clarify Fire Staff torches can be lit in any order | Left (other) | Net zero: reverted by 6aeb3972 (disputed fact) |
| `8e780b6a` | test(origins): lock Fire torch any-order quick reference | Left (other) | Net zero: reverted by b5b4bd2a |
| `6aeb3972` | revert(origins): remove disputed Fire torch-order claim | Left (other) | Revert of ad4c722f; nothing to port |
| `b5b4bd2a` | test(origins): remove disputed Fire torch-order assertion | Left (other) | Revert of 8e780b6a; nothing to port |
| `751f5b35` | feat(origins,revelations): mockup A, OG headers and tabs, no Step Details links | Left (other) | Reverted by 12179d09 (net zero) |
| `12179d09` | Revert "feat(origins,revelations): mockup A, OG headers and tabs, no Step Details links" | Left (other) | Revert of 751f5b35 |
| `34c7580b` | fix(hub): key map layout art by game so BO1 and BO3 Kino show their own | Ported | Bug fix: map layout art keyed by game (BO1/BO3 Kino), with test |
| `aad38b9d` | feat(origins): restore the original main guide, header and five tabs | Left for Astra (design) | OG Origins/Revelations restore (design) |
| `6347082a` | feat(revelations): restore the OG Revelations guide (draft, do not merge) | Left for Astra (design) | OG Origins/Revelations restore (design) |
| `3158dbce` | fix(revelations): explicit font fallback while Poppins/Orbitron are not shipped (flagged) | Left for Astra (design) | OG Origins/Revelations restore (design); fonts |
| `040fa2dc` | fix(origins): main guide is the original guide, card for card | Left for Astra (design) | OG Origins/Revelations restore (design) |
| `91c8b449` | feat(origins): staff pages are the original guide's, line for line | Left for Astra (design) | OG Origins/Revelations restore (design) |
| `57a6713d` | wip: pure OG Origins + Revelations, smoke contract for OG pages | Left for Astra (design) | OG Origins/Revelations restore (design) |
| `ceeb0377` | feat(origins,revelations): pure OG Origins (faithful OG copy) + smokes for OG pages | Left for Astra (design) | OG Origins/Revelations restore (design); smokes rewritten for OG pages |
| `8ef8e7f1` | fix(revelations): render the OG pages with the OG browser defaults | Left for Astra (design) | OG Origins/Revelations restore (design) |
| `fb63622b` | style(revelations): clean up the four video tabs (16:9 player, even buttons, no carousel overlap) | Left for Astra (design) | Revelations video-tab styling |
| `87015d49` | test(content): approve the old Origins footer separator removal | Left (other) | Approved removal only needed by the OG restore |
| `6d39b9a6` | fix(origins,revelations): phone step tap shows the answer; 44px Origins tab targets | Left for Astra (design) | OG pages tap/answer behaviour + CSS |
| `340f7964` | fix(origins): let the OG header scroll away on short landscape phones | Left for Astra (design) | OG header CSS |
| `01b23d57` | feat(hub): header-coloured loading shell for the Origins and Revelations guides | Left for Astra (design) | Loading shell styling for OG guides |
| `de9d8df7` | test(smoke): Origins pins nothing at 844x390 either | Left (other) | Smoke for OG Origins header |
| `293f401e` | fix(side-ees): YouTube fallback link works for nocookie embeds | Ported | Bug fix: YouTube fallback link works for nocookie embeds |
| `7ac96f1e` | fix(origins): no desktop load jump - hold the loading band until the header font is in (CLS 0.18 -> 0.001) | Left for Astra (design) | CLS fix for the OG Origins header font (OG restore) |
| `3968f916` | content(der-eisendrache): add verified gaps - safe retry rules, Simon retries, ritual circle spots and bow tints, reward | Ported | Content: Der Eisendrache Step details gaps |
| `86ba410c` | content(gorod-krovi): add verified gaps - valve spots, KRONOS lock, challenge rules, dragon order, reward | Ported | Content: Gorod Krovi Step details gaps |
| `7d092d21` | content(shadows-of-evil): add verified gaps - ritual items, egg statues, red circles, flag and finale rules | Ported | Content: Shadows of Evil Step details gaps |
| `4ada1734` | content(zetsubou-no-shima): add verified gaps - reveal spots, Masamune route, cog locations, elevator and boss notes | Ported | Content: Zetsubou Step details gaps |
| `36d20ca9` | content(mob-of-the-dead): add verified gaps - Blundergat and window notes, frag poster, Afterlife meter pause | Ported | Content: Mob Step details gaps |
| `9c5f3b1a` | fix(gorod,mob): landscape phone titles no longer sit under the tabs; Mob shows the current tab | Left for Astra (design) | Landscape header CSS + Mob nav markup |
| `93a1a6d7` | test(content): approve 163 hub-only lines removed by the pure-OG restore | Left (other) | Approved removals for the OG restore |
| `fd487ee7` | fix(deps): npm audit fix (lockfile only): react-router 7.18.7, react-router-dom 7.18.7, cross-spawn 7.1.2 | Left (other) | package-lock.json is off limits; main already has newer advisories fix (#62) |
| `15dc327a` | WIP snapshot: Origins Main Guide remaster + Speed Run v2 (unreviewed, local only) | Left for Astra (design) | WIP Origins Main Guide remaster + Speed Run v2 (unreviewed design) |
| `93d4c088` | fix(origins): Skewer the Winged Beast before Wield a Fist of Iron; Fire staff in Ascend from Darkness | Left (other) | Fact fix on og/ MainGuide (not on main); main already orders Skewer before Fist of Iron |
| `74a1d8a6` | fix(origins): shorter Fire staff line so its icon stays beside it on phones | Left for Astra (design) | Line-length tweak for icon layout on og/ page |
| `85438403` | fix(origins): add the missing map challenge to the Ice and Wind upgrades | Left (other) | Fact fix on og/ Ice/Wind pages (not on main); main has its own staff wording; follow-up content pass |
| `9e4d7198` | test(origins): smoke expects Skewer the Winged Beast before Wield a Fist of Iron | Left (other) | Smoke for og/ step order |
| `aefb284c` | feat(origins): elemental flair on the staff tabs (sample for review) | Left for Astra (design) | Staff tab flair |
| `2ad1acf9` | style(origins): staff tab glow uses the game's own BO3 staff HUD colors | Left for Astra (design) | Staff tab colours |
| `a02e73e5` | feat(gorod): Love and War steps carry their own glance facts and how-to (no Step details data) | Left for Astra (design) | Gorod guide restructure (removes Step details data, flat-guide rebuild) |
| `8bcd3da9` | fix(origins): Ice, Fire and Wind staff steps follow Bryen's Guide Writing Standard | Left (other) | Writing pass on og/ staff pages (not on main) + CSS |
| `adfd3f12` | fix(origins): Lightning page rebalanced, wider switch cards, steps per the Guide Writing Standard | Left for Astra (design) | Lightning page layout + og/ writing |
| `dee8e8d4` | fix(origins): Main Guide steps name the seal, kill counts, pedestals and blue rock | Left (other) | Fact wording on og/ MainGuide (not on main); follow-up content pass |
| `c6ffa2ca` | test(origins): record the lines the 12-03 writing pass removed or corrected | Left (other) | Approved removals for the og/ writing pass |
| `754a0ad1` | fix(origins): Ice tombstone 3 sits by the giant robot arm (source wording) | Left (other) | og/ Ice page wording (main has no such line) |
| `f07c5f0c` | feat(gorod): own identity, four tabs from the egg, quick-reference main guide (sample) | Left for Astra (design) | Gorod own identity, four tabs (design/IA) |
| `65f0916a` | fix(gorod): valve selects fit beside the map; rendered-text approvals for removed chrome and repeats | Left (other) | Approved removals for the Gorod redesign |
| `34869eca` | fix(gorod): tab focus ring drawn inside the tab so the scrolling row doesn't clip it | Left for Astra (design) | Gorod tab CSS |
| `ff64dfbf` | fix(gorod): valves columns finish together; Reset beside the result so the selects never clip | Left for Astra (design) | Gorod valves layout |
| `15f5c335` | fix(origins): Lightning switches start where the game starts them; Speed Run shows the turn counts again | Left (other) | Fixes a Speed Run v2 regression; main already starts switches at match start with turn counts |
| `dbbfe3c7` | fix(origins): Main Guide Panzer, soul box and Raise Hell counts from the game scripts | Left (other) | Counts fix on og/ MainGuide (8 Panzers, 30 kills per soul box); main lacks those lines; follow-up content pass |
| `583bcfec` | fix(origins): staff pages: 20-kill pedestal charge, Fire grates and torches, Wind smoke balls | Left (other) | og/ staff page facts (20-kill pedestal, 32 per grate, 15 s torches); main wording differs; follow-up content pass |
| `33d88fc6` | fix(origins): 44px phone taps for the Kronorium link and the Speed Run back link, nothing moves | Left for Astra (design) | Tap-target CSS on og/ + Speed Run |
| `767cb60b` | fix(origins): Speed Run switch board starts where the game starts the switches | Left (other) | Fixes a Speed Run v2 regression; main already correct |
| `cb20439f` | fix(origins): staff steps in Bryen's minimal wording | Left (other) | og/ staff wording pass (not on main) |
| `d5ab578c` | style(origins): Lightning puts the Piano Code Chart first, switches in a plain panel | Left for Astra (design) | Lightning page layout |
| `0eafb5e9` | fix(origins): Speed Run spawn step says spin the Lightning dial twice again | Left (other) | Main already says spin the spawn dial twice |
| `c648035e` | feat(zetsubou): five-tab Seeds of Doubt guide shaped by the egg | Left for Astra (design) | Zetsubou five-tab rebuild (design/IA) |
| `e882ab23` | test(zetsubou): smoke and health checks follow the five tabs | Left (other) | Smokes for the Zetsubou rebuild |
| `0ab27915` | test(zetsubou): record where every removed guide line went | Left (other) | Removals for the Zetsubou rebuild |
| `4b1255a6` | fix(zetsubou): keep the hub's flat-guide hooks, wider step links, landed marker | Left for Astra (design) | Zetsubou rebuild CSS/markup |
| `304d33e9` | test(mob): approve the lines the 12-03 Mob pass rewords, moves or corrects | Left (other) | Removals for the Mob rebuild |
| `9ee9b8e3` | feat(mob): own header, four tabs from the egg, quick-reference main guide | Left for Astra (design) | Mob own header, four tabs (design/IA) |
| `f57d3a1c` | docs(gorod): writing pass subset - shorter boss and trophy page lines | Left (other) | Gorod writing pass; reverted word for word by aaa1737b/299a0bd8 |
| `03ea614d` | feat(der-eisendrache): castle guide with five tabs from the egg, script-checked facts | Left for Astra (design) | Der Eisendrache castle guide rebuild |
| `3a29fbef` | test(der-eisendrache): browser smoke for the five tabs, redirects and safe-code read-out | Left (other) | Smoke for the DE rebuild |
| `fa17647d` | fix(der-eisendrache): fact labels are plain text, so a step's only heading is its title | Left for Astra (design) | DE rebuild markup |
| `495f2d7c` | Uniform VideoCard for Main EE and Side EE videos (shared/ui/VideoCard) | Left for Astra (design) | Shared VideoCard (visual component) |
| `62d0dbfa` | Hub main nav: Rajdhani tabs with flush indicator, labelled Search, two-row phone bar | Left for Astra (design) | Hub nav redesign |
| `38343b3a` | Revelations: use the shared VideoCard in the 4 video tabs (separate so it can be dropped) | Left for Astra (design) | VideoCard in OG Revelations |
| `048867fb` | Shared fixes: route-driven search, prerender, content-smoke and tab-name checks | Left (other) | Search/prerender/smoke tooling for redirected Step details pages (main still has them) |
| `3934cd96` | Hub pages: one card anatomy (map tiles, Side EE tiles, map info) + squared filter buttons | Left for Astra (design) | Hub card anatomy CSS |
| `390506d5` | Side EE embed fallback line back; map info variant picked by one tested helper | Partly ported | mapVariant helper + map-info test ported; Side EE fallback CSS/VideoCard left |
| `c34d1ba7` | Map audit: list Ascension under Zombies Chronicles (all eight remasters), with a test | Ported | Data: Ascension listed under Zombies Chronicles, with test |
| `67926a6f` | Home baseline: 36 maps / 19 main EE maps after Chronicles Ascension (Gandalf's call) | Ported | Rendered baseline counts after Ascension |
| `a56f14db` | All Maps + Main EE baselines: counts after Chronicles Ascension (36 maps / BO3 15; 19 EE maps / BO3 10), Gandalf's call | Ported | Rendered baseline counts after Ascension |
| `bdadddda` | Merge remote-tracking branch 'origin/claude-forge' into gw/zh-sunday-1206 | Left (other) | Merge commit (claude-forge into Sunday); its commits are listed individually |
| `434cc59c` | Merge gw/zetsubou-no-shima-1203 into Sunday integration | Left (other) | Merge commit (Zetsubou rebuild) |
| `855eeb8e` | Merge gw/mob-of-the-dead-1203 into Sunday integration | Left (other) | Merge commit (Mob rebuild) |
| `1b8f20bf` | Merge gw/der-eisendrache-1203 into Sunday integration | Left (other) | Merge commit (DE rebuild) |
| `5f0f4bfa` | Merge gw/gorod-krovi-1203 into Sunday integration | Left (other) | Merge commit (Gorod rebuild) |
| `ca6251dd` | fix(revelations): sourced step fixes, bone list and landmark lines on the OG pickers | Left (other) | Sourced Revelations fixes live in og/ data (OG restore) + CSS; not on main |
| `8c73b256` | fix(revelations): the tombstone code (2-3-1-4) never breaks across lines | Left for Astra (design) | OG Revelations CSS |
| `98d407bf` | docs(revelations): writing pass - shorter steps and tips, same facts | Left (other) | Writing pass on og/ Revelations (not on main) |
| `829c3267` | Hold Der Eisendrache out of the Sunday integration for now | Left (other) | Holds DE rebuild out (net effect on DE: none) |
| `fc45861f` | Integration fixes: Mob tab names, no search entries for redirected Step details pages | Left (other) | Fixes for the Mob rebuild tab names / redirects |
| `c089e190` | Hub nav: Guides menu puts every guide one tap away; 44px phone Search | Left for Astra (design) | Hub Guides menu (navigation redesign) |
| `2ceb6631` | Shadows of Evil side page: Apothicon Servant build, meatball farm, Noir filter, round skip, song | Partly ported | SoE side EE data ported; VideoCard/fallback styling left |
| `d1bcb4bc` | Hub readability: no label under 12px on Home and All Maps; 44px footer Source link | Left for Astra (design) | Hub readability CSS |
| `fc62fa81` | Search smoke: a step fully on screen at the page's scroll end counts as in view; Side EE step lists per map | Partly ported | Side EE step-list table ported (inside the side EE commit); search smoke tweak for the Mob rebuild left |
| `4b42b065` | Gorod Step details redirects to its step like Mob and Zetsubou; smokes follow the tap-to-play VideoCard | Left (other) | Gorod Step details redirect + VideoCard smokes (follow redesign) |
| `aaa1737b` | fix(gorod): keep the two trophy page lines word for word | Left (other) | Restores Gorod lines changed by f57d3a1c (net zero on main) |
| `0524c9c7` | Search smoke: check Shadows of Evil Step details (Gorod's now redirects) | Left (other) | Search smoke follows the Gorod redirect |
| `299a0bd8` | fix(gorod): keep the five boss page lines word for word | Left (other) | Restores Gorod lines changed by f57d3a1c (net zero on main) |
| `0f116dca` | Side EEs: Gorod Krovi and Der Eisendrache step lists, each line from 2+ guides | Ported | Side EE step lists: Gorod Krovi and Der Eisendrache |
| `ab39c8c1` | Side EE list: the Gorod, DE and SoE cards name their new step lists | Ported | Side EE card details name the new step lists |
| `50e74d48` | SoE side page: answer Bryen's meatball Servant-farm question | Ported | SoE side EE meatball Servant-farm answer |
| `3fea89f5` | Side EEs: Mob of the Dead, Zetsubou No Shima and Revelations pages | Partly ported | Mob/Zetsubou/Revelations side EE pages, metadata, search ported; Mob list card left (needs new 16:9 art) |
| `5573b998` | Side EEs: Mob card uses a 16:9 crop of its guide's Alcatraz art; smoke counts 8 cards | Left for Astra (design) | New MOB-side.webp crop (artwork) for the Mob card |
| `49900fee` | Mob steps: Creative-Design-Reviewer hooks (no visual change at defaults) | Left for Astra (design) | Creative-Design-Reviewer hook/registry (design) |
| `71765ca7` | CDR markers: hub nav and the Origins header, steps and tips (attributes only) | Left for Astra (design) | Creative-Design-Reviewer hook/registry (design) |
| `78ffb26a` | cdr.json: Zombies now owns the Creative-Design-Reviewer registry (copy of registry/zombies.json) | Left for Astra (design) | Creative-Design-Reviewer hook/registry (design) |
| `a8e080b9` | CDR marker: Mob of the Dead header (data-cdr="motd-header", attribute only) | Left for Astra (design) | Creative-Design-Reviewer hook/registry (design) |
| `7d8d4260` | cdr.json: register the Mob of the Dead header (motd-header) with Zombies variants | Left for Astra (design) | Creative-Design-Reviewer hook/registry (design) |
| `1962fbd6` | cdr.json: per-section size ranges (bps) matching each section's own CSS | Left for Astra (design) | Creative-Design-Reviewer hook/registry (design) |
| `c19d5e71` | CDR hooks: Revelations header, nav and the video-tab data block (no visual change) | Left for Astra (design) | Creative-Design-Reviewer hook/registry (design) |
| `d6f66f58` | cdr.json: register Revelations (rev-header, rev-nav, rev-data) with Zombies variants | Left for Astra (design) | Creative-Design-Reviewer hook/registry (design) |
| `e9c94463` | Hub counts: Full guides chip counts guides (7), not cards (8); drift test for every Hub count | Ported | Bug fix: Full guides chip counts guides, with Hub count drift test |
| `99a56f2c` | Bryen's CDR picks become BASE: glass hub bar, Origins tab chips, flat cards, Mob steps read down | Left for Astra (design) | Bryen's CDR picks become BASE |
| `6619e7c5` | cdr.json: round-1 picks are BASE, fresh V1-V3 for hub-nav, Origins header/steps/tips and Mob steps | Left for Astra (design) | Creative-Design-Reviewer hook/registry (design) |
| `74afcc61` | CDR hooks: Shadows of Evil header, tabs and main steps (no visual change) | Left for Astra (design) | Creative-Design-Reviewer hook/registry (design) |
| `8750461e` | cdr.json: Shadows of Evil page (header, guide tabs, main steps) with BASE per size and V1-V3 | Left for Astra (design) | Creative-Design-Reviewer hook/registry (design) |
| `1909bf89` | CDR hooks: Der Eisendrache header, guide tabs and main steps (no visual change) | Left for Astra (design) | Creative-Design-Reviewer hook/registry (design) |
| `a15ce66c` | cdr.json: Der Eisendrache page (header, tabs, steps) + two-column split fix (.49) | Left for Astra (design) | Creative-Design-Reviewer hook/registry (design) |
| `675ffe7b` | zetsubou: CDR markers on header, tabs and main guide (no visual change) | Left for Astra (design) | Creative-Design-Reviewer hook/registry (design) |
| `7dbd44ae` | cdr.json: Zetsubou No Shima page (header, tabs, main guide) | Left for Astra (design) | Creative-Design-Reviewer hook/registry (design) |
| `9c50c4f2` | gorod-krovi: CDR markers on header, tabs and main guide (no visual change) | Left for Astra (design) | Creative-Design-Reviewer hook/registry (design) |
| `424431a2` | cdr.json: Gorod Krovi page (header, tabs, main guide) | Left for Astra (design) | Creative-Design-Reviewer hook/registry (design) |
| `ff46f66c` | revelations: CDR marker on the main guide step list + answer (no visual change) | Left for Astra (design) | Creative-Design-Reviewer hook/registry (design) |
| `0e295f48` | cdr.json: Revelations main guide steps section (live og/ step selector) | Left for Astra (design) | Creative-Design-Reviewer hook/registry (design) |
| `147fad28` | zetsubou + gorod-krovi: CDR markers on the tab pages (no visual change) | Left for Astra (design) | Creative-Design-Reviewer hook/registry (design) |
| `f0106075` | cdr.json: Zetsubou (4) and Gorod Krovi (3) tab pages | Left for Astra (design) | Creative-Design-Reviewer hook/registry (design) |
| `7fa2d64e` | der-eisendrache: CDR markers on the tab pages and the bows layout (no visual change) | Left for Astra (design) | Creative-Design-Reviewer hook/registry (design) |
| `38b330f2` | cdr.json: Der Eisendrache tab pages (bows x6, wisps, gear, boss, step details) | Left for Astra (design) | Creative-Design-Reviewer hook/registry (design) |
| `7a72b0f8` | CDR markers: Mob tab pages, Origins staff grids, SoE step details | Left for Astra (design) | Creative-Design-Reviewer hook/registry (design) |
| `11ad5aae` | cdr.json: Mob, Origins staff and SoE step details tab pages | Left for Astra (design) | Creative-Design-Reviewer hook/registry (design) |
| `32ca719e` | fix(guides): space between 'I completed this Easter Egg' and 'Side Easter Egg video' on DE and SoE | Left for Astra (design) | Spacing CSS on DE/SoE |
| `ac2b5d9c` | CDR markers: Origins Speed Run header, route and cards | Left for Astra (design) | Creative-Design-Reviewer hook/registry (design) |
| `788e5d7b` | cdr.json: Origins Speed Run pages (route, prep, lightning) | Left for Astra (design) | Creative-Design-Reviewer hook/registry (design) |
| `daf0e427` | Gorod Valves: CDR hooks per component + ?green=&cylinder= solver prefill | Left for Astra (design) | Creative-Design-Reviewer hook/registry (design) + valve prefill feature tied to it |
| `daaa34e0` | cdr.json: Gorod Valves pilot, six parts with their own variants, type and hook root | Left for Astra (design) | Creative-Design-Reviewer hook/registry (design) |
| `abf0fd90` | SoE side EEs: add second song, free 500, donut mines, Li'l Arnies, shield, Margwa Mask, golden Civil Protector, jumpscare | Ported | SoE side EEs: second song, free 500, donut mines, Li'l Arnies, shield, Margwa Mask and more |
| `9e16f74b` | Guide surface system: shared header band, blurred body, gloss card, intro and chips | Left for Astra (design) | Guide surface system |
| `9265114e` | Shadows of Evil: first map on the guide surface system, plus source facts in Step details | Partly ported | SoE Step details source facts (data file) ported; guide-surface layout left |
| `142feebd` | SoE: Bryen's art, blurred header/footer, light-blur body, smoked cards | Left for Astra (design) | SoE art and blur |
| `ce53daf7` | SoE v3: dense main guide, one Step details layout per mechanic | Left for Astra (design) | SoE v3 layouts |
| `b712acea` | Source intake for wiki articles and Easter Egg transcripts (opus/zh-sources-1207) | Ported | Tooling + cited fact sheets |
| `1361ea39` | Sources: speedrun kind and sheets, Missing from the guide section (opus/zh-sources-1207) | Ported | Tooling + cited fact sheets |
| `9ed5918d` | Sources batch 1: SoE and Origins EE sheets, SoE speedrun sheet (opus/zh-sources-1207) | Ported | Tooling + cited fact sheets |
| `be0e1ced` | docs(sources): Origins speedrun fact sheet (opus/zh-sources-1207) | Ported | Tooling + cited fact sheets |
