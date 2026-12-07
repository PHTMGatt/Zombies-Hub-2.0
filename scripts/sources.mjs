/*
 * Source intake for guide facts: wiki articles, main Easter Egg video transcripts and side Easter Egg transcripts that
 * Bryen supplies. Workflow and rules: docs/sources/README.md.
 *
 *   npm run sources:status            every Easter Egg map: what the site has, what sources and fact sheet exist
 *   npm run sources:status -- --json  the same as JSON
 *   npm run sources:init -- <slug>    create sources/raw/<slug>/ (local, gitignored) and docs/sources/<slug>.md
 *
 * Raw material (pasted wiki text, transcripts) is NOT committed: the repo is public and the text is someone else's.
 * Only the fact sheet is: our own wording, every fact cited to a source and a timestamp or section.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadModules } from './guide-content.mjs';

const root = resolve(import.meta.dirname, '..');
export const RAW_DIR = resolve(root, 'sources/raw');
export const SHEET_DIR = resolve(root, 'docs/sources');
export const KINDS = ['wiki', 'main-ee', 'side-ee', 'speedrun'];

// apps/hub/src/data/sideEE/index.js keys → map slugs, and each side EE data file.
export const SIDE_EE = {
  kino: { slug: 'kino-der-toten', file: 'apps/hub/src/data/sideEE/Kino.js' },
  mob: { slug: 'mob-of-the-dead', file: 'apps/hub/src/data/sideEE/MOB.js' },
  soe: { slug: 'shadows-of-evil', file: 'apps/hub/src/data/sideEE/SOE.js' },
  de: { slug: 'der-eisendrache', file: 'apps/hub/src/data/sideEE/DE.js' },
  zns: { slug: 'zetsubou-no-shima', file: 'apps/hub/src/data/sideEE/ZNS.js' },
  gk: { slug: 'gorod-krovi', file: 'apps/hub/src/data/sideEE/GK.js' },
  rev: { slug: 'revelations', file: 'apps/hub/src/data/sideEE/REV.js' },
};

// Lines in guide code that admit a fact is not settled yet ("(unconfirmed: check the clip)", "single source; re-check before…").
// Not plain "one source" / "single source": comments use those words for "the canonical file".
export const OPEN_FLAG = /\bunconfirmed\b|\bunverified\b|\bre-?check before\b|\bneeds? a second source\b|\bTODO\b/i;
const CODE = /\.(?:js|jsx|ts|tsx)$/;
// YouTube ids anywhere in a guide: full links, embeds, or an 11-character id in a video/clip field.
const VIDEO_ID = /(?:youtube(?:-nocookie)?\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})|(?:videoId|youtubeId|videoUrl|video|clip)\s*[:=]\s*['"]([A-Za-z0-9_-]{11})['"]/g;

const listFiles = (dir) => (existsSync(dir)
  ? readdirSync(dir, { withFileTypes: true })
    .filter((e) => !['node_modules', 'assets', 'public'].includes(e.name))
    .flatMap((e) => (e.isDirectory() ? listFiles(join(dir, e.name)) : [join(dir, e.name)]))
    .filter((f) => CODE.test(f))
  : []);

export function videoIds(files) {
  const ids = new Set();
  for (const file of files) for (const m of readFileSync(file, 'utf8').matchAll(VIDEO_ID)) ids.add(m[1] ?? m[2]);
  return [...ids];
}

export function openFlags(files) {
  return files.flatMap((file) => readFileSync(file, 'utf8').split('\n')
    .map((text, i) => ({ file: file.slice(root.length + 1).replaceAll('\\', '/'), line: i + 1, text: text.trim() }))
    .filter((row) => OPEN_FLAG.test(row.text)));
}

export function rawSources(slug) {
  const dir = join(RAW_DIR, slug);
  const files = existsSync(dir) ? readdirSync(dir).filter((f) => !f.startsWith('.')) : [];
  return Object.fromEntries(KINDS.map((kind) => [kind, files.filter((f) => f.startsWith(`${kind}`)).length]));
}

export async function loadRegistry() {
  const [maps, videos, sideIndex, dedicated] = await loadModules([
    'apps/hub/src/data/mapData.js',
    'apps/hub/src/data/EasterEggGuides.js',
    'apps/hub/src/data/sideEE/index.js',
    'apps/hub/src/data/dedicatedGuides.js',
  ]);
  const dedicatedSet = new Set(dedicated.dedicatedGuideSlugs);
  const videoBySlug = Object.fromEntries(videos.default.map((v) => [v.slug, v]));
  const sideBySlug = Object.fromEntries(Object.entries(SIDE_EE).map(([key, v]) => [v.slug, { key, ...v }]));
  const seen = new Set();
  return maps.default
    .filter((m) => m.isEasterEgg || dedicatedSet.has(m.slug) || sideBySlug[m.slug] || videoBySlug[m.slug])
    .filter((m) => (seen.has(m.slug) ? false : seen.add(m.slug)))
    .map((m) => {
      const side = sideBySlug[m.slug];
      const sideVideo = side ? (sideIndex.default[side.key] ?? []).find((entry) => entry.videoUrl)?.videoUrl ?? '' : '';
      const dedicatedMap = dedicatedSet.has(m.slug);
      const mapCode = dedicatedMap ? listFiles(resolve(root, `maps/${m.slug}`)) : [];
      const sideFile = side ? [resolve(root, side.file)] : [];
      const dataFiles = [
        ...(dedicatedMap ? ['src/data', 'og/data'].flatMap((d) => listFiles(resolve(root, `maps/${m.slug}/${d}`))) : []),
        ...sideFile,
      ];
      return {
        slug: m.slug,
        name: m.name,
        game: m.game,
        guide: dedicatedSet.has(m.slug) ? 'dedicated' : videoBySlug[m.slug] ? 'video page' : 'card only',
        mainVideo: videoBySlug[m.slug]?.videoUrl ?? '',
        guideClips: videoIds(mapCode).length,
        sideEE: side ? side.file : '',
        sideVideo,
        dataFiles: dataFiles.map((f) => f.slice(root.length + 1).replaceAll('\\', '/')),
        raw: rawSources(m.slug),
        sheet: existsSync(join(SHEET_DIR, `${m.slug}.md`)) ? `docs/sources/${m.slug}.md` : '',
        openFlags: openFlags([...mapCode, ...sideFile]),
      };
    });
}

export function initMap(slug, registry) {
  const entry = registry.find((m) => m.slug === slug);
  if (!entry) throw new Error(`Unknown Easter Egg map "${slug}". Known: ${registry.map((m) => m.slug).join(', ')}`);
  mkdirSync(join(RAW_DIR, slug), { recursive: true });
  const sheet = join(SHEET_DIR, `${slug}.md`);
  if (existsSync(sheet)) return { created: false, sheet };
  const template = readFileSync(join(SHEET_DIR, '_TEMPLATE.md'), 'utf8');
  writeFileSync(sheet, template.replaceAll('<slug>', slug).replaceAll('<Map name>', entry.name));
  return { created: true, sheet };
}

const mark = (n) => (n ? String(n) : '·');

function printStatus(registry) {
  const rows = registry.map((m) => [
    m.slug, m.guide, m.mainVideo ? 'yes' : '—', mark(m.guideClips), m.sideEE ? 'yes' : '—',
    mark(m.raw.wiki), mark(m.raw['main-ee']), mark(m.raw['side-ee']), m.sheet ? 'yes' : '—', mark(m.openFlags.length),
  ]);
  const head = ['map', 'guide', 'EE video page', 'clips in guide', 'side EE', 'wiki', 'main tr.', 'side tr.', 'fact sheet', 'open flags'];
  const widths = head.map((h, i) => Math.max(h.length, ...rows.map((r) => r[i].length)));
  const line = (r) => r.map((c, i) => c.padEnd(widths[i])).join('  ');
  console.log(line(head));
  console.log(widths.map((w) => '-'.repeat(w)).join('  '));
  rows.forEach((r) => console.log(line(r)));
  const flagged = registry.filter((m) => m.openFlags.length);
  if (flagged.length) {
    console.log('\nOpen flags (facts the guide itself marks as unsettled):');
    flagged.forEach((m) => m.openFlags.forEach((f) => console.log(`  ${m.slug}  ${f.file}:${f.line}  ${f.text.slice(0, 110)}`)));
  }
  console.log(`\n${registry.length} maps. Raw sources go in sources/raw/<slug>/ as wiki-*.txt, main-ee-*.txt, side-ee-*.txt (not committed).`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const args = process.argv.slice(2);
  const registry = await loadRegistry();
  if (args[0] === 'init') {
    if (!args[1]) throw new Error('Usage: npm run sources:init -- <slug>');
    const { created, sheet } = initMap(args[1], registry);
    console.log(`${created ? 'Created' : 'Already there'}: ${sheet}\nRaw folder: sources/raw/${args[1]}/`);
  } else if (args.includes('--json')) {
    console.log(JSON.stringify(registry, null, 2));
  } else {
    printStatus(registry);
  }
}
