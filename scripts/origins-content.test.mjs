import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { BASELINE_PATH, guideStrings, loadModules } from './guide-content.mjs';

// Origins' content model for the field-sheet redesign: same steps, tracker remnants gone, facts kept.
const root = resolve(import.meta.dirname, '..');
const baseline = JSON.parse(readFileSync(BASELINE_PATH, 'utf8')).origins;
const staffBaseline = JSON.parse(readFileSync(resolve(root, 'scripts/fixtures/origins-staff-pages.baseline.json'), 'utf8'));
const [guideModule, staffModule, detailsModule] = await loadModules(['maps/origins/src/data/originsGuide.jsx', 'maps/origins/src/data/originsStaffPages.js', 'maps/origins/src/data/stepDetails.js']);
const steps = guideModule.default;
const staffPages = staffModule.default;
// 2026-11-16 flat main guide: the short line stays on the step; warnings, how-to, refs and tips live in the Step details tab.
const details = detailsModule.default;
const strings = guideStrings({ steps, details });
const step = (id) => steps.find((item) => item.id === id);
const detail = (id) => details.find((item) => item.id === id);

const TRACKER_LABELS = [
  'Ice built', 'Fire built', 'Wind built', 'Lightning built',
  'Ice upgraded', 'Fire upgraded', 'Wind upgraded', 'Lightning upgraded',
  'Wind → Odin', 'Ice → Freya', 'Lightning → Thor', 'Fire → mound',
  'Gen 5 chest', 'Mound chest', 'Gen 6 chest', 'Juggernog chest',
];

test('origins keeps 11 steps in order', () => {
  assert.deepEqual(steps.map((item) => item.id), baseline.ids);
});

test('no tracker-only task lines remain in Origins', () => {
  assert.deepEqual([...steps, ...details].filter((item) => item.tasks).map((item) => item.id), []);
  assert.deepEqual(TRACKER_LABELS.filter((label) => strings.includes(label)), []);
});

test('the facts behind removed tracker lines are still in the steps', () => {
  const facts = ['Odin · middle robot', 'Freya · Church / Gen 6 robot', 'Thor · spawn / Gen 1–3 robot', 'Pedestal at the bottom of the mound',
    'Gen 5 footprint', 'Mound footprint', 'Church path footprint', 'Footprint behind Juggernog'];
  // 'Gen 6 footprint' was corrected to 'Church path footprint' (approved-removals.json).
  assert.deepEqual(facts.filter((fact) => !strings.includes(fact)), []);
});

test('the Main Guide carries the canonical Easter Egg names in order', () => {
  const canonical = ['Secure the Keys', 'Ascend from Darkness', 'Rain Fire', 'Unleash the Horde', 'Skewer the Winged Beast', 'Wield a Fist of Iron', 'Raise Hell', 'Freedom'];
  const titles = steps.map((item) => item.title);
  assert.deepEqual(titles.filter((title) => canonical.includes(title)), canonical);
});

// 2026-11-15 accuracy audit (origins-open-facts.md #2 and #4, audit Origins #4, #5, #7).
test('Rain Fire, the winged beast and the staff placement follow the audited facts', () => {
  assert(strings.includes('A robot’s lit foot (solo: Odin)'), 'Rain Fire details name the lit foot, with Odin as the solo route');
  assert.doesNotMatch(strings.join(' | '), /red plane|Middle robot · open foot/i);
  assert.match(step('winged-beast').goal, /plane glowing yellow/);
  assert.match(step('winged-beast').goal, /Maxis Drone the pilot drops/);
  assert.match(detail('secure-keys').critical.join(' '), /All six generators must be on when the last staff goes in/);
});

test('staff setup stays concise and the critical generator requirement remains visible', () => {
  assert.match(step('build-staffs').goal, /all four elemental staffs/i);
  assert.match(step('upgrade-staffs').goal, /all six generators together/i);
  assert.match(step('secure-keys').goal, /Wind in Odin, Ice in Freya, Lightning in Thor and Fire in the mound/);
});

test('every original step keeps its stable anchor and reference notes', () => {
  assert.deepEqual(details.map(item => item.id), steps.map(item => item.id));
  assert(steps.every(item => !item.links?.some(link => link.to.endsWith('step-details'))));
  assert(detail('rain-fire').refs.find(ref => ref.label === 'Timing').items.length > 0);
});

test('no staff mechanics in the Main Guide outside the staff tabs', () => {
  const outside = guideStrings({ steps: steps.map(({ refs, ...rest }) => ({ ...rest, refs: refs?.filter((ref) => ref.type !== 'tabs') })) }).join('\n');
  for (const word of [/\brecords?\b/i, /crystal/i, /gramophone/i, /\bpuzzle\b/i, /\bchords?\b/i, /\bswitch(es)?\b/i, /excavation rings?/i, /\borb\b/i]) {
    assert.doesNotMatch(outside, word, `Main Guide mentions ${word} in the Main Guide`);
  }
});

test('no lever-to-ring mapping is stated on any Origins page', () => {
  const text = JSON.stringify({ steps, staffPages });
  assert.doesNotMatch(text, /lever[^.]*controls/i);
  assert.doesNotMatch(text, /(top|second|bottom)[^.]*ring[^.]*lever|lever[^.]*(top|second|bottom)[^.]*ring/i);
});

test('Ice gravestones are any order and the pillar order follows the game', () => {
  assert.equal(staffPages.ice.upgrade.anyOrder.label, 'Any order');
  assert.match(staffPages.ice.upgrade.anyOrder.text, /three gravestones/);
  assert.match(staffPages.ice.puzzle.note, /Follow the order the game shows/);
});

// Bryen's December 14 facts approval, row 24: the game script counts 32 kills on each grate. The new line must be there instead.
const approvedLines = {
  'In the Crazy Place, kill about 30 zombies with the Fire Staff while they stand on the metal grates, until all four cauldrons are lit.':
    'In the Crazy Place, kill 32 zombies with the Fire Staff on each metal grate, until all four cauldrons are lit.',
};

test('staff pages keep every line they had, or the approved line in its place', () => {
  for (const [id, { lines }] of Object.entries(staffBaseline).filter(([key]) => !key.startsWith('_'))) {
    const page = staffPages[id];
    const text = JSON.stringify(page);
    const labels = page.build.map((row) => row.k);
    for (const line of lines) {
      if (line.label === 'Piano code') {
        assert(page.puzzle.pianoCode.includes(line.text), `${id}: piano chord ${line.text}`);
        continue;
      }
      const expected = approvedLines[line.text] ?? line.text;
      assert(text.includes(JSON.stringify(expected).slice(1, -1)), `${id} lost "${expected}"`);
      if (line.label && line.label !== 'Excavation') assert(labels.includes(line.label), `${id} lost the label "${line.label}"`);
    }
  }
});
