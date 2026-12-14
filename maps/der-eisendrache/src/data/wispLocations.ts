// Vite resolves these relative URLs to fingerprinted assets at build time.
function wispPhoto(name: string) {
  return {
    photo: new URL(`../assets/armory/wisps/${name}-preview.webp`, import.meta.url).href,
    fullPhoto: new URL(`../assets/armory/wisps/${name}-4k.webp`, import.meta.url).href,
    originalPhoto: new URL(`../assets/armory/${name}-wisp.webp`, import.meta.url).href,
  };
}

export const wispLocations = [
  {
    id: 'quick-revive-phone', area: 'Spawn / Quick Revive', target: 'Phone',
    object: 'On the red table left of Quick Revive.',
    point: [38.4, 58], ...wispPhoto('quick-revive-phone'), width: 540, height: 317,
  },
  {
    id: 'rear-tire', area: 'Spawn → Double Tap', target: 'Back tire',
    alt: 'Rear tire circled in green on the wrecked car beside the Double Tap stairs',
    object: 'Follow the uphill road from spawn to Double Tap. Check the wrecked car’s rear tire.',
    point: [54, 50], ...wispPhoto('double-tap-car'), width: 1837, height: 1080,
  },
  {
    id: 'cabinet', area: 'Above Double Tap', target: 'Cabinet',
    object: 'Beside the workbench in the room directly above Double Tap.',
    point: [51, 44], ...wispPhoto('double-tap-box'), width: 540, height: 316,
  },
  {
    id: 'globe', area: 'Samantha / Richtofen Rooms', target: 'Globe',
    object: 'In the small room next to Samantha’s bedroom.',
    point: [50.4, 49.5], ...wispPhoto('globe'), width: 540, height: 318,
  },
  {
    id: 'power-phone', area: 'Power Room', target: 'Phone',
    object: 'On the pillar by the power switch, toward the Death Ray exit.',
    point: [53.6, 50], ...wispPhoto('power-switch-phone'), width: 540, height: 317,
  },
  {
    id: 'church-clock', area: 'Mission Control', target: 'Clock',
    object: 'Above the fireplace in the church.',
    point: [52.4, 36.5], ...wispPhoto('church-clock'), width: 640, height: 377,
  },
  {
    id: 'radio', area: 'Lower Mission Control', target: 'Radio',
    object: 'Beside Speed Cola on the lower church floor.',
    point: [53, 49], ...wispPhoto('church-radio'), width: 540, height: 317,
  },
  {
    id: 'bridge-clock', area: 'Courtyard / Clock Tower Route', target: 'Clock',
    alt: 'Blue sparks on the rim of the barracks wall clock, left of the snowy window',
    object: 'Inside the barracks between the Clock Tower and the church.',
    point: [54, 47], ...wispPhoto('bridge-clock'), width: 540, height: 318,
  },
];
