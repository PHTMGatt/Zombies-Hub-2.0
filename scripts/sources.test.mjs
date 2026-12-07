import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { OPEN_FLAG, RAW_DIR, SHEET_DIR } from './sources.mjs';

/*
 * Fact sheets in docs/sources/ (rules: docs/sources/README.md): front matter, a valid sources table, a citation on every
 * fact, and, where the raw text exists on this machine, no 12-word run copied from it.
 */
const SOURCE_KINDS = new Set(['wiki', 'main-ee', 'side-ee', 'speedrun', 'other']);
const CITED_SECTIONS = new Set(['Main Easter Egg', 'Side Easter Eggs', 'Speedrun', 'Conflicts', 'Missing from the guide']);
const CITATION = /\[(S\d+(?:\|S\d+)*)(?:\s+([^\]]+))?\]/g;
const LOCATOR = /^(?:\d{1,2}:\d{2}(?::\d{2})?|§.+|ch\.\s*\d+)(?:[,–-]\s*.*)?$/;

const sheets = () => readdirSync(SHEET_DIR).filter((f) => f.endsWith('.md') && !['README.md', '_TEMPLATE.md'].includes(f));

export function parseSheet(raw) {
  const text = raw.replace(/\r\n/g, '\n'); // a Windows checkout may hand the sheet over with CRLF
  const front = text.match(/^---\n([\s\S]*?)\n---\n/);
  const meta = Object.fromEntries((front?.[1] ?? '').split('\n').map((l) => l.split(/:\s*/, 2)).filter(([k, v]) => k && v));
  const sources = [];
  const facts = [];
  let section = '';
  let inTable = false;
  for (const line of text.split('\n')) {
    const h2 = line.match(/^## (.+)$/);
    if (h2) { section = h2[1].trim(); inTable = false; continue; }
    if (section === 'Sources' && line.startsWith('|')) {
      const cells = line.split('|').slice(1, -1).map((c) => c.trim());
      if (cells[0] === 'id' || /^-+$/.test(cells[0])) { inTable = true; continue; }
      if (inTable) sources.push({ id: cells[0], kind: cells[1], source: cells[2], where: cells[3], added: cells[4] });
    }
    if (CITED_SECTIONS.has(section) && /^\s*- /.test(line)) facts.push({ section, text: line.replace(/^\s*- /, '') });
  }
  return { meta, sources, facts };
}

const citations = (fact) => [...fact.matchAll(CITATION)].map((m) => ({ ids: m[1].split('|'), locator: m[2]?.trim() }));

test('there is at least one fact sheet and the template is intact', () => {
  assert(sheets().length >= 1, 'docs/sources/ has no fact sheets');
  const template = readFileSync(join(SHEET_DIR, '_TEMPLATE.md'), 'utf8');
  for (const heading of ['## Sources', '## Main Easter Egg', '## Side Easter Eggs', '## Conflicts', '## Guide changes']) {
    assert(template.includes(heading), `template lost "${heading}"`);
  }
});

for (const file of sheets()) {
  const slug = file.replace(/\.md$/, '');
  const mapSlug = slug.replace(/-speedrun$/, ''); // <map>-speedrun.md: the map's speedrun sheet
  const text = readFileSync(join(SHEET_DIR, file), 'utf8');
  const { meta, sources, facts } = parseSheet(text);

  test(`${file}: front matter and sources table`, () => {
    assert.equal(meta.map, mapSlug, 'front matter map: must match the file name (without -speedrun)');
    assert.match(meta.updated ?? '', /^\d{4}-\d{2}-\d{2}$/, 'front matter updated: YYYY-MM-DD');
    assert(sources.length >= 1, 'sources table is empty');
    const ids = sources.map((s) => s.id);
    assert.deepEqual(ids, [...new Set(ids)], 'source ids repeat');
    for (const s of sources) {
      assert.match(s.id, /^S\d+$/, `bad source id "${s.id}"`);
      assert(SOURCE_KINDS.has(s.kind), `${s.id}: kind "${s.kind}" is not one of ${[...SOURCE_KINDS].join(', ')}`);
      assert(s.source, `${s.id}: no source name`);
      assert(/^https?:\/\/\S+$/.test(s.where) || s.where === 'not recorded', `${s.id}: where must be a URL or "not recorded"`);
      assert.match(s.added ?? '', /^\d{4}-\d{2}-\d{2}$/, `${s.id}: added must be YYYY-MM-DD`);
    }
  });

  test(`${file}: every fact is cited to a listed source`, () => {
    const known = new Set(sources.map((s) => s.id));
    const problems = [];
    for (const fact of facts) {
      if (/^\(.*\)$/.test(fact.text.trim())) continue; // "(None from these sources …)" notes
      const cited = citations(fact.text);
      if (!cited.length) problems.push(`no citation: ${fact.text.slice(0, 90)}`);
      for (const c of cited) {
        c.ids.filter((id) => !known.has(id)).forEach((id) => problems.push(`unknown source ${id}: ${fact.text.slice(0, 70)}`));
        if (c.locator && !LOCATOR.test(c.locator)) problems.push(`bad locator "${c.locator}" (use 14:05, §Section or ch.3)`);
      }
    }
    assert.deepEqual(problems, []);
  });

  test(`${file}: no wording copied from the raw sources on this machine`, (t) => {
    const dir = join(RAW_DIR, mapSlug);
    if (!existsSync(dir)) { t.skip('no raw sources here'); return; }
    const words = (s) => s.toLowerCase().replace(/[^a-z0-9' ]+/g, ' ').split(/\s+/).filter(Boolean);
    const grams = new Set();
    for (const raw of readdirSync(dir)) {
      const w = words(readFileSync(join(dir, raw), 'utf8'));
      for (let i = 0; i + 12 <= w.length; i += 1) grams.add(w.slice(i, i + 12).join(' '));
    }
    const copied = facts.filter((fact) => {
      const w = words(fact.text.replace(CITATION, ''));
      for (let i = 0; i + 12 <= w.length; i += 1) if (grams.has(w.slice(i, i + 12).join(' '))) return true;
      return false;
    });
    assert.deepEqual(copied.map((f) => f.text.slice(0, 90)), [], 'rewrite these in our own words');
  });
}

test('parseSheet reads sources and cited facts; the open-flag pattern matches the guide markers', () => {
  const sample = '---\nmap: x\nupdated: 2026-12-07\n---\n## Sources\n| id | kind | source | where | added |\n| --- | --- | --- | --- | --- |\n| S1 | wiki | W | not recorded | 2026-12-07 |\n## Main Easter Egg\n- A fact. [S1 §Steps]\n## Guide changes\n- not checked\n';
  const { meta, sources, facts } = parseSheet(sample);
  assert.equal(meta.map, 'x');
  assert.equal(sources.length, 1);
  assert.deepEqual(facts.map((f) => f.text), ['A fact. [S1 §Steps]']);
  assert.deepEqual(citations(facts[0].text), [{ ids: ['S1'], locator: '§Steps' }]);
  assert(OPEN_FLAG.test('(unconfirmed: check the clip)'));
  assert(!OPEN_FLAG.test('Confirmed by two guides'));
});
