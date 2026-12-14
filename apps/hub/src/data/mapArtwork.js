import earlyGames from './artwork/earlyGames';
import blackOps3 from './artwork/blackOps3';

const releases = { ...earlyGames, 'Black Ops 3': blackOps3 };

export function mapArtwork(map) {
  if (!map) return {};
  const scene = releases[map.game]?.[map.slug] ?? {};
  const { src = map.coverImage, alternate = map.layoutImage, focus = '50% 50%', fit = 'cover' } = scene;
  return { src, alternate: alternate && alternate !== src ? alternate : undefined, focus, fit };
}
