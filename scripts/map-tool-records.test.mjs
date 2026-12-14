import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { loadModules } from './guide-content.mjs';

const [{ IslandRun, useIslandRun }, { default: RunNote }, { default: PrisonerCodes },
  { prisonerNumbers }, { gameStartAngle, isSet }, { originsLightningSwitches }] = await loadModules([
  'maps/zetsubou-no-shima/src/components/IslandRun.jsx', 'shared/guide/RunNote.jsx',
  'maps/mob-of-the-dead/src/components/PrisonerCodes.jsx', 'maps/mob-of-the-dead/src/data/mobGuide.js',
  'maps/origins/src/components/SwitchDial.jsx', 'shared/data/originsLightning.js',
]);

test('Zetsubou recovers the saved device field log when the tab copy is damaged', () => {
  const record = { cogs: [true, false, true], rounds: [1, 0, 3, 2], shellBed: 2, mainCrop: 1 };
  let damaged;
  globalThis.window = { sessionStorage: { getItem: () => damaged }, localStorage: { getItem: () => JSON.stringify(record) } };
  function FieldLog() {
    const { cogs, rounds, shellBed, mainCrop } = useIslandRun();
    assert.deepEqual({ cogs, rounds, shellBed, mainCrop }, record);
    return null;
  }
  try {
    for (damaged of ['{', '{}', 'null']) renderToStaticMarkup(createElement(IslandRun, null, createElement(FieldLog)));
  } finally { delete globalThis.window; }
});

test('Shadows train note preserves readable symbols beside a malformed slot', () => {
  const values = ['circle', { toString: null }, 'triangle'];
  globalThis.window = { localStorage: { getItem: () => JSON.stringify(values) } };
  try {
    const html = renderToStaticMarkup(createElement(RunNote, {
      storageKey: 'zh-soe-train-symbols', mapId: 'shadows-of-evil', label: 'Train symbols', slots: ['1', '2', '3'],
    }));
    assert.deepEqual([...html.matchAll(/value="([^"]*)"/g)].map(match => match[1]), ['circle', '', 'triangle']);
  } finally { delete globalThis.window; }
});

test('Mob restores each possible combination of accepted prisoner codes', () => {
  try {
    for (let mask = 0; mask < 2 ** prisonerNumbers.length; mask++) {
      const marked = prisonerNumbers.filter((_, index) => mask & (1 << index));
      const keys = marked.map(number => 'zh-mob-accepted-code-' + number);
      globalThis.window = { localStorage: { getItem: key => JSON.stringify(keys.includes(key)) } };
      const html = renderToStaticMarkup(createElement(PrisonerCodes));
      const checked = [...html.matchAll(/<input[^>]+>/g)].map(([input]) => input)
        .filter(input => input.includes('checked=""')).map(input => input.match(/Code (\d+) accepted/)[1]);
      assert.deepEqual(checked, marked);
    }
  } finally { delete globalThis.window; }
});

test('Origins dials accept exactly the required quarter turn on each switch', () => {
  for (const item of originsLightningSwitches) {
    for (let turns = 0; turns < 4; turns++) {
      assert.equal(isSet(item, gameStartAngle(item) + 90 * turns), turns === item.turnsFromUntouched, item.id);
    }
  }
});
