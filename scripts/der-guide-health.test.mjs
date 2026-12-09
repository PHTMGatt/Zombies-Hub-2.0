import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const read = path => readFileSync(resolve(root, path), 'utf8');

test('Der uses the ranked lobby requirement on all six guide surfaces', () => {
  const pages = {
    'pages/bows/BowLanding.tsx': '<strong>Quest rule:</strong> {bowLobbyRule}',
    'pages/Home.tsx': '<strong>Upgraded bows</strong> {bowLobbyRule}',
    'pages/StepDetailsPage.jsx': '<p>{bowLobbyRule}</p>',
    'data/deGuideSteps.jsx': 'goal: bowLobbyRule',
    'data/stepDetails.js': 'goal: bowLobbyRule',
    'data/deGuide.ts': '    bowLobbyRule,',
  };
  const rule = read('maps/der-eisendrache/src/data/bowReferences.ts');
  assert.ok(rule.includes('Ranked games: one upgraded bow per player (solo: one). Local/offline and unranked games: all four.'));
  for (const [file, usage] of Object.entries(pages)) {
    const source = read('maps/der-eisendrache/src/' + file);
    assert.ok(source.includes(usage), file);
    assert.doesNotMatch(source, /ranked\s*\/\s*online/i, file);
  }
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
