// Widescreen originals keep each release recognizable across the catalog, guide and player.
import chronicles from '../assets/images/Featured/Origins.webp';
import panzer from '../../../../maps/origins/src/assets/images/maxresdefault.jpg';
import robotFoot from '../../../../maps/origins/src/assets/images/speedrun-storm-mobile.webp';
import prisoners from '../assets/images/Featured/Mob-prisoners.webp';
import sketchbook from '../assets/images/BO2/Mob_Of_The_Dead.webp';
import kino from '../assets/images/BO1/Kino_Der_Toten.webp';
import castle from '../assets/images/Featured/DE.webp';
import dragon from '../assets/images/Featured/GK.webp';
import city from '../assets/images/Featured/SOE.webp';
import island from '../../../../maps/zetsubou-no-shima/src/assets/images/Zetsubou.webp';
import fractures from '../assets/images/Featured/Rev.webp';

const scenes = {
  // Call of Duty, official Mob of the Dead Character Bios: youtube.com/watch?v=GQEH4hCFSi0
  'mob-of-the-dead': { src: prisoners, alternate: sketchbook, focus: '50% 45%' },
  'der-eisendrache': { src: castle, focus: '48% 45%' },
  'gorod-krovi': { src: dragon, focus: '50% 40%' },
  'shadows-of-evil': { src: city, focus: '52% 45%' },
  'zetsubou-no-shima': { src: island, focus: '50% 49%' },
  revelations: { src: fractures, focus: '55% 45%' },
};

export function mapArtwork(map) {
  if (!map) return {};
  let scene = scenes[map.slug];
  if (map.slug === 'origins') {
    scene = map.game === 'Black Ops 2'
      ? { src: map.layoutImage, alternate: panzer }
      : { src: chronicles, alternate: robotFoot };
  }
  if (map.slug === 'kino-der-toten' && map.game === 'Black Ops 1') scene = { src: kino };
  const remaster = map.dlc === 'Zombies Chronicles';
  const versionArt = remaster ? map.layoutImage : map.coverImage;
  const src = scene?.src ?? versionArt ?? map.layoutImage;
  const alternate = scene?.alternate ?? [map.layoutImage, map.coverImage].find(url => url && url !== src);
  return { src, alternate, focus: scene?.focus ?? '50% 50%' };
}
