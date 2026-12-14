import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { loadModules } from './guide-content.mjs';
import helmets, { helmetRules } from '../maps/revelations/src/data/helmets.js';

// Revelations hats and helmets (data contract for a later page): shape, unique ids, and citations that resolve.
const [{ revSteps }] = await loadModules(['apps/hub/src/data/sideEE/REV.js']);
const sheetText = readFileSync(new URL('../docs/sources/revelations.md', import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const table = sheetText.split('\n## Sources\n')[1].split('\n## ')[0];
const known = new Set([...table.matchAll(/^\| (S\d+) \|/gm)].map((m) => m[1]));

// Bryen approved both numbers on December 14: the game script and the wiki disagree, so each count names its source, script first.
test('the mask guide and the Hub list give both counts for the disputed helmets, game script first', () => {
  const hub = revSteps.find(step => step.id === 'hats').refs.flatMap(ref => ref.items);
  const item = name => hub.find(fact => fact.k === name).v;
  const mask = id => helmets.find(helmet => helmet.id === id);
  assert.match(item('Apothicon mask'), /10 Furies, 10 Keepers.*\(PC script\)\. Wiki: 5 Keepers/);
  assert.match(mask('apothicon').steps.join(' '), /PC script counters: .*10 Enslaved Keepers.*Wiki: 5 Enslaved Keepers/);
  assert.match(item('Fury head'), /PC script: 40 bullet kills.*Wiki: about 15 headshots/);
  assert.match(mask('fury').steps.join(' '), /PC script: 40 kills\. Wiki: about 15 headshots/);
  assert.match(item('Margwa head'), /PC script: .*all three mouths of one Margwa.*Wiki: one-shot every head/);
  assert.match(mask('margwa').steps.join(' '), /all three mouths of one Margwa \(PC script\).*Wiki: one regular, one fire and one void Margwa, one shot per head/);
  assert.match(item('Helmet of the King'), /PC script: break its gun and face plate\. Wiki: shoot its chest core/);
  assert.match(mask('king').steps.join(' '), /arm gun \(PC script\)\. The wiki and video guides shoot its chest core/);
  assert.match(item('Keeper'), /30 zombie kills/);
  assert.match(mask('keeper-skull').steps.join(' '), /30 kills.*Dire Wolf Head challenge, or kill about seven Enslaved Keepers/);
});

test('the Sources table parses', () => {
  assert(known.has('S3'), 'S3 (wiki Hats and Helmets) missing from the Sources table');
});

test('every helmet has an id, a name, an effect and steps', () => {
  assert.equal(helmets.length, 8, 'Al’s Hat plus seven unlockable heads');
  for (const h of helmets) {
    assert.match(h.id ?? '', /^[a-z0-9-]+$/, `bad id "${h.id}"`);
    assert(h.name?.trim(), `${h.id}: no name`);
    assert(h.effect?.trim(), `${h.id}: no effect`);
    assert(Array.isArray(h.steps) && h.steps.length >= 1, `${h.id}: no steps`);
    for (const s of h.steps) assert(typeof s === 'string' && s.trim(), `${h.id}: empty step`);
    assert(Array.isArray(h.notes), `${h.id}: notes must be an array`);
  }
  assert(helmetRules.every((r) => typeof r === 'string' && r.trim()));
});

test('helmet ids are unique', () => {
  const ids = helmets.map((h) => h.id);
  assert.deepEqual(ids, [...new Set(ids)]);
});

test('every helmet source id is in revelations.md’s Sources table', () => {
  for (const h of helmets) {
    assert(h.sources?.length >= 1, `${h.id}: no sources`);
    for (const id of h.sources) assert(known.has(id), `${h.id}: unknown source ${id}`);
  }
});
