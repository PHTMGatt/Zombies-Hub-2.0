import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const server = await createServer({
  configFile: false, envFile: false, appType: 'custom', server: { middlewareMode: true, ws: false },
  optimizeDeps: { noDiscovery: true, include: [] },
  ssr: { noExternal: ['react-router-dom', 'react-router'], resolve: { conditions: ['node', 'module-sync', 'module', 'development'] } },
});
after(() => server.close());
const { MemoryRouter } = await server.ssrLoadModule('react-router-dom');
async function render(file, entry) {
  const { default: Page } = await server.ssrLoadModule(file);
  return renderToStaticMarkup(createElement(MemoryRouter, { initialEntries: [entry] }, createElement(Page)));
}

test('tombstone order names an accessible group', async () => {
  const html = await render('/maps/revelations/src/pages/MainGuide.jsx', '/maps/revelations#engines');
  const group = html.match(/<[^>]*role="group"[^>]*>/g) ?? [];
  assert.ok(group.some(tag => tag.includes('aria-label="Tombstone order 2, 3, 1, 4"')), 'missing named tombstone group');
});

function controls(node, type) {
  if (Array.isArray(node)) return node.flatMap(child => controls(child, type));
  if (!node?.props) return [];
  return node.type === type ? [node.props] : controls(node.props.children, type);
}

test('loadout edits preserve checks from another tab', async () => {
  const { default: Prep } = await server.ssrLoadModule('/maps/origins/src/Pages/SpeedRun/SpeedRunPrep.jsx');
  const { remove } = await server.ssrLoadModule('/shared/storage.js');
  function openTab() {
    let boxes;
    renderToStaticMarkup(createElement(() => {
      boxes = controls(Prep(), 'input');
      return null;
    }));
    return boxes;
  }

  try {
    const first = openTab();
    const second = openTab();
    first[0].onChange({ target: { checked: true } });
    second[1].onChange({ target: { checked: true } });
    assert.deepEqual(openTab().slice(0, 2).map(box => box.checked), [true, true]);
    first[0].onChange({ target: { checked: false } });
    assert.deepEqual(openTab().slice(0, 2).map(box => box.checked), [false, true]);
  } finally {
    remove('zh-origins-speedrun-loadout');
  }
});

test('printing from Gear includes the twelve quest instructions in order', async () => {
  const home = '/maps/der-eisendrache/src/pages/Home.tsx';
  const base = '/maps/der-eisendrache#';
  const { default: steps } = await server.ssrLoadModule('/maps/der-eisendrache/src/data/deGuideSteps.jsx');
  const html = await render(home, base + 'gear');
  const print = html.match(/<ol class="dq-print-guide">([\s\S]*?)<\/ol>/)?.[1] ?? '';
  const articles = [...print.matchAll(/<li>([\s\S]*?)<\/li>/g)];
  assert.equal(articles.length, steps.length, 'printable quest step count');
  for (const [i, step] of steps.entries()) {
    const screen = await render(home, base + step.id);
    for (const field of ['dq-action', 'dq-goal']) {
      const line = screen.match(new RegExp('<p class="' + field + '">([^<]+)</p>'))[1];
      assert.ok(articles[i][1].includes(line), step.id + ' ' + field);
    }
  }
});

test('solving the OG panel again restores its medal after a map reset', async t => {
  const { default: Panel } = await server.ssrLoadModule('/maps/origins/og/components/LightningSwitches.jsx');
  const { getUnlocked, resetMapAchievements } = await server.ssrLoadModule('/shared/achievements/achievements.js');
  const saved = new Map();
  globalThis.window = Object.assign(new EventTarget(), {
    localStorage: { getItem: key => saved.get(key), setItem: (key, value) => saved.set(key, value) },
  });
  t.after(() => { delete globalThis.window; });

  function solve() {
    const html = renderToStaticMarkup(createElement(MemoryRouter, null, createElement(() => {
      const panel = Panel({ id: 'switches' });
      const unset = controls(panel, 'button').find(button => button['aria-label']?.includes('Not set.'));
      unset?.onClick();
      return panel;
    })));
    assert.match(html, /7 \/ 7 set/);
  }
  const medal = 'origins/speedrun-unlocked';
  solve();
  assert.ok(getUnlocked()[medal]);
  resetMapAchievements('origins');
  assert.equal(getUnlocked()[medal], undefined);
  solve();
  assert.ok(getUnlocked()[medal], 'second solve did not restore the medal');
});

test('staff Spots bookmarks land at the visible locations', async () => {
  for (const [staff, heading] of [['Wind', 'Robot heads'], ['Fire', 'Three part drops'], ['Lightning', 'Tank jumps']]) {
    const html = await render('/maps/origins/src/Pages/' + staff + 'Staff.tsx',
      '/maps/origins/' + staff.toLowerCase() + '-staff#map');
    const spots = html.split('id="map"');
    assert.equal(spots.length, 2, staff + ' has one Spots target');
    assert.ok(spots[1].includes('<h3>' + heading + '</h3>'), staff + ' Spots skips the locations');
    if (staff === 'Wind') assert.ok(spots[1].includes('Left of Church'));
  }
});

