// Left to right under “Runes of Creation” in the BO3 Tab inventory (CodeNamePizza, 9:06).
export const inventoryRunes = [
  { number: '1', name: 'Magenta chevrons', aliases: ['pink', 'purple', 'magenta'] },
  { number: '2', name: 'Icy blue points', aliases: ['icy blue', 'ice blue'] },
  { number: '3', name: 'Gold lobes', aliases: ['gold', 'yellow'] },
  { number: '4', name: 'Cyan loops', aliases: ['cyan', 'pale cyan', 'teardrop'] },
];

// The first published version reads this record as a plain list of four, so the tap order has a record of its own.
export const symbolNoteKey = 'zh-rev-kronorium-symbols';
export const symbolHistoryKey = 'zh-rev-kronorium-history';

export function readSymbolSlots(saved) {
  const values = Array.isArray(saved) ? saved : saved?.slots;
  const seen = new Set();
  return inventoryRunes.map((_, index) => {
    const value = Array.isArray(values) ? values[index] : '';
    if (typeof value !== 'string' && typeof value !== 'number') return '';
    const text = String(value).trim();
    const key = text.toLowerCase();
    const rune = inventoryRunes.find(({ number, name, aliases }) =>
      key === number || key === name.toLowerCase() || aliases.includes(key));
    // Old free-text notes may be personal nicknames. Keep them in their original slots.
    if (!rune) return typeof value === 'string' ? text : '';
    // A second word for a rune already entered (a live-site note with "pink" and "purple") stays as written.
    if (seen.has(rune.number)) return typeof value === 'string' && key !== rune.number ? text : '';
    seen.add(rune.number);
    return rune.number;
  });
}

export function readRuneNote(saved, taps) {
  const slots = readSymbolSlots(saved);
  const filled = slots.map((_, i) => i).filter(i => slots[i]);
  const history = Array.isArray(taps) ? [...new Set(taps.filter(i => filled.includes(i)))] : [];
  // Older notes only have the four slots. Keep their left-to-right fallback
  // while giving subsequent corrections their actual tap order.
  return { slots, history: [...filled.filter(i => !history.includes(i)), ...history] };
}

export function enterRune(slots, number) {
  const nextSlot = slots.indexOf('');
  if (nextSlot < 0 || slots.includes(number) || !inventoryRunes.some(rune => rune.number === number)) return slots;
  return slots.map((value, index) => index === nextSlot ? number : value);
}
