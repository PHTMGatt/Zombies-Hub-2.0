import test from 'node:test';
import assert from 'node:assert/strict';
import { mobBase, mobTabs, mobTabCurrent } from '../maps/mob-of-the-dead/src/data/mobTabs.js';
import { mobRun } from '../maps/mob-of-the-dead/src/data/mobGuide.js';
import { guideTabLinks, stepOrigin } from '../shared/guide/stepLinks.js';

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

test('both Mob tabs take every stage bookmark with them and return to the same step', () => {
  for (const [index, { id }] of mobRun.entries()) {
    const fromStage = guideTabLinks(mobBase, { pathname: mobBase, hash: '#' + id }, mobRun);
    for (const [path] of mobTabs.slice(1)) {
      const tab = new URL(fromStage(mobBase + path), 'https://local.test');
      assert.equal(tab.pathname, mobBase + path);
      assert.equal(stepOrigin(tab.search, mobRun)?.number, index + 1);
      assert.equal(guideTabLinks(mobBase, tab, mobRun)(mobBase), mobBase + '#' + id);
    }
  }
});
