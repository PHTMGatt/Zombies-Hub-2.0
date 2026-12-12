import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';
import { loadModules } from './guide-content.mjs';

const root = resolve(import.meta.dirname, '..');
const read = path => readFileSync(resolve(root, path), 'utf8');
const [{ bowRoutes }, { bowGuides }, { paintings }, { default: questSteps }, { resetRun, RUN_KEY }, { PROGRESS_RESET_EVENT }] = await loadModules([
  'maps/der-eisendrache/src/data/bowRoutes.js',
  'maps/der-eisendrache/src/data/bowGuides.ts',
  'maps/der-eisendrache/src/data/ritualScenes.ts',
  'maps/der-eisendrache/src/data/stepDetails.js',
  'maps/der-eisendrache/src/data/questRun.js',
  'shared/achievements/achievements.js',
]);

test('the Wisps tab carries the quest origin from a step or another reference', async () => {
  const base = '/maps/der-eisendrache';
  const cases = [
    ['#second-wisps', '?from=second-wisps'],
    ['/step-details?from=first-wisps#step-4', '?from=first-wisps'],
    ['/wisps?from=second-wisps&hunt=first', '?from=second-wisps&amp;hunt=first'],
    ['/parts', ''],
  ];
  const server = await createServer({
    root, configFile: false, appType: 'custom', server: { middlewareMode: true, ws: false },
    optimizeDeps: { noDiscovery: true, include: [] },
    ssr: { noExternal: ['react-router-dom', 'react-router'], resolve: { conditions: ['node', 'module-sync', 'module', 'development'] } },
  });
  try {
    const { MemoryRouter } = await server.ssrLoadModule('react-router-dom');
    const { default: NavBar } = await server.ssrLoadModule('/maps/der-eisendrache/src/components/NavBar.tsx');
    for (const [source, search] of cases) {
      const html = renderToStaticMarkup(createElement(MemoryRouter, { initialEntries: [base + source] }, createElement(NavBar)));
      assert.ok(html.includes('href="' + base + '/wisps' + search + '"'), source);
    }
  } finally {
    await server.close();
  }
});

test('New run notifies current-page listeners after clearing only Der progress', () => {
  const keys = [RUN_KEY, 'zh-de-safe-code', 'zh-de-storm-lit'];
  const data = new Map([...keys, 'zh-achievements', 'zh-rev-kronorium-symbols'].map(key => [key, 'saved']));
  const updates = [];
  globalThis.window = Object.assign(new EventTarget(), { localStorage: { removeItem: key => data.delete(key) } });
  try {
    window.addEventListener(PROGRESS_RESET_EVENT, event => {
      updates.push({ scope: event.detail, marks: keys.filter(key => data.has(key)) });
    });
    resetRun();
    assert.deepEqual(updates, [{ scope: { mapId: 'der-eisendrache' }, marks: [] }]);
    assert.deepEqual([...data.keys()], ['zh-achievements', 'zh-rev-kronorium-symbols']);
  } finally {
    delete globalThis.window;
  }
});

test('Der uses the ranked lobby requirement on all six guide surfaces', () => {
  const pages = {
    'components/BowNav.tsx': '<strong>Quest rule:</strong> {bowLobbyRule}',
    'pages/Home.tsx': 'goal: bowLobbyRule',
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

test('each bow route has an actionable stage at every saved bookmark in quest order', () => {
  const expected = {
    base: ['courtyard', 'church', 'pyramid', 'tomb'],
    electric: ['vane', 'bonfires', 'wall-run', 'urns', 'electrify', 'forge', 'altar'],
    fire: ['clock', 'rock', 'airborne-rings', 'feed-rings', 'fireplace', 'mounds', 'sun', 'altar'],
    wolf: ['paintings', 'broken-arrow', 'flag', 'summon', 'dig-sites', 'tomb-wall', 'altar'],
    void: ['gate', 'urn', 'skulls', 'crawlers', 'crests', 'glyphs', 'name', 'altar'],
  };
  for (const [slug, ids] of Object.entries(expected)) {
    const { prerequisite, stages } = bowRoutes[slug];
    assert.ok(prerequisite.trim(), slug);
    assert.deepEqual(stages.map(stage => stage.id), ids, slug);
    for (const stage of stages) {
      assert.ok(stage.title.trim() && stage.instruction.trim(), slug + '/' + stage.id);
    }
  }
});

test('the base feeding reference and dedicated route explain when the player can move on', () => {
  const base = questSteps.find(step => step.id === 'base-bow');
  assert.deepEqual(base.how, bowGuides.base.steps.map(step => step.title + ': ' + step.detail));
  const first = bowRoutes.base.stages[0];
  for (const copy of [base.how[0], first.instruction + ' ' + first.success]) {
    assert.match(copy, /one nearby kill.*one corpse at a time/i);
    assert.match(copy, /head crumbles/i);
  }
});

test('the Fire mound chain allows four shots and restarts at its ring next round', () => {
  const mounds = bowRoutes.fire.stages.find(stage => stage.id === 'mounds');
  assert.match(mounds.instruction, /fireplace within four shots total/i);
  assert.match(mounds.instruction, /from the lit ring.*mound your arrow leaves/i);
  assert.match(mounds.success, /three shots or fewer.*Max Ammo/i);
  assert.match(mounds.recovery, /next round.*same lit ring/i);
});

test('the Wolf painting stage and Step Details use the four photographed scenes in story order', () => {
  assert.equal(bowRoutes.wolf.stages[0].id, 'paintings');
  const clues = paintings.map(painting => painting.clue);
  const upgrade = questSteps.find(step => step.id === 'upgrade-bow');
  const wolf = upgrade.refs.find(ref => ref.type === 'tabs').tabs.find(tab => tab.id === 'wolf');
  assert.deepEqual(wolf.refs.find(ref => ref.type === 'sequence').items, clues);
  assert.equal(clues.length, 4);
  assert.match(clues[0], /throne.*wolves/i);
  assert.match(clues[1], /horseback.*flag/i);
  assert.match(clues[2], /castle.*lightning/i);
  assert.match(clues[3], /slain king.*mourn/i);
});
