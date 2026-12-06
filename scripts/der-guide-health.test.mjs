import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const read = path => readFileSync(resolve(root, path), 'utf8');

test('Der main guide explicitly warns local/offline or unranked games require all four bows', () => {
  // The upgrade-bow step's line holds this warning; the Main Guide renders it (2026-11-16, kept 2026-12-03).
  const home = read('maps/der-eisendrache/src/data/deGuideSteps.jsx');
  assert.match(home, /(local|offline)/i);
  assert.match(home, /unranked/i);
  assert.match(home, /all four bows/i);
});

test('Der Fire guide states the exact four-shot fireplace limit', () => {
  const source = read('maps/der-eisendrache/src/data/bowGuides.ts');
  assert.match(source, /four (total )?shots/i);
  assert.doesNotMatch(source, /small number of shots/i);
});

test('Der Wolf guide uses the actual four painting story beats', () => {
  const source = read('maps/der-eisendrache/src/data/bowGuides.ts');
  assert.match(source, /castle[^\n]*(lightning|flames)/i);
  assert.match(source, /(slain|struck by arrows)[^\n]*(servant|mourn)/i);
  assert.doesNotMatch(source, /Battlefield\/war/);
});

// Game-script facts (t7-source zm_castle_ee.gsc, read 2026-12-03) that older versions of this guide had wrong.
test('Der main guide keeps the script-checked wisp, Simon and circle rules', () => {
  const steps = read('maps/der-eisendrache/src/data/deGuideSteps.jsx');
  const details = read('maps/der-eisendrache/src/data/stepDetails.js');
  const bows = read('maps/der-eisendrache/src/data/bowGuides.ts');
  assert.match(steps, /prongs stay primed/i, 'the second wisp cycle does not re-prime the prongs');
  assert.match(details, /prongs stay primed/i, 'a failed wisp cycle keeps the prongs');
  assert.doesNotMatch(details, /prime the teleporter again/i);
  assert.match(steps, /7 times[^\n]*8/i, 'Simon: 7 matches at one terminal, 8 at the other');
  assert.match(details, /you and the zombie both have to be inside the circle/i);
  assert.doesNotMatch(details, /do not need to be standing inside the circle/i);
  for (const kills of ['circleKills: 20', 'circleKills: 18', 'circleKills: 17', 'circleKills: 16']) assert(bows.includes(kills), kills);
});
