// Assets use the stable huntData IDs so a timestamp correction never swaps the shot.
// Most are annotated location photographs from COD Zombies Guides (credited in the footer).
// The three Mob rune stills come from the individual stops in CodeNamePizza’s film.
const photos = import.meta.glob('../assets/field/*.webp', { eager: true, import: 'default' });

export function fieldPhoto(id) {
  return photos[`../assets/field/${id}.webp`];
}

export function huntFrame(record) {
  const filmStill = record.check || (record.set === 'Origins / Mob of the Dead' && record.id.startsWith('rune-'));
  return {
    photo: fieldPhoto(record.id),
    photoLabel: filmStill ? 'Clip still' : 'Location photo',
    cue: record.check ? '' : record.sourceLandmark,
  };
}
