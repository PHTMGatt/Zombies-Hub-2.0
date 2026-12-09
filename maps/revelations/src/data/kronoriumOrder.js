// Left to right under “Runes of Creation” in the BO3 Tab inventory (CodeNamePizza, 9:06).
export const inventoryRunes = [
  { number: '1', name: 'Magenta chevrons', aliases: ['pink', 'purple', 'magenta'] },
  { number: '2', name: 'Icy blue points', aliases: ['icy blue', 'ice blue'] },
  { number: '3', name: 'Gold lobes', aliases: ['gold', 'yellow'] },
  { number: '4', name: 'Cyan loops', aliases: ['cyan', 'pale cyan', 'teardrop'] },
];

export const symbolNoteKey = 'zh-rev-kronorium-symbols';

export function readSymbolSlots(saved) {
  const seen = new Set();
  return inventoryRunes.map((_, index) => {
    const value = Array.isArray(saved) ? saved[index] : '';
    if (typeof value !== 'string' && typeof value !== 'number') return '';
    const text = String(value).trim();
    const key = text.toLowerCase();
    const rune = inventoryRunes.find(({ number, name, aliases }) =>
      key === number || key === name.toLowerCase() || aliases.includes(key));
    // Old free-text notes may be personal nicknames. Keep them in their original slots.
    if (!rune) return typeof value === 'string' ? text : '';
    if (seen.has(rune.number)) return '';
    seen.add(rune.number);
    return rune.number;
  });
}

export function enterRune(slots, number) {
  const nextSlot = slots.indexOf('');
  if (nextSlot < 0 || slots.includes(number) || !inventoryRunes.some(rune => rune.number === number)) return slots;
  return slots.map((value, index) => index === nextSlot ? number : value);
}
