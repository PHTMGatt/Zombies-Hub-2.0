import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { SEARCH_ENTRIES, search } from '../shared/search/searchIndex.js';

const root = resolve(import.meta.dirname, '..');
const STEP_FILES = {
  origins: 'maps/origins/src/data/originsGuide.jsx',
  'mob-of-the-dead': 'maps/mob-of-the-dead/src/data/mobGuideSteps.jsx',
  'shadows-of-evil': 'maps/shadows-of-evil/src/data/soeGuideSteps.jsx',
  'der-eisendrache': 'maps/der-eisendrache/src/data/deGuideSteps.jsx',
  'zetsubou-no-shima': 'maps/zetsubou-no-shima/src/data/zetsGuideSteps.jsx',
  'gorod-krovi': 'maps/gorod-krovi/src/data/gorodGuideSteps.jsx',
  revelations: 'maps/revelations/src/data/revGuideSteps.jsx',
};

test('every search entry that opens a guide reference points at a step that exists', () => {
  for (const entry of SEARCH_ENTRIES.filter((item) => item.stepId)) {
    const source = readFileSync(resolve(root, STEP_FILES[entry.map]), 'utf8');
    // A step is an object whose id is followed by its title (task ids are followed by label instead).
    assert.match(source, new RegExp(`id: '${entry.stepId}',\\s*\\n\\s*title:`), `${entry.map} has no step "${entry.stepId}" (search: ${entry.title})`);
  }
});

