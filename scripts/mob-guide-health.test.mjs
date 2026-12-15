import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { icarusParts, mobRun, prisonerNumbers } from '../maps/mob-of-the-dead/src/data/mobGuide.js';

const root = resolve(import.meta.dirname, '..');
const read = path => readFileSync(resolve(root, path), 'utf8');
// The step module is plain data in a .jsx file. Read it without starting Vite.
const source = read('maps/mob-of-the-dead/src/data/mobGuideSteps.jsx');
const { default: steps } = await import('data:text/javascript,' + encodeURIComponent(source));
const byId = Object.fromEntries(steps.map(step => [step.id, step]));

test('the Mob stage keeps all twelve original bookmarks and only short directions', () => {
  const baseline = JSON.parse(read('scripts/fixtures/guide-content.baseline.json'))['mob-of-the-dead'];
  assert.deepEqual(steps.map(step => step.id), baseline.ids);
  assert.deepEqual(steps.map(step => step.id), mobRun.map(step => step.id));
  for (const step of steps) {
    assert.ok(step.title && step.label && step.goal, step.id);
    assert.deepEqual(Object.keys(step).filter(key => !['id', 'title', 'label', 'goal', 'list'].includes(key)), []);
    for (const pair of step.list ?? []) {
      assert.equal(pair.length, 2);
      assert.ok(pair.every(value => typeof value === 'string' && value.trim()));
    }
  }
});

test('Mob keeps the pickups, bridge requirements and Afterlife sequence on the stage', () => {
  assert.match(byId.key.goal, /Original difficulty.*generator in Afterlife/);
  assert.deepEqual(byId.plane.list, icarusParts.map(({ location, name }) =>
    [location.split(' / ')[0].replace("'", '’'), name]));
  assert.equal(byId.retriever.list.length, 3);
  assert.match(byId.retriever.goal, /six zombies per head, one at a time/i);
  assert.equal(byId.skulls.list.length, 5);
  assert.match(byId.skulls.goal, /while alive/);
  assert.match(byId.spoon.goal, /bridge trip with the Retriever.*Afterlife.*Cafeteria spoon alive/);
  assert.match(byId['trip-3'].goal, /three round-trips.*free Blundergat.*Cafeteria spoon/);
  assert.deepEqual(byId.codes.goal.match(/\b\d{3}\b/g), prisonerNumbers);
  assert.match(byId.codes.goal, /in any order/);
  assert.match(byId.audio.goal, /Citadel stairs → Double Tap → Cell Block walkway → Infirmary → roof stairs/);
  assert.match(byId.flight.goal, /Co-op.*Weasel.*Afterlife/);
  assert.deepEqual(byId.flight.list, [
    ['Rooftop plane', 'One player presses Use. No fuel or prompt.'],
    ['Bridge', 'Revive in the electric chairs.'],
  ]);
  assert.match(byId.showdown.goal, /break the cycle.*continue it.*Either ending completes/);
});

test('Mob guide uses the real Icarus part locations and difficulty requirement', () => {
  const source = read('maps/mob-of-the-dead/src/data/mobGuide.js');
  assert.match(source, /(Original difficulty|does not.*Easy|not.*Easy)/i);
  assert.match(source, /Control Valve/i);
  assert.match(source, /Infirmary/i);
  assert.doesNotMatch(source, /Rooftop part:/i);
});

test("Mob Retriever guide uses Cell Block, Infirmary, Docks, and the Citadel pickup", () => {
  const source = read('maps/mob-of-the-dead/src/data/mobGuide.js');
  assert.match(source, /Cell Block/i);
  assert.match(source, /Infirmary/i);
  assert.match(source, /Docks/i);
  assert.match(source, /Citadel Tunnels/i);
  assert.doesNotMatch(source, /Hellhounds near spawn, the docks, and the rooftop/i);
  assert.doesNotMatch(source, /collect Hell's Retriever near the showers/i);
});

test('Mob skull and spoon steps point at the real pickups without calling the cafeteria spoon a Golden Spork', () => {
  const source = read('maps/mob-of-the-dead/src/data/mobGuide.js');
  assert.match(source, /third wooden.*pillar|third.*pier.*pillar/i);
  assert.match(source, /cafeteria/i);
  assert.doesNotMatch(source, /golden spork in the cafeteria/i);
});

test('Mob focused Retriever page describes the required spoon step instead of a spork shortcut', () => {
  const source = read('maps/mob-of-the-dead/src/pages/RetrieverSkulls.jsx');
  assert.match(source, /spoon/i);
  assert.doesNotMatch(source, /spoon\/spork/i);
});
