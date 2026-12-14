const covers = import.meta.glob('../assets/images/Catalog/clean/*/*.webp', { eager: true, import: 'default' });
const folders = { 'Black Ops 1': 'BO1', 'Black Ops 2': 'BO2', 'Black Ops 3': 'BO3' };

function cleanCover(folder, slug) {
  return covers[`../assets/images/Catalog/clean/${folder}/${slug}.webp`];
}

export function catalogCardArtwork(map) {
  // Apocalypse uses the illustrated cast. The monochrome portrait belongs to Chronicles.
  if (map.slug === 'origins' && map.game === 'Black Ops 2') {
    return { src: map.layoutImage, alternate: map.coverImage };
  }
  // These Chronicles releases share their original map-select scene, but have their own loading screens.
  const sharedCover = map.dlc === 'Zombies Chronicles' && cleanCover('BO1', map.slug);
  const src = cleanCover(folders[map.game], map.slug) || sharedCover || map.coverImage;
  return { src, alternate: map.layoutImage === src ? null : map.layoutImage };
}