test('Black Ops 2 quest bookmarks target their OG instructions', async () => {
  const html = await render('/maps/origins/og/Pages/MainGuide.tsx', '/maps/origins/og#rain-fire');
  for (const [id, instruction] of [
    ['rain-fire', 'Rain Fire'], ['build-staffs', 'Craft All Staffs'], ['upgrade-staffs', 'Secure the Keys'],
    ['secure-keys', 'Ascend from Darkness'], ['thunder-fists', 'Obtain Thunder Fists'], ['g-strike', 'Get stone at tank station'],
    ['unleash-horde', 'Unleash the Horde'], ['winged-beast', 'Skewer the Winged Beast'],
    ['fist-of-iron', 'Wield a Fist of Iron'], ['raise-hell', 'Raise Hell'], ['freedom', 'Freedom'],
  ]) {
    const targets = html.split('id="' + id + '"');
    assert.equal(targets.length - 1, 1, 'missing or duplicate #' + id);
    assert.ok(targets[1].split('</li>')[0].includes(instruction), id);
  }
});

test('bow step links include their visible landmark in the accessible name', async () => {
  const html = await render('/maps/der-eisendrache/src/pages/bows/VoidBow.tsx', '/maps/der-eisendrache/bows/void#bow-glyphs');
  const nav = html.match(/<nav class="castle-stages"[^>]*>(.*?)<\/nav>/s)[1];
  const links = [...nav.matchAll(/<a [^>]*aria-label="([^"]+)"[^>]*>([^<]+)<\/a>/g)];
  assert.ok(links.some(([, , visible]) => visible === 'Knights'));
  for (const [, name, visible] of links) assert.ok(name.includes(visible), visible + ' missing from ' + name);
  const previous = html.match(/aria-label="(Previous:[^"]+)"[^>]*>‹ ([^<]+)<\/a>/);
  assert.ok(previous[1].includes(previous[2]), 'previous step omits its visible landmark');
});

test('the OG audio controls identify each recording before playback', async () => {
  const html = await render('/maps/origins/og/Pages/MainGuide.tsx', '/maps/origins/og');
  const players = [...html.matchAll(/<audio\b[^>]*>/g)].map(([tag]) => ({
    file: tag.match(/src="[^"]*\/([^/"]+)"/)?.[1],
    name: tag.match(/aria-label="([^"]+)"/)?.[1],
  }));
  assert.deepEqual(players, [
    { file: 'origins_robot.mp3', name: 'Origins robot audio' },
    { file: 'zombie_intro.mp3', name: 'Zombie intro audio' },
  ]);
});

test('train notes keep edits from both tabs', async t => {
  const { default: RunNote } = await server.ssrLoadModule('/shared/guide/RunNote.jsx');
  const saved = new Map();
  t.after(() => { delete globalThis.window; });
  globalThis.window = Object.assign(new EventTarget(), {
    localStorage: { getItem: key => saved.get(key), setItem: (key, value) => saved.set(key, value) },
  });
  function openNote() {
    let inputs;
    renderToStaticMarkup(createElement(() => {
      inputs = controls(RunNote({ storageKey: 'train', slots: ['Symbol 1', 'Symbol 2', 'Symbol 3'] }), 'input');
      return null;
    }));
    return inputs;
  }
  const first = openNote();
  const second = openNote();
  first[0].onChange({ target: { value: 'eye' } });
  second[1].onChange({ target: { value: 'star' } });
  assert.deepEqual(openNote().map(input => input.value), ['eye', 'star', '']);
});

test('an unmarked cog stays cleared after a quota-limited remount', async t => {
  const { IslandRun, useIslandRun } = await server.ssrLoadModule('/maps/zetsubou-no-shima/src/components/IslandRun.jsx');
  const collected = JSON.stringify({ rounds: [0, 0, 0, 0], cogs: [true, false, false], shellBed: 0, mainCrop: 0 });
  let device = collected;
  const tab = new Map();
  const session = { getItem: key => tab.get(key), setItem: (key, value) => tab.set(key, value) };
  const original = Object.getOwnPropertyDescriptor(globalThis, 'sessionStorage');
  Object.defineProperty(globalThis, 'sessionStorage', { configurable: true, value: session });
  globalThis.window = { sessionStorage: session, localStorage: {
    getItem: () => device,
    setItem: (_, value) => {
      if (value.length > collected.length) throw new Error('QuotaExceededError');
      device = value;
    },
  } };
  t.after(() => {
    delete globalThis.window;
    if (original) Object.defineProperty(globalThis, 'sessionStorage', original);
    else delete globalThis.sessionStorage;
  });
  function mount() {
    let run;
    renderToStaticMarkup(createElement(IslandRun, null, createElement(() => {
      run = useIslandRun();
      return null;
    })));
    return run;
  }
  mount().toggleCog(0);
  assert.equal(JSON.parse(device).cogs[0], true);
  assert.equal(mount().cogs[0], false, 'the device copy restored the cog');
  device = JSON.stringify({ ...JSON.parse(device), cogs: [true, true, false] });
  assert.deepEqual(mount().cogs, [true, true, false], 'a later device edit wins');
});

