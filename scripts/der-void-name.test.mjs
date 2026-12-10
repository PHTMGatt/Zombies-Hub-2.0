import assert from 'node:assert/strict';
import test from 'node:test';
import { read, write } from '../shared/storage.js';
import { clearBowRun, readVoidName, saveCrest, saveGlyphShape } from '../maps/der-eisendrache/src/data/bowRun.js';

test('matching a knight preserves its spoken position and previously typed clue', () => {
  const key = 'zh-de-void-name';
  write(key, { order: ['Stag', 'Horn', 'Crown'], glyphs: { Horn: 'curved line' } });
  try {
    saveGlyphShape('Horn', 'Moon');
    saveGlyphShape('Crown', 'Claw');
    const corrected = saveGlyphShape('Stag', 'Moon');
    assert.deepEqual(corrected.shapes, { Crown: 'Claw', Stag: 'Moon' });
    assert.deepEqual(readVoidName().order, ['Stag', 'Horn', 'Crown']);
    assert.equal(readVoidName().glyphs.Horn, 'curved line');
    assert.deepEqual(saveGlyphShape('Crown', 'missing'), corrected);
    assert.deepEqual(saveCrest(9, 'Horn'), corrected);
    assert.deepEqual(saveCrest(0, 'Crown').order, ['Crown', 'Horn', 'Stag']);
    assert.deepEqual(saveGlyphShape('Crown', '').shapes, { Stag: 'Moon' });
  } finally {
    clearBowRun();
  }
  assert.equal(read(key, null), null);
});

test('starting a new Der run clears ring observations and every bow pickup', () => {
  const keys = ['zh-de-bow-lookup-fire', 'zh-de-fire-ring-progress', 'zh-de-fire-burning-ring',
    ...['base', 'storm', 'fire', 'wolf', 'void'].map(bow => 'zh-de-bow-claimed-' + bow)];
  for (const key of keys) write(key, true);
  clearBowRun();
  for (const key of keys) assert.equal(read(key, null), null, key);
});
