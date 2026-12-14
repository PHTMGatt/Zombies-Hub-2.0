import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { getDedicatedGuideRoute } from '../apps/hub/src/data/dedicatedGuides.js';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('the two Origins game versions resolve to independently mounted guides', () => {
  assert.equal(getDedicatedGuideRoute('origins', 'Black Ops 2'), '/maps/origins/og');
  assert.equal(getDedicatedGuideRoute('origins', 'Black Ops 3'), '/maps/origins');
  const og = read('maps/origins/og/Pages/MainGuide.tsx');
  for (const label of ['guide-grid', 'Main Steps', 'Rain Fire']) assert.ok(og.includes(label));
  assert.match(read('apps/hub/src/app/AppRoutes.jsx'), /maps\/origins\/og\/\*.*ClassicOrigins/);
});
test('the approved artwork and speedrun map have distinct homes', () => {
  assert.match(read('maps/origins/src/components/Header.tsx'), /origins-masthead/);
  const regular = read('maps/origins/src/components/LightningSwitchBoard.jsx');
  assert.doesNotMatch(regular, /OriginsMap|speedrun_switch_map/);
  assert.match(read('maps/origins/src/components/SpeedRunSwitchMap.jsx'), /speedrun_switch_map.webp/);
});