test('search results for a guide step link straight to that step (#step-id), not a ?ref sheet', () => {
  for (const entry of SEARCH_ENTRIES.filter((item) => item.stepId)) {
    assert.match(entry.to, /^\/maps\/[a-z-]+#[a-z0-9-]+$/, `${entry.title} links to ${entry.to}`);
    assert.equal(entry.to, `/maps/${entry.map}#${entry.stepId}`, `${entry.title} links to its own step`);
  }
});

test('Zetsubou equipment searches open the corresponding photographed parts list', () => {
  for (const [term, anchor] of [['gas mask', 'gas-mask'], ['shield', 'shield'], ['KT-4 parts', 'kt4'], ['masamune', 'masamune']]) {
    assert.equal(search('zns ' + term)[0]?.to, '/maps/zetsubou-no-shima/buildables#' + anchor);
  }
  assert.equal(search('zns pack a punch')[0]?.to, '/maps/zetsubou-no-shima#bunker');
});

test('the Lightning switch-board search result opens the board itself', () => {
  const entry = SEARCH_ENTRIES.find((item) => item.title.startsWith('Lightning switch board'));
  assert.equal(entry.to, '/maps/origins/lightning-staff#switches');
});

test('player-language queries land on the right reference first', () => {
  const top = (query) => search(query)[0];
  const cases = [
    ['ice staff code', 'origins', 'Ice Staff'],
    ['staff upgrades', 'origins', 'Secure the Keys (upgrade the staffs)'],
    ['gorod valves', 'gorod-krovi', 'Valve Solver'],
    ['mob trip 3 fuel', 'mob-of-the-dead', 'Fuel for trip three'],
    ['mob trip 2 fuel', 'mob-of-the-dead', 'Fuel for trip two'],
    ['mob plane parts', 'mob-of-the-dead', 'Plane parts'],
    ['DE wisps', 'der-eisendrache', 'Wisps'],
    ['soe train symbols', 'shadows-of-evil', 'Train symbol notepad'],
    ['soe speedrun', 'shadows-of-evil', 'Shadows of Evil Speed Run'],
    ['origins speedrun', 'origins', 'Speedrun route'],
    ['gk trophies', 'gorod-krovi', 'Six trophies'],
    ['zetsubou gas mask', 'zetsubou-no-shima', 'Gas Mask parts'],
    ['revelations bones', 'revelations', 'Six bones'],
    ['mob codes', 'mob-of-the-dead', 'Afterlife codes 101 · 386 · 872 · 481'],
    ['where are the dog heads', 'mob-of-the-dead', 'Cerberus heads + Hell’s Retriever'],
    ['void bow', 'der-eisendrache', 'Void Bow'],
    ['kino reels', 'kino', 'Film reels + radios'],
    ['verrückt servant', 'revelations', 'Apothicon Servant blue rocks'],
  ];
  for (const [query, map, title] of cases) {
    const hit = top(query);
    assert(hit, `"${query}" found nothing`);
    assert.equal(`${hit.map} · ${hit.title}`, `${map} · ${title}`, `"${query}"`);
  }
});

// Hub-only maps, their Black Ops editions, the Coming Soon / small-card maps and each
// map's Step details tab are searchable (2026-11-16).
test('Black Ops editions, pending guides and Step details tabs are found', () => {
  const top = (query) => search(query)[0]?.title;
  const cases = [
    ['ascension', /^Ascension · Black Ops 1/], ['tranzit', /^TranZit/], ['die rise', /^Die Rise/], ['buried', /^Buried/],
    ['the giant', /^The Giant/], ['der riese', /^Der Riese/], ['bo1 nacht', /^Nacht der Untoten · Black Ops 1/],
    ['verruckt chronicles', /^Verrückt · Black Ops 3/], ['shangri la bo3', /^Shangri-La · Black Ops 3/],
    ['gorod step details', /^Step details — Love and War/], ['five pentagon', /^Five$/], ['cotd', /^Call of the Dead/],
  ];
  for (const [query, expected] of cases) assert.match(top(query) ?? '', expected, `"${query}"`);
  assert.match(top('waw nacht') ?? '', /^Nacht der Untoten · World at War/);
  assert.match(top('verruckt world at war') ?? '', /^Verrückt · World at War/);
  const everything = search('world at war').map(entry => entry.title).join('|');
  for (const name of ['Nacht der Untoten', 'Verrückt', 'Shi No Numa', 'Der Riese']) assert(everything.includes(`${name} · World at War`), `world at war lists ${name}`);
});

test('edition searches find the correct guide or release page', () => {
  for (const [query, target] of [
    ['kino BO1', '/info/kino-der-toten?game=Black%20Ops%201'],
    ['kino Black Ops III', '/info/kino-der-toten-chronicles'],
    ['ascension BO III', '/easter-eggs/ascension?game=Black%20Ops%203'],
    ['mob Black Ops II', '/maps/mob-of-the-dead'],
    ['shadows bo3', '/maps/shadows-of-evil'], ['der eisendrache bo3', '/maps/der-eisendrache'],
    ['zetsubou bo3', '/maps/zetsubou-no-shima'], ['gorod bo3', '/maps/gorod-krovi'],
    ['revelations bo3', '/maps/revelations'],
  ]) assert.equal(search(query)[0]?.to, target, query);
});

test('a map name alone lists that map, guide first among its results', () => {
  const results = search('gorod');
  assert(results.length > 3);
  assert(results.every((entry) => entry.map === 'gorod-krovi'));
  assert.equal(results[0].kind, 'guide');
});

test('nonsense finds nothing', () => {
  assert.deepEqual(search('zzqx'), []);
  assert.deepEqual(search(''), []);
});

test('a mid-run lookup lands on the corresponding tool or room reference in all seven guides', () => {
  const targets = [
    ['origins piano chords', '/maps/origins/lightning-staff?from=upgrade-staffs#puzzle'],
    ['mob plane parts', '/maps/mob-of-the-dead/plane?from=plane#plane'],
    ['soe train symbols', '/maps/shadows-of-evil#sword'],
    ['soe gateworms', '/maps/shadows-of-evil#rituals'],
    ['DE safe code', '/maps/der-eisendrache#past-lab-1'],
    ['DE open safe', '/maps/der-eisendrache#death-ray-safe'],
    ['DE simon says', '/maps/der-eisendrache#simon-vril'],
    ['DE terminal symbols', '/maps/der-eisendrache#simon-vril'],
    ['zets plant cycles', '/maps/zetsubou-no-shima#plant-cycles'],
    ['zets blue water plant', '/maps/zetsubou-no-shima/cogs/2?from=cog-2#plant-cycles'],
    ['zets rainbow water plant', '/maps/zetsubou-no-shima/buildables?from=masamune#plant-cycles'],
    ['gorod valves', '/maps/gorod-krovi/valves?from=valves#valve-network'],
    ['rev rune locations', '/maps/revelations/sound-step?from=runes#rune-spots'],
  ];
  for (const [query, target] of targets) assert.equal(search(query)[0]?.to, target, query);
});

test('Der bow and puzzle searches open the matching bow with its quest return', () => {
  const base = '/maps/der-eisendrache';
  for (const query of ['bows', 'DE bow upgrades', 'upgrade bow']) {
    assert.equal(search(query)[0]?.to, base + '#upgrade-bow', query);
  }
  assert.equal(search('DE feed dragons')[0]?.to, base + '#base-bow');
  for (const [query, path] of [
    ['base bow', 'base?from=base-bow'], ['Wrath of the Ancients', 'base?from=base-bow'],
    ['storm bow', 'electric?from=upgrade-bow'], ['lightning bow', 'electric?from=upgrade-bow'],
    ['electric bow', 'electric?from=upgrade-bow'], ['fire bow', 'fire?from=upgrade-bow'],
    ['wolf bow', 'wolf?from=upgrade-bow'], ['void bow', 'void?from=upgrade-bow'],
    ['storm bonfires', 'electric?from=upgrade-bow&lookup=1#bow-bonfires'],
    ['fire fireplace', 'fire?from=upgrade-bow&lookup=1#bow-fireplace'],
    ['Wolf paintings', 'wolf?from=upgrade-bow&lookup=1#bow-paintings'],
    ['void skulls', 'void?from=upgrade-bow&lookup=1#bow-skulls'],
    ['fire bow rings', 'fire?from=upgrade-bow&lookup=1#bow-airborne-rings'],
    ['urn shots', 'electric?from=upgrade-bow&lookup=1#bow-electrify'],
    ['wolf bones', 'wolf?from=upgrade-bow&lookup=1#bow-dig-sites'],
    ['knight crests', 'void?from=upgrade-bow&lookup=1#bow-crests'],
    ['void name', 'void?from=upgrade-bow&lookup=1#bow-name'],
  ]) {
    assert.equal(search(query)[0]?.to, base + '/bows/' + path, query);
  }
});
