import storm from '../../../../maps/origins/src/assets/images/speedrun-storm-mobile.webp';
import mapData from './mapData';
import { mapArtwork } from './mapArtwork';

function art(slug, game = 'Black Ops 3') {
  return mapArtwork(mapData.find(map => map.slug === slug && map.game === game));
}

export default {
  'origins-speedrun': { ...art('origins'), src: storm, focus: '66% 55%' },
  kino: art('kino-der-toten', 'Black Ops 1'),
  gk: art('gorod-krovi'),
  de: art('der-eisendrache'),
  soe: art('shadows-of-evil'),
  mob: { ...art('mob-of-the-dead', 'Black Ops 2'), bannerFocus: 'center 20%' },
  zns: art('zetsubou-no-shima'),
  rev: art('revelations'),
};
