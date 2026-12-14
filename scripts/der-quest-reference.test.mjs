import assert from 'node:assert/strict';
import test from 'node:test';
import { loadModules } from './guide-content.mjs';

const [guide, details, scenes, side] = await loadModules([
  'maps/der-eisendrache/src/data/deGuide.ts',
  'maps/der-eisendrache/src/data/stepDetails.js',
  'maps/der-eisendrache/src/data/ritualScenes.ts',
  'apps/hub/src/data/sideEE/DE.js',
]);
const step = id => details.default.find(item => item.id === id);

test('each Fire circle uses the hearth shown in its credited photo', () => {
  const expected = [
    ['Death Ray circle', /church/i, 'church-fireplace.webp'],
    ['Clock Tower circle', /Supply Room/, 'supply-room-fireplace.webp'],
    ['Double Tap circle', /Samantha/, 'samantha-room-fireplace.webp'],
  ];
  for (const [i, [circle, room, filename]] of expected.entries()) {
    const path = scenes.firePaths[i];
    assert.equal(path.circle, circle);
    assert.match(path.fireplace, room);
    assert.ok(path.hearth.endsWith(filename));
  }
});

test('the second wisp hunt starts at the growl and the past-lab case uses the saved card', () => {
  const second = step('second-wisps');
  assert.match(second.how.join(' '), /next-round growl/i);
  assert.doesNotMatch(JSON.stringify(second), /six.prong|6 prongs|prime the teleporter/i);
  assert.match(second.how.join(' '), /key.card/i);
  assert.match(step('death-ray-safe').how.join(' '), /Keep the key card for the past lab/);
});

test('memory screens, crash pickup, MPD and Plunger each name the actionable object', () => {
  const memory = step('simon-vril').how.join(' ');
  assert.match(memory, /bottom screen that showed the matching symbol/);
  assert.match(memory, /snow beside the rocket debris/);
  assert.match(guide.deGuide.ending[0], /Vril Interface.*reveal the Summoning Key.*again to pick it up/);
  // Live wording until Bryen approves the proposal in zh-fact-proposals-1213.md.
  assert.match(side.deSteps.find(item => item.id === 'plunger').goal, /burns for 60 seconds and kills in one hit/);
});

test('feeding uses the crumble cue and the matching SBZ chapter', () => {
  const base = step('base-bow');
  assert.match(base.how.join(' '), /one nearby kill.*one corpse at a time/);
  assert.match(base.how.join(' '), /head crumbles/);
  assert.equal(base.video.url, 'https://www.youtube.com/watch?v=FxpIlV5dN1g&t=304s');
});

test('first-trip priming follows the elemental upgrade and the six uncharged shots target prongs', () => {
  assert.match(step('first-wisps').critical.join(' '), /elemental bow upgrade first.*uncharged shots.*six teleporter prongs/);
  const gear = JSON.stringify(step('gear'));
  assert.match(gear, /next Panzer/);
  assert.match(gear, /stair lever when it turns green/);
});
