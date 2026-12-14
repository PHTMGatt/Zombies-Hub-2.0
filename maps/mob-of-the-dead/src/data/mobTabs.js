// The guide's three tabs, and which one is lit on each page. Codes, Final step and Step details have no tab of
// their own: they are pages of the main quest, so the Main guide tab stays lit there and the player keeps a way back.
export const mobBase = '/maps/mob-of-the-dead';
export const mobTabs = [
  ['', 'Main guide'],
  ['/plane', 'Icarus plane'],
  ['/retriever-skulls', 'Hell’s Retriever'],
];
const mainQuestPages = ['/codes', '/final-step', '/step-details'];

/** 'page' when the tab is the open page, 'true' when the open page belongs to it, undefined otherwise. */
export function mobTabCurrent(tabPath, pathname) {
  const page = pathname.toLowerCase().replace(/\/+$/, '').slice(mobBase.length); // the pages load in any letter case
  if (page === tabPath) return 'page';
  return tabPath === '' && mainQuestPages.includes(page) ? 'true' : undefined;
}
