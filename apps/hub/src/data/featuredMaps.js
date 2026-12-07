import mapData from './mapData';
import { dedicatedGuideSlugs } from './dedicatedGuides';
import { groupGuideEditions } from './mapFilters';
export { default as heroImage } from '../assets/images/Featured/AllMaps.webp';

const grouped = groupGuideEditions(mapData);
export const featuredGuides = dedicatedGuideSlugs.map(slug => grouped.find(map => map.slug === slug));
