import mapData from './mapData';
import { dedicatedGuideSlugs } from './dedicatedGuides';
export { default as heroImage } from '../assets/images/Featured/AllMaps.webp';

export const featuredGuides = dedicatedGuideSlugs.map(slug =>
  mapData.find(map => map.slug === slug && (slug !== 'origins' || map.game === 'Black Ops 3'))
);
