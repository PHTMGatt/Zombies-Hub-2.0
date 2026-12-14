import assert from 'node:assert/strict';
import test from 'node:test';
import { enterRune, inventoryRunes, readSymbolSlots } from '../maps/revelations/src/data/kronoriumOrder.js';

test('the four BO3 inventory positions are distinct from the randomized book order', () => {
  assert.deepEqual(inventoryRunes.map(({ number, name }) => [number, name]), [
    ['1', 'Magenta chevrons'], ['2', 'Icy blue points'], ['3', 'Gold lobes'], ['4', 'Cyan loops'],
  ]);
  const ids = inventoryRunes.map(rune => rune.number);
  const orders = new Set();
  function enterRemaining(slots, remaining) {
    if (!remaining.length) { orders.add(slots.join('')); return; }
    for (const id of remaining) {
      const next = enterRune(slots, id);
      assert.deepEqual(readSymbolSlots(next), next);
      assert.strictEqual(enterRune(next, id), next, 'Repeating a tap preserves the sequence');
      enterRemaining(next, remaining.filter(number => number !== id));
    }
  }
  enterRemaining(readSymbolSlots(null), ids);
  assert.equal(orders.size, 24);
  assert(orders.has('3124'));
});

test('earlier numeric and color notes keep their inventory positions; personal nicknames stay readable', () => {
  assert.deepEqual(readSymbolSlots([3, ' 1 ', 'Icy Blue', 'pale cyan']), ['3', '1', '2', '4']);
  assert.deepEqual(readSymbolSlots([' GOLD ', 'moon', '', 'blue']), ['3', 'moon', '', 'blue']);
  assert.deepEqual(readSymbolSlots(['pink', 'magenta', 'Cyan loops', {}]), ['1', 'magenta', '4', '']);
  assert.deepEqual(readSymbolSlots({}), ['', '', '', '']);
  assert.deepEqual(readSymbolSlots(null), ['', '', '', '']);
});

test('a note saved on the live site with two words for one rune keeps both words on screen', () => {
  // The live version stored four free-text callouts. "pink" and "purple" both name rune 1 here.
  assert.deepEqual(readSymbolSlots(['pink', 'purple', 'gold', 'cyan']), ['1', 'purple', '3', '4']);
  assert.deepEqual(readSymbolSlots(['Purple', 'Pink', '', '']), ['1', 'Pink', '', '']);
  // A number saved twice has nothing more to say: the second stays empty, as before.
  assert.deepEqual(readSymbolSlots(['1', '1', '2', 1]), ['1', '', '2', '']);
  // The repeated word is a note, not a rune: rune 1 is entered once and no open slot is invented.
  const slots = readSymbolSlots(['pink', 'purple', '', '']);
  assert.strictEqual(enterRune(slots, '1'), slots);
  assert.deepEqual(enterRune(slots, '2'), ['1', 'purple', '2', '']);
});

test('a correction fills the first open position without shifting any other callout', () => {
  const partial = ['3', '', '2', '4'];
  assert.strictEqual(enterRune(partial, '2'), partial);
  assert.strictEqual(enterRune(partial, '5'), partial);
  assert.deepEqual(enterRune(partial, '1'), ['3','1','2','4']);
  assert.deepEqual(partial, ['3','','2','4']);
  const full = ['old note','3','2','1'];
  assert.strictEqual(enterRune(full, '4'), full);
});
