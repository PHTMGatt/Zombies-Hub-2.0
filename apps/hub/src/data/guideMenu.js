// The hub nav's Guides menu: every dedicated guide in game order, plus the Origins Speed Run companion.
// `ee` is the name each guide already uses for its main quest (search index / guide headers); `tone` is the
// guide's own accent, so each row keeps its map's identity.
import { dedicatedGuideSlugs } from './dedicatedGuides';

export const guideMenu = [
  { to: '/maps/mob-of-the-dead', name: 'Mob of the Dead', ee: 'Pop Goes the Weasel', game: 'BO2', tone: '#f0b321' },
  { to: '/maps/origins', name: 'Origins', ee: 'Little Lost Girl', game: 'BO2 · BO3', tone: '#4aa8ff' },
  { to: '/maps/shadows-of-evil', name: 'Shadows of Evil', ee: 'Main Easter Egg', game: 'BO3', tone: '#c39bf0' },
  { to: '/maps/der-eisendrache', name: 'Der Eisendrache', ee: 'My Brother’s Keeper', game: 'BO3', tone: '#ff9853' },
  { to: '/maps/zetsubou-no-shima', name: 'Zetsubou No Shima', ee: 'Seeds of Doubt', game: 'BO3', tone: '#d4c45a' },
  { to: '/maps/gorod-krovi', name: 'Gorod Krovi', ee: 'Love and War', game: 'BO3', tone: '#ff5a36' },
  { to: '/maps/revelations', name: 'Revelations', ee: 'For The Good Of All', game: 'BO3', tone: '#a98bff' },
];

export const guideMenuExtras = [
  { to: '/maps/origins/speed-run', name: 'Origins Speed Run', ee: 'BO3 speedrun route', game: 'Side EE', tone: '#4aa8ff' },
];

// Every dedicated guide must be in the menu exactly once (guide-menu.test.mjs).
export const guideMenuSlugs = guideMenu.map((g) => g.to.replace('/maps/', ''));
export const guideMenuCoversEveryGuide = () =>
  dedicatedGuideSlugs.every((slug) => guideMenuSlugs.filter((s) => s === slug).length === 1)
  && guideMenuSlugs.length === dedicatedGuideSlugs.length;
