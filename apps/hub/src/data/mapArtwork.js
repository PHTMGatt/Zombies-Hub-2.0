import chronicles from '../assets/images/Featured/Origins.webp';
import trenches from '../assets/images/Featured/Origins-trenches.webp';
import alcatraz from '../assets/images/Featured/Alcatraz-docks.webp';
import castle from '../assets/images/Featured/Griffin-Castle.webp';
import dragon from '../assets/images/Featured/GK.webp';
import city from '../assets/images/Featured/Ruby-Rabbit.webp';
import island from '../../../../maps/zetsubou-no-shima/src/assets/images/Zetsubou.webp';
import fractures from '../assets/images/Featured/Rev.webp';

// The still is the place you play. The second layer belongs to that release's loading screen or intro.
const scenes = {
  'mob-of-the-dead': { src: alcatraz },
  'der-eisendrache': { src: castle },
  'gorod-krovi': { src: dragon, focus: '50% 40%' },
  'shadows-of-evil': { src: city, focus: '57% 44%' },
  'zetsubou-no-shima': { src: island },
  revelations: { src: fractures, focus: '55% 45%' },
};

export function mapArtwork(map) {
  if (!map) return {};
  const scene = scenes[map.slug];
  const src = map.slug === 'origins'
    ? (map.game === 'Black Ops 2' ? trenches : chronicles)
    : scene?.src ?? map.coverImage;
  const loading = map.layoutImage;
  return { src, alternate: loading && loading !== src ? loading : undefined, focus: scene?.focus ?? '50% 50%' };
}
