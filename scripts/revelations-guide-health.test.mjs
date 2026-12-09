import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { loadModules } from './guide-content.mjs';

const root = resolve(import.meta.dirname, '..');
const read = path => readFileSync(resolve(root, path), 'utf8');

test('the compact Main Guide retains quest requirements and failure recovery on their original steps', async () => {
  const [{ default: steps }] = await loadModules(['maps/revelations/src/data/revGuideSteps.jsx']);
  const facts = {
    engines: [/four tombstones/i, /Spawn.*Der Eisendrache.*Verrückt.*Mob of the Dead/, /Nacht console.*Apothicon passes/, /three yellow sacs/i],
    keeper: [/gemstone.*Keeper head.*flag/i, /Verrückt.*Kino.*Der Eisendrache.*Origins/, /5,000/, /Li’l Arnies/, /Pack-a-Punched bullet weapon/],
    servant: [/five blue/i, /Spawn.*Shangri-La.*Verrückt.*Mob of the Dead.*Nacht/, /5,000/, /Thunder Gun/],
    'reel-1': [/Shangri-La.*Mob of the Dead.*Verrückt/, /inactive pad.*crouch/i, /step off/i, /three minutes/i, /Nacht radio/, /11[–-]13/],
    'reel-2': [/nine different wall holes/, /three Margwas/, /solo.*resets/, /bridge.*Kino stage radio/, /Max Ammo.*GobbleGums/],
    'reel-3': [/Pack-a-Punched bullet weapon/, /absorb.*upgraded Servant/, /Spawn.*Shangri-La.*Origins.*Verrückt.*Der Eisendrache.*Nacht/, /bones.*body.*upgraded Servant/, /Origins mound/],
    sophia: [/Nacht portal/, /left/i, /two blue rocks/i, /kicks you off/, /8,000/, /upstairs at Nacht/],
    eggs: [/Samantha’s bed.*Kino stage podium/, /four map regions/, /yellow nest/, /near(?:by| it)/i, /10 zombie(s| souls)/, /Gateworm/],
    runes: [/Gateworm/, /beeping/, /three possible spots/, /four runes/, /Kino projector room/],
    symbols: [/every player.*purple rift/i, /four symbols/i, /every game|each game|random/i, /inventory/, /back of the room/, /four waves of two Margwas/i, /one more per wave in co-op/, /two Max Ammos drop before/i, /next round.*new order/, /Idle Eyes/],
    throws: [/red barrel at Nacht is seventh in CodeNamePizza’s route/i, /Kino chandelier/i, /clocktower face/i, /Focusing Stone/, /Origins mound tombstone/, /open Mob cell/, /MG42.*fountain/, /Nacht red barrel/, /Melee during the teleport/],
    boss: [/Kino teleporter/, /four altars/, /10 zombie kills/, /Key.*ghost S.O.P.H.I.A./, /Shadowman.*Apothicon’s mouth/, /interact with the book/, /Death Machine/],
  };
  assert.deepEqual(steps.map(step => step.id), Object.keys(facts));
  for (const step of steps) {
    const text = [step.goal, ...step.actions, step.cue].join(' ');
    for (const fact of facts[step.id]) assert.match(text, fact, `#${step.id} must explain ${fact}`);
  }
});

test('Revelations egg step explicitly uses the Apothicon incubation nests before soul charging', () => {
  const source = read('maps/revelations/src/data/ApothiconSteps.js');
  assert.match(source, /(yellow )?(incubation )?(nest|pustule)/i);
  assert.match(source, /10 zombie souls/i);
});

test('Revelations rune arena step explicitly tells all players to enter through the Kino purple rift', () => {
  const source = read('maps/revelations/src/data/ApothiconSteps.js');
  assert.match(source, /all players/i);
  assert.match(source, /Kino/i);
  assert.match(source, /purple (rift|circle)/i);
});

test('Revelations Summoning Key reference names the exact old-map targets', () => {
  const steps = read('maps/revelations/src/data/ApothiconSteps.js');
  const data = read('maps/revelations/src/data/SummoningKey.js');
  for (const source of [steps, data]) {
    assert.match(source, /Mob.*poster/i);
    assert.match(source, /MG42/i);
    assert.match(source, /(Focusing Stone|focusing crystal)/i);
  }
});

// 2026-11-15 accuracy audit (Revelations #1, #2, #11).
test('Revelations reel 1 has the player crouch on the triangle stone while the jump pad is off', () => {
  const source = read('maps/revelations/src/data/ApothiconSteps.js');
  assert.match(source, /crouch on the triangle stone while the pad is off/i);
  assert.doesNotMatch(source, /starts the ritual by standing close/i);
});

test('Revelations puts the Kronorium on the Kino stage podium, never on "the altar"', () => {
  for (const file of ['maps/revelations/src/data/ApothiconSteps.js', 'maps/revelations/src/data/revGuideSteps.jsx']) {
    const source = read(file);
    assert.match(source, /podium/i, `${file} names the podium`);
    assert.doesNotMatch(source, /Kino altar|Kronorium on the altar/i, `${file} still says altar`);
  }
});

test('Revelations uses the in-game names: Li’l Arnie, Wunderfizz, Verrückt', () => {
  for (const file of ['maps/revelations/src/data/ApothiconSteps.js', 'maps/revelations/src/data/revGuideSteps.jsx']) {
    assert.doesNotMatch(read(file), /Little Arnie/i, `${file} says Little Arnie`);
  }
  const eggs = read('maps/revelations/src/data/eggData.js');
  assert.doesNotMatch(eggs, /Wonderfizz/i);
  assert.doesNotMatch(eggs, /Verruckt/);
});