test('Resume keeps the four-player split return', async t => {
  const { rememberGuide } = await server.ssrLoadModule('/apps/hub/src/app/lastGuide.js');
  const { returnToRun } = await server.ssrLoadModule('/maps/shadows-of-evil/src/data/speedRun.js');
  const { read, remove } = await server.ssrLoadModule('/shared/storage.js');
  globalThis.document = { getElementById: id => id === 'step-7' };
  t.after(() => { delete globalThis.document; remove('zh-last-guide-location'); });
  rememberGuide({ pathname: '/maps/shadows-of-evil/step-details', search: '?crew=4&split=5&from=flag&via=speed-run', hash: '#step-7' });
  const resumed = new URL(read('zh-last-guide-location', null), 'https://example.test');
  assert.equal(resumed.hash, '#step-7');
  const back = returnToRun(resumed.search);
  assert.equal(back?.label, 'Back to four-player split 5');
  assert.equal(new URLSearchParams(back.to.search).get('from'), 'flag');
});

test('the shield checklist link keeps its quest step', async () => {
  const base = '/maps/zetsubou-no-shima';
  const { default: Checklist } = await server.ssrLoadModule(base + '/src/pages/Prerequisites.jsx');
  const { IslandRun } = await server.ssrLoadModule(base + '/src/components/IslandRun.jsx');
  for (const query of ['', '?from=kt4']) {
    const html = renderToStaticMarkup(createElement(MemoryRouter, { initialEntries: [base + '/prerequisites' + query] },
      createElement(IslandRun, null, createElement(Checklist))));
    const shield = html.match(/href="([^"]+)"[^>]*>Zombie Shield/);
    assert.equal(shield?.[1], base + '/buildables' + query + '#shield');
  }
});

// The accessible name of the button or link whose whole visible text is `label`.
function textControlName(html, label) {
  for (const [, , attrs, text] of html.matchAll(/<(button|a)\b([^>]*)>([^<]*)<\/\1>/g)) {
    if (text === label) return attrs.match(/\baria-label="([^"]*)"/)?.[1] ?? text;
  }
}

test('the valve map button is named Enlarge full map', async () => {
  const html = await render('/maps/gorod-krovi/src/components/ValveSolverTool.jsx', '/maps/gorod-krovi/valves');
  assert.equal(textControlName(html, 'Enlarge full map'), 'Enlarge full map');
});

// The split buttons became the tram-line step links (2026-12-14); each is still called what it says.
test('the solo Boss split is named Boss', async t => {
  globalThis.window = { matchMedia: () => ({ matches: true }) };
  t.after(() => { delete globalThis.window; });
  const html = await render('/maps/shadows-of-evil/src/pages/SpeedRunPage.jsx', '/maps/shadows-of-evil/speed-run');
  assert.equal(textControlName(html, 'Boss'), 'Boss');
});

test('every Shadows speed-run step, solo and four-player, is named what it says', async t => {
  globalThis.window = { matchMedia: () => ({ matches: true }) };
  t.after(() => { delete globalThis.window; });
  const { soloStages, crewStages } = await server.ssrLoadModule('/maps/shadows-of-evil/src/data/speedRun.js');
  for (const [query, stages] of [['', soloStages], ['?crew=4', crewStages]]) {
    const html = await render('/maps/shadows-of-evil/src/pages/SpeedRunPage.jsx', '/maps/shadows-of-evil/speed-run' + query);
    for (const { label } of stages) assert.equal(textControlName(html, label), label, (query || 'solo') + ': ' + label);
  }
});

for (const [crossing, label] of [['plane', 'Clear parts'], ['trip-2', 'Clear fuel']]) {
  test(label + ' returns focus to the first checkbox', async t => {
    const { default: FlightChecklist } = await server.ssrLoadModule('/maps/mob-of-the-dead/src/components/FlightChecklist.jsx');
    const saved = new Map();
    globalThis.window = Object.assign(new EventTarget(), {
      localStorage: { getItem: key => saved.get(key), setItem: (key, value) => saved.set(key, value) },
    });
    t.after(() => { delete globalThis.window; });
    function mount() {
      let list;
      renderToStaticMarkup(createElement(() => {
        const checklist = FlightChecklist({ crossing });
        list = checklist.type(checklist.props);
        return null;
      }));
      return list;
    }
    controls(mount(), 'input')[1].onChange({ target: { checked: true } });
    const list = mount();
    const inputs = controls(list, 'input');
    const clear = controls(list, 'button').find(button => button.children === label);
    let focused = clear;
    for (const input of inputs) {
      if (input.ref) input.ref.current = { focus: () => { focused = input; } };
    }
    clear.onClick();
    assert.ok(controls(mount(), 'input').every(input => !input.checked));
    assert.ok(focused === inputs[0], label + ' did not focus the first checkbox');
  });
}
