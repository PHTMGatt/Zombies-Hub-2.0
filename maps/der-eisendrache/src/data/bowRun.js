import { read, remove, write } from '../../../../shared/storage.js';

const elements = ['base', 'storm', 'fire', 'wolf', 'void'];
export const crestNames = ['Crown', 'Door', 'Griffin', 'Heart', 'Horn', 'Stag'];
export const glyphNames = ['Ribbon', 'Claw', 'Spikes', 'Arms', 'Tears', 'Moon'];

export function readVoidName() {
  const data = read('zh-de-void-name', {});
  const storedOrder = Array.isArray(data?.order) ? data.order : [];
  const order = [0, 1, 2].map(i => {
    const name = storedOrder[i];
    return crestNames.includes(name) && storedOrder.indexOf(name) === i ? name : '';
  });
  const glyphs = {};
  const shapes = {};
  for (const name of crestNames) {
    if (typeof data?.glyphs?.[name] === 'string') glyphs[name] = data.glyphs[name].slice(0, 40);
    const shape = data?.shapes?.[name];
    if (glyphNames.includes(shape) && !Object.values(shapes).includes(shape)) shapes[name] = shape;
  }
  return { order, glyphs, shapes };
}

export function saveCrest(slot, name) {
  const current = readVoidName();
  if (!Number.isInteger(slot) || slot < 0 || slot > 2 || (name !== '' && !crestNames.includes(name))) return current;
  const previousWord = current.order[slot];
  current.order = current.order.map((previous, i) => {
    if (i === slot) return name;
    return name && previous === name ? previousWord : previous;
  });
  write('zh-de-void-name', current);
  return current;
}

export function saveGlyph(crest, clue) {
  const current = readVoidName();
  if (crestNames.includes(crest) && typeof clue === 'string') current.glyphs[crest] = clue.slice(0, 40);
  write('zh-de-void-name', current);
  return current;
}

export function saveGlyphShape(crest, shape) {
  const current = readVoidName();
  if (!crestNames.includes(crest) || (shape !== '' && !glyphNames.includes(shape))) return current;
  for (const word of crestNames) {
    if (current.shapes[word] === shape) delete current.shapes[word];
  }
  if (shape) current.shapes[crest] = shape;
  else delete current.shapes[crest];
  write('zh-de-void-name', current);
  return current;
}

export function clearBowRun() {
  ['zh-de-last-bow', 'zh-de-void-name', 'zh-de-dragons-fed', 'zh-de-void-skulls',
    'zh-de-wolf-painting-rooms', 'zh-de-storm-lit', 'zh-de-storm-charged',
    'zh-de-fire-ring-progress', 'zh-de-fire-burning-ring'].forEach(remove);
  for (const bow of elements) {
    remove('zh-de-bow-place-' + bow);
    remove('zh-de-bow-lookup-' + bow);
    remove('zh-de-bow-claimed-' + bow);
  }
}
