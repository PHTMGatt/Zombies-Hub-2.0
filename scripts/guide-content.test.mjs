import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { BASELINE_PATH, REMOVALS_PATH, approvedDataRemoval, guideStrings, guideTabs, loadGuides } from './guide-content.mjs';

// Content captured before the guide redesign; presentation work must never drop any of it.
const baseline = JSON.parse(readFileSync(BASELINE_PATH, 'utf8'));
const removals = JSON.parse(readFileSync(REMOVALS_PATH, 'utf8'));
// A whole tabs block may leave a step only with an approved entry naming it: { tabs: '<guide>/<step>' }.
const approvedTabRemovals = new Set(
  JSON.parse(readFileSync(REMOVALS_PATH, 'utf8')).filter((entry) => entry.layer === 'data' && entry.tabs).map((entry) => entry.tabs),
);
const guides = await loadGuides();

test('every baseline guide string is still in the step data', () => {
  assert.deepEqual(guides.map((entry) => entry.guide).sort(), Object.keys(baseline).sort());
  for (const entry of guides) {
    const current = new Set(guideStrings(entry));
    const missing = baseline[entry.guide].strings.filter((text) => !current.has(text) && !approvedDataRemoval(removals, text, entry.guide));
    assert.deepEqual(missing, [], `${entry.guide} lost guide content`);
  }
});

test('a data removal naming a guide only approves that guide; one without a guide approves any', () => {
  const list = [{ layer: 'data', text: 'Shared line' }, { layer: 'data', text: 'Pen line', guide: 'shadows-of-evil' }, { layer: 'rendered', text: 'Page line' }];
  assert(approvedDataRemoval(list, 'Shared line', 'origins'));
  assert(approvedDataRemoval(list, 'Pen line', 'shadows-of-evil'));
  assert(!approvedDataRemoval(list, 'Pen line', 'der-eisendrache'), 'scoped to its own guide');
  assert(!approvedDataRemoval(list, 'Page line', 'origins'), 'rendered entries are not data approvals');
  for (const entry of removals.filter((item) => item.guide)) assert(Object.hasOwn(baseline, entry.guide), `approved removal names unknown guide "${entry.guide}"`);
});

test('step ids are unique and anchor-safe', () => {
  for (const entry of guides) {
    const ids = entry.steps.map((step) => step.id);
    assert.equal(new Set(ids).size, ids.length, `${entry.guide} has duplicate step ids`);
    for (const id of ids) assert.match(id, /^[a-z0-9-]+$/, `${entry.guide} step id "${id}" is not anchor-safe`);
  }
});

test('step order matches the baseline', () => {
  for (const entry of guides) {
    assert.deepEqual(entry.steps.map((step) => step.id), baseline[entry.guide].ids, `${entry.guide} steps were reordered`);
  }
});

test('tabs keep every tab and its own problems/links', () => {
  for (const entry of guides) {
    const current = guideTabs(entry);
    for (const before of baseline[entry.guide].tabs) {
      if (approvedTabRemovals.has(`${entry.guide}/${before.step}`)) continue;
      const now = current.find((tabs) => tabs.step === before.step && tabs.tabIds.join() === before.tabIds.join());
      assert(now, `${entry.guide} step ${before.step} lost tabs ${before.tabIds.join(', ')}`);
      for (const [tabId, strings] of Object.entries(before.perTab)) {
        for (const text of strings) assert(now.perTab[tabId].includes(text), `${entry.guide} ${before.step}/${tabId} lost "${text}"`);
      }
    }
  }
});
