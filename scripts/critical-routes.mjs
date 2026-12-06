import { mapRoutes } from './prerender-meta.mjs';

const listedRoutes = [
  ['hub-home', '/'],
  ['hub-all-maps', '/allmaps'],
  ['hub-ee-maps', '/easter-eggs'],
  ['side-ee-list', '/side-easter-eggs'],
  ['side-ee-origins-speedrun', '/side-easter-eggs/origins-speedrun'],
  ['origins-speedrun', '/maps/origins/speed-run'],
  ['origins-speedrun-prep', '/maps/origins/speed-run/prep'],
  ['origins-speedrun-lightning', '/maps/origins/speed-run/lightning'],
  ['side-ee-kino', '/side-easter-eggs/kino'],
  ['side-ee-gorod', '/side-easter-eggs/gk'],
  ['side-ee-de', '/side-easter-eggs/de'],
  ['side-ee-shadows', '/side-easter-eggs/soe'],

  ['origins-main', '/maps/origins'],
  ['origins-fire', '/maps/origins/fire-staff'],
  ['origins-ice', '/maps/origins/ice-staff'],
  ['origins-wind', '/maps/origins/wind-staff'],
  ['origins-lightning', '/maps/origins/lightning-staff'],

  ['mob-main', '/maps/mob-of-the-dead'],
  ['mob-step-details', '/maps/mob-of-the-dead/step-details'],
  ['mob-plane', '/maps/mob-of-the-dead/plane'],
  ['mob-retriever-skulls', '/maps/mob-of-the-dead/retriever-skulls'],
  ['mob-codes', '/maps/mob-of-the-dead/codes'],
  ['mob-final-step', '/maps/mob-of-the-dead/final-step'],

  ['shadows-main', '/maps/shadows-of-evil'],
  ['soe-step-details', '/maps/shadows-of-evil/step-details'],

  ['de-main', '/maps/der-eisendrache'],
  ['de-step-details', '/maps/der-eisendrache/step-details'],
  ['de-parts', '/maps/der-eisendrache/parts'],
  ['de-wisps', '/maps/der-eisendrache/wisps'],
  ['de-boss', '/maps/der-eisendrache/boss'],
  ['de-bows', '/maps/der-eisendrache/bows'],
  ['de-bow-base', '/maps/der-eisendrache/bows/base'],
  ['de-bow-electric', '/maps/der-eisendrache/bows/electric'],
  ['de-bow-fire', '/maps/der-eisendrache/bows/fire'],
  ['de-bow-wolf', '/maps/der-eisendrache/bows/wolf'],
  ['de-bow-void', '/maps/der-eisendrache/bows/void'],

  ['zets-main', '/maps/zetsubou-no-shima'],
  ['zets-step-details', '/maps/zetsubou-no-shima/step-details'],
  ['zets-prerequisites', '/maps/zetsubou-no-shima/prerequisites'],
  ['zets-blueprint', '/maps/zetsubou-no-shima/reveal-blueprint'],
  ['zets-cogs', '/maps/zetsubou-no-shima/cogs'],
  ['zets-cog-1', '/maps/zetsubou-no-shima/cogs/1'],
  ['zets-cog-2', '/maps/zetsubou-no-shima/cogs/2'],
  ['zets-cog-3', '/maps/zetsubou-no-shima/cogs/3'],
  ['zets-buildables', '/maps/zetsubou-no-shima/buildables'],
  ['zets-elevator', '/maps/zetsubou-no-shima/elevator-battle'],
  ['zets-extras', '/maps/zetsubou-no-shima/extras'],

  ['gorod-main', '/maps/gorod-krovi'],
  ['gorod-step-details', '/maps/gorod-krovi/step-details'],
  ['gorod-trophies', '/maps/gorod-krovi/trophies'],
  ['gorod-valves', '/maps/gorod-krovi/valves'],
  ['gorod-buildables', '/maps/gorod-krovi/buildables'],
  ['gorod-boss', '/maps/gorod-krovi/boss'],

  ['revelations-main', '/maps/revelations'],
  ['revelations-apothicon', '/maps/revelations/apothicon-upgrade'],
  ['revelations-eggs', '/maps/revelations/egg-locations'],
  ['revelations-key', '/maps/revelations/summoning-key'],
  ['revelations-sound', '/maps/revelations/sound-step'],
];
// Every page a dedicated map routes is read too, so a new tab (a map's Rituals or Sword tab, say) counts as a place
// where moved text was kept without anyone adding it here. Named <map>-<tab>; listed names keep their baselines.
// Redirect tabs (Origins/Revelations step-details, a StepDetailsRedirect) are not pages and are not added.
const listed = new Set(listedRoutes.map(([, route]) => route));
export const criticalRoutes = [
  ...listedRoutes,
  ...mapRoutes().filter((route) => !listed.has(route)).map((route) => [route.slice('/maps/'.length).replace(/\//g, '-').toLowerCase(), route]),
];


// Speed Run is locked until the Lightning switches are set. This init script opens it, for checks of its pages.
export const unlockSpeedRun = () => window.localStorage.setItem('zh-origins-panel-solved', 'true');

export const criticalRoutePaths = criticalRoutes.map(([, route]) => route);
