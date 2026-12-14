import test from 'node:test';
import assert from 'node:assert/strict';
import { mobBase, mobTabs, mobTabCurrent } from '../maps/mob-of-the-dead/src/data/mobTabs.js';

const lit = (page) => mobTabs.map(([path]) => mobTabCurrent(path, mobBase + page));

test('each Mob tab is the current page on its own address', () => {
  assert.deepEqual(lit(''), ['page', undefined, undefined]);
  assert.deepEqual(lit('/'), ['page', undefined, undefined]);
  assert.deepEqual(lit('/plane'), [undefined, 'page', undefined]);
  assert.deepEqual(lit('/retriever-skulls'), [undefined, undefined, 'page']);
});

test('pages of the main quest keep the Main guide tab lit, so no Mob page is without a lit tab', () => {
  for (const page of ['/codes', '/final-step', '/step-details', '/codes/']) {
    assert.deepEqual(lit(page), ['true', undefined, undefined], page);
  }
});

test('an unknown Mob address lights nothing', () => {
  assert.deepEqual(lit('/nope'), [undefined, undefined, undefined]);
});
