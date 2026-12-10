import { read, remove, write } from '../../../../shared/storage';

const elements = ['base', 'storm', 'fire', 'wolf', 'void'];
export const crestNames = ['Crown', 'Door', 'Griffin', 'Heart', 'Horn', 'Stag'];

export function readVoidName() {
  const data = read('zh-de-void-name', {});
  const storedOrder = Array.isArray(data?.order) ? data.order : [];
  const order = [0, 1, 2].map(i => {
    const name = storedOrder[i];
    return crestNames.includes(name) && storedOrder.indexOf(name) === i ? name : '';
  });
  const glyphs = {};
  for (const name of crestNames) {
    if (typeof data?.glyphs?.[name] === 'string') glyphs[name] = data.glyphs[name].slice(0, 40);
  }
  return { order, glyphs };
}

export function saveCrest(slot, name) {
  const current = readVoidName();
  current.order = current.order.map((previous, i) => i === slot ? name : previous === name ? '' : previous);
  write('zh-de-void-name', current);
  return current;
}

export function saveGlyph(crest, clue) {
  const current = readVoidName();
  if (crestNames.includes(crest)) current.glyphs[crest] = clue.slice(0, 40);
  write('zh-de-void-name', current);
  return current;
}

export function clearBowRun() {
  ['zh-de-last-bow', 'zh-de-void-name', 'zh-de-dragons-fed', 'zh-de-void-skulls',
    'zh-de-wolf-painting-rooms', 'zh-de-storm-lit', 'zh-de-storm-charged'].forEach(remove);
  for (const bow of elements) {
    remove('zh-de-bow-place-' + bow);
    remove('zh-de-bow-lookup-' + bow);
  }
}
