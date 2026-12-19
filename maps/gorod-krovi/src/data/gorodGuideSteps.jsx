/*
 * Love and War, main guide: a FLAT list (Bryen, 2026-11-16). Each step is { id, title, goal, links }: number, title, one
 * short line, small links. Warnings, how-to lines, task lines and reference lists moved to the Step details tab
 * (stepDetails.js, section #step-N). Facts come only from gorodRun.js and buildables.js (test-guarded). The valve solver and map live on the Valve Solver tab.
 */
const BASE = '/maps/gorod-krovi';
const DETAILS = `${BASE}/step-details`;

const gorodGuideSteps = [
  {
    id: 'shield',
    title: 'Guard of Fafnir',
    goal: 'Build the Dragon Shield. Keep it for the egg and trophy.',
    links: [{ to: `${BASE}/buildables`, section: 'shield-parts', label: 'Shield part checklist' }, { to: DETAILS, section: 'step-1', label: 'Step details' }],
  },
  {
    id: 'dragon-network',
    title: 'Power + Dragon Network',
    goal: 'Power on, three Groph Module defenses, parts into the Mule Kick generator.',
    links: [{ to: `${BASE}/buildables`, section: 'dragon-controller', label: 'Controller module checklist' }, { to: DETAILS, section: 'step-2', label: 'Step details' }],
  },
  {
    id: 'dragon-strike',
    title: 'Ride the dragon + Dragon Strike',
    goal: 'Fly to the Hatchery / Pack-a-Punch area and survive the lockdown for Dragon Strike.',
    links: [{ to: DETAILS, section: 'step-3', label: 'Step details' }],
  },
  {
    id: 'egg',
    title: 'Dragon Egg → Gauntlet',
    goal: 'Shoot it down in the Hatchery → heat it in the Dragon Command nest, wait that round + 1 → napalm, multi-kill and melee trials (about 10 each) → Hatchery basement incubator → spawn tombstone.',
    links: [{ to: `${BASE}/buildables`, section: 'gauntlet', label: 'Gauntlet checklist' }, { to: DETAILS, section: 'step-4', label: 'Step details' }],
  },
  {
    id: 'valves',
    title: 'Valve network',
    goal: 'Destroy a Valkyrie by the Hatchery generator. Match green light and cylinder, set five dials, then bring the cylinder to S.O.P.H.I.A.',
    links: [{ to: `${BASE}/valves`, section: 'valve-network', label: 'Valve Solver' }, { to: DETAILS, section: 'step-5', label: 'Step details' }],
  },
  {
    id: 'kronos',
    title: 'Spell KRONOS',
    goal: 'Shoot S.O.P.H.I.A.’s letter wheels to spell KRONOS, then confirm.',
    links: [{ to: DETAILS, section: 'step-6', label: 'Step details' }],
  },
  {
    id: 'trophies',
    title: 'Six silver trophies',
    goal: 'Collect all six, then place the set at Dragon Command.',
    links: [{ to: `${BASE}/trophies`, section: 'trophy-list', label: 'Trophies + Challenges' }, { to: DETAILS, section: 'step-7', label: 'Step details' }],
  },
  {
    id: 'challenges',
    title: 'S.O.P.H.I.A. challenges',
    goal: 'Complete each challenge the lit trophies show.',
    links: [{ to: `${BASE}/trophies`, section: 'challenge-list', label: 'Trophies + Challenges' }, { to: DETAILS, section: 'step-8', label: 'Step details' }],
  },
  {
    id: 'power-core',
    title: 'Power Core + boss route',
    goal: 'Take the Power Core, send it to Nikolai with the Gauntlet Whelp at spawn, then enter the boss route.',
    links: [{ to: `${BASE}/boss`, section: 'boss-entry', label: 'Boss Fight' }, { to: DETAILS, section: 'step-9', label: 'Step details' }],
  },
  {
    id: 'dragon-boss',
    title: 'Kill the dragon',
    goal: 'Wait for Nikolai’s harpoon at each landing. Shoot the glowing wound: right shoulder by the wing, then belly, then neck.',
    links: [{ to: `${BASE}/boss`, section: 'dragon-phase', label: 'Boss Fight' }, { to: DETAILS, section: 'step-10', label: 'Step details' }],
  },
  {
    id: 'nikolai',
    title: 'Defeat Nikolai',
    goal: 'Break the two yellow torso lights and both shoulder cores. The shoulders open during R.A.P.S. deployment. Finish the exposed center core.',
    links: [{ to: `${BASE}/boss`, section: 'nikolai-phase', label: 'Boss Fight' }, { to: DETAILS, section: 'step-11', label: 'Step details' }],
  },
];

export default gorodGuideSteps;
