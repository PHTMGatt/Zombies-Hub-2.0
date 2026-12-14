// Which catalog entry an /info/<slug>?game=<game> page describes. A map can be listed under several games
// (Nacht der Untoten: World at War, Black Ops 1, Black Ops 3); the ?game= query picks the version, a
// "-chronicles" slug means the Black Ops 3 remaster, and with no query the first listing wins.
export const canonicalSlug = (slug) => slug.replace(/-chronicles$/, '');

export function requestedGame(slug, game) {
  return game || (slug.endsWith('-chronicles') ? 'Black Ops 3' : null);
}

export function mapVariant(mapData, slug, game, name) {
  const variants = mapData.filter((map) => map.slug === canonicalSlug(slug));
  const wanted = requestedGame(slug, game);
  return variants.find((map) => map.game === wanted) || variants[0] || mapData.find((map) => map.name === name) || {};
}
