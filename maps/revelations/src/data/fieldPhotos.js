// Assets use the stable huntData IDs so a timestamp correction never swaps the shot.
// Most are annotated location photographs from COD Zombies Guides (credited in the footer).
// For disputed landmarks use CodeNamePizza's frame from inside that clip. The cell-block
// clip falls between storyboard frames, so its neighbouring Mob still is labelled as an area view.
const photos = import.meta.glob('../assets/field/*.webp', { eager: true, import: 'default' });

export function fieldPhoto(id) {
  return photos[`../assets/field/${id}.webp`];
}

export function huntFrame(record) {
  const areaView = record.id === 'rune-origins-mob-of-the-dead-wall-next-to-cell-block';
  return {
    photo: fieldPhoto(record.id),
    photoLabel: areaView ? 'Mob of the Dead · Area view' : record.check ? 'Clip still' : 'Location photo',
    cue: record.check ? '' : record.sourceLandmark,
  };
}
