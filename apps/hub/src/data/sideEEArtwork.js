import storm from '../../../../maps/origins/src/assets/images/speedrun-storm-mobile.webp';
import mapData from './mapData';
import { mapArtwork } from './mapArtwork';

function art(slug, game = 'Black Ops 3') {
  return mapArtwork(mapData.find(map => map.slug === slug && map.game === game));
}

export const kinoArtwork = game => art('kino-der-toten', game === 'Black Ops 3' ? game : 'Black Ops 1');

export default {
  'origins-speedrun': { ...art('origins'), src: storm, focus: '66% 55%' },
  kino: kinoArtwork(),
  gk: art('gorod-krovi'),
  de: art('der-eisendrache'),
  soe: art('shadows-of-evil'),
  mob: { ...art('mob-of-the-dead', 'Black Ops 2'), bannerFocus: 'center 20%' },
  zns: art('zetsubou-no-shima'),
  rev: art('revelations'),
};
