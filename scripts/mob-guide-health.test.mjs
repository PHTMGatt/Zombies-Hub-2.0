import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const read = path => readFileSync(resolve(root, path), 'utf8');
const steps = () => read('maps/mob-of-the-dead/src/data/mobGuideSteps.jsx');
const details = () => read('maps/mob-of-the-dead/src/data/stepDetails.js');

test('Mob guide uses the real Icarus part locations and difficulty requirement', () => {
  assert.match(steps(), /Original\. Easy turns the egg off/);
  const source = details();
  assert.match(source, /Control Valve — Infirmary/);
  assert.match(source, /Engine — Warden’s Office/);
  assert.doesNotMatch(source, /Rooftop part:/i);
});

test('Mob Retriever guide uses Cell Block, Infirmary, Docks, and the Citadel pickup', () => {
  const source = details();
  assert.match(source, /'Broadway Cell Block', 'Infirmary', 'Docks'/);
  assert.match(source, /Citadel Tunnels alcove/);
  assert.doesNotMatch(source, /Hellhounds near spawn, the docks, and the rooftop/i);
  assert.doesNotMatch(source, /collect Hell's Retriever near the showers/i);
});

test('Mob skull and spoon steps point at the real pickups without calling the cafeteria spoon a Golden Spork', () => {
  const source = details();
  assert.match(source, /Third wooden pier pillar/);
  assert.match(source, /From the Cafeteria window, throw Hell’s Retriever at the spoon on the table/);
  assert.doesNotMatch(source, /golden spork in the cafeteria/i);
  assert.doesNotMatch(read('maps/mob-of-the-dead/src/pages/RetrieverSkulls.jsx'), /spoon\/spork/i);
});

// Counts, timers and requirements read from the Black Ops II scripts (plutoniummod/t6-scripts, zm_prison).
test('Mob counts and requirements match the Black Ops II scripts', () => {
  const guide = steps();
  const source = details();
  assert.match(source, /survive 30 seconds/); // zm_alcatraz_sq.gsc n_dryer_cycle_duration
  assert.match(source, /within 60 seconds/); // zm_alcatraz_sq_nixie.gsc n_countdown
  assert.match(guide, /electric chairs switch on 60 seconds after the crash/); // zm_alcatraz_sq.gsc n_chairs_wait
  assert.match(guide, /feed each Cerberus head six souls/); // zm_alcatraz_weap_quest.gsc souls_received >= 6
  assert.match(guide, /take the free Blundergat/); // zm_prison_sq_bg.gsc warden_blundergat_obtained
  assert.match(source, /three bridge trips are done and the spoon and the Blundergat are taken/); // zm_prison_sq_final.gsc
  assert.match(guide, /101, 386, 872 and 481, in any order/); // zm_prison_sq_final.gsc nixie_final_codes
  assert.match(guide, /2\+ players with Weasel and nobody downed/); // zm_prison_sq_final.gsc stage_two
  assert.match(source, /2,000 health per opponent/); // zm_prison_sq_final.gsc maxhealth
  assert.match(source, /Two Brutus spawn on the bridge/); // zm_prison_sq_final.gsc n_spawns_needed
});

test('Mob has no Step details page or links (Bryen 2026-11-17)', () => {
  assert.doesNotMatch(steps(), /links:/);
  assert.doesNotMatch(read('maps/mob-of-the-dead/src/components/Nav.jsx'), /Step details/i);
  assert.match(read('maps/mob-of-the-dead/routes/MobRoutes.jsx'), /path="step-details" element={<StepDetailsRedirect \/>}/);
});
