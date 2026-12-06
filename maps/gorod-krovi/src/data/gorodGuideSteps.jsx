/*
 * Love and War, step by step: the one source for every Gorod Krovi guide step (Bryen 2026-11-17: the egg shapes the
 * guide, the main guide carries the steps, no Step details; 2026-12-03 Guide Writing Standard: say what to do, where,
 * how many, no repeats).
 *
 * Each step: id, title, goal (bold step + quick explain on the Main Guide).
 *   critical, refs  the glance facts shown under the step on the Main Guide (codes, colours, locations, order).
 *   how, problems   the step's how-to. With a `tab`, they are what that tab shows (Valves, Trophies + Challenges,
 *                   Boss Fight) and the Main Guide only links there; without one, the Main Guide shows them.
 *   links           the step's link into its tab (with ?from= so the tab offers "Back to step N").
 * how/problems for tabbed steps are built from the same data the tab renders (gorodRun.js), so the two never drift.
 * Facts: gorodRun.js (repaired, test-guarded walkthrough) and the CoD Wiki notes (Love and War, read 2026-11-26).
 */
import { gorodBossPhases, gorodChallenges, gorodRun, gorodTrophies } from './gorodRun';

const BASE = '/maps/gorod-krovi';
export const TABS = {
  valves: `${BASE}/valves`,
  trophies: `${BASE}/trophies`,
  boss: `${BASE}/boss`,
};

// The game's own code-cylinder colours (blue, yellow and red Groph Module terminals).
export const CYLINDER = { blue: '#5fb4ff', yellow: '#ffd25a', red: '#ff5a43' };

const phase = (title) => gorodRun.find((entry) => entry.title === title);
const lines = (entry) => [entry.summary, ...entry.details];
const network = phase('Power + Dragon Network Controller');
const strike = phase('Ride the Dragon + Get Dragon Strike');
const valves = phase('Solve the Valve Network');
const core = phase('Take the Power Core + Open the Boss Fight');
const [dragon, nikolai] = gorodBossPhases;

// Short trophy and challenge lines for the Main Guide checklist; the full methods are on the Trophies + Challenges tab.
const trophyShort = [
  'Fafnir fireball → left window by Double Tap',
  'Shoot it off the statue hand above the tank',
  'Dragon Strike on the marked puddle',
  'Fire the giant laser trap, take it from the floor',
  'Sewer ride: shoot the red light green → toilet',
  'Gauntlet Whelp at the safe, then punch it',
];
const challengeShort = [
  'Shoot the orb until it returns to Dragon Command',
  'Disable the terminals in the flashed order',
  'Break the shoulder armor, walk him onto the circle',
  'Stay with the injured Valkyrie to Dragon Command',
  'Defend the module, Whelp brings the drop back',
  'Keycard → Hatchery computer, survive, return it',
];

const gorodGuideSteps = [
  {
    id: 'shield',
    title: 'Guard of Fafnir',
    goal: 'Build the Dragon Shield and keep it all run — the egg and a trophy need it.',
    refs: [
      { type: 'chips', label: 'One part per area', items: ['Armory', 'Infirmary', 'Operations Bunker / Department Store'] },
      { type: 'facts', items: [{ k: 'Build', v: 'Operations Bunker workbench' }] },
    ],
    problems: ['The exact part spawn within each area is randomized. The shield is required for the egg progression and one of the silver trophies.'],
  },
  {
    id: 'dragon-network',
    title: 'Power + Dragon Network',
    goal: 'Power on, three Groph Module defenses, parts into the Mule Kick generator.',
    refs: [
      // Power switch: Accelerated Ideas and Gameranx (both read 2026-12-03) put it inside Dragon Command.
      { type: 'facts', items: [{ k: 'Power', v: 'Dragon Command' }] },
      { type: 'facts', label: 'Code cylinder → terminal', items: [
        { k: 'Blue', v: 'Dragon Command', tone: CYLINDER.blue },
        { k: 'Yellow', v: 'Supply Depot', tone: CYLINDER.yellow },
        { k: 'Red', v: 'Tank Factory', tone: CYLINDER.red },
      ] },
      { type: 'facts', items: [{ k: 'Install', v: 'Generator by Mule Kick (Operations Bunker)' }] },
    ],
    how: [
      // Where the cylinders come from: Accelerated Ideas ("Kill zombies to collect Code Cylinders") and Gameranx
      // ("Once power is on, zombies drop them"), both read 2026-12-03.
      'Zombies drop the code cylinders once the power is on.',
      network.details.find((line) => line.startsWith('Follow each green Groph Module beam')),
    ],
  },
  {
    id: 'dragon-strike',
    title: 'Ride the dragon + Dragon Strike',
    goal: 'Fly to the Hatchery / Pack-a-Punch area and survive the lockdown for Dragon Strike.',
    critical: [strike.details[0]],
    how: [
      // Accelerated Ideas (upper platform in Dragon Command, by the console) and Gameranx (terminal on the U-shaped
      // catwalk in Dragon Command, then interact with the dragon's back), both read 2026-12-03.
      'Call the dragon at the terminal on the upper catwalk in Dragon Command, then climb on its back.',
      strike.details[1],
    ],
  },
  {
    id: 'egg',
    title: 'Dragon Egg → Gauntlet',
    goal: 'Warm the egg, wait one round, finish three trials, incubate it, cash it in at spawn.',
    refs: [
      // The route in order: each short step with only the detail it needs. Egg spot: CoD Wiki (green egg on the
      // rafters by the sewer), Gameranx (broken floorboards above the chute), Accelerated Ideas (sewer entrance,
      // look up), read 2026-11-26 / 2026-12-03. Warm, incubate and tombstone details: gorodRun.js egg phase.
      { type: 'facts', ordered: true, items: [
        { k: 'Shoot the egg down (Hatchery)', v: 'on the rafters above the sewer chute' },
        { k: 'Warm it in the Dragon Command nest', v: 'dragon fire or a Dragon Strike' },
        { k: 'Wait one round', v: '' },
        { k: '3 trials', v: '' },
        { k: 'Incubator (Hatchery basement)', v: 'charge it with zombie souls' },
        { k: 'Spawn tombstone', v: 'once the egg cools: Gauntlet of Siegfried' },
      ] },
      { type: 'chips', label: 'Three trials', items: ['Napalm / dragon-fire kills', 'Single-shot penetration multi-kills', 'Melee kills'] },
    ],
  },
  {
    id: 'valves',
    title: 'Valve network',
    goal: 'Find the green-lit valve and the Master Code Cylinder, set the other five valves, take the cylinder to S.O.P.H.I.A.',
    critical: ['Generator first: destroy a Valkyrie Drone next to the Hatchery basement generator.'],
    tab: 'valves',
    how: lines(valves),
    problems: ['No settings? Re-check which valve is green and where the cylinder is — both change every game.'],
    links: [{ to: TABS.valves, label: 'Valve Solver' }],
  },
  {
    id: 'kronos',
    title: 'Spell KRONOS',
    goal: 'Shoot S.O.P.H.I.A.’s letter wheels to spell KRONOS, then confirm.',
    critical: ['Widow’s Wine or Electric Cherry effects can rotate the wheels by accident.'],
    refs: [
      { type: 'sequence', label: 'Letter wheels', items: ['K', 'R', 'O', 'N', 'O', 'S'] },
      // CoD Wiki: aim at the wheels' sides, top to bottom, then interact; a wrong word locks them until next round.
      { type: 'facts', items: [{ k: 'Shoot', v: 'The side of each wheel, top to bottom, then interact' }] },
    ],
    problems: ['Wrong word: the wheels lock until next round.'],
  },
  {
    id: 'trophies',
    title: 'Six silver trophies',
    goal: 'Collect all six, then place the set at Dragon Command.',
    refs: [
      // CoD Wiki (under the big monitor across from S.O.P.H.I.A.), Accelerated Ideas and Gameranx agree on the spot.
      { type: 'facts', items: [{ k: 'Place', v: 'Under the big monitor across from S.O.P.H.I.A.' }] },
      { type: 'facts', items: gorodTrophies.map((trophy, index) => ({ k: trophy.location, v: trophyShort[index] })) },
    ],
    tab: 'trophies',
    how: gorodTrophies.map((trophy) => `${trophy.location}: ${trophy.method}`),
    links: [{ to: TABS.trophies, section: 'trophy-list', label: 'Trophies + Challenges' }],
  },
  {
    id: 'challenges',
    title: 'S.O.P.H.I.A. challenges',
    goal: 'Complete each challenge the lit trophies show.',
    critical: [
      'The Group 935 keycard lockdown always comes last, after the other five.',
      // CoD Wiki: start each task with the button under the monitor, never on a Valkyrie round.
      'Start each one with the button under the monitor. Not on a Valkyrie round.',
    ],
    refs: [
      { type: 'facts', items: gorodChallenges.map((challenge, index) => ({ k: challenge.title, v: challengeShort[index] })) },
    ],
    tab: 'trophies',
    how: gorodChallenges.map((challenge) => `${challenge.title}: ${challenge.objective}`),
    problems: gorodChallenges.flatMap((challenge) => [
      // A tip that only restates the "always comes last" rule above is left out.
      ...(/always comes last/i.test(challenge.tip) ? [] : [`${challenge.title}: ${challenge.tip}`]),
      ...(challenge.rules ?? []).map((rule) => `${challenge.title}: ${rule}`),
    ]),
    links: [{ to: TABS.trophies, section: 'challenge-list', label: 'Trophies + Challenges' }],
  },
  {
    id: 'power-core',
    title: 'Power Core + boss route',
    goal: 'Take the Power Core, send it to Nikolai with the Gauntlet Whelp at spawn, then enter the boss route.',
    refs: [
      { type: 'chips', label: 'Bring', items: ['Strong perks', 'PaP Ray Gun Mark 3', 'Fresh shield', 'In Plain Sight'] },
    ],
    tab: 'boss',
    how: [
      core.summary,
      // CoD Wiki: the floor grate opens at S.O.P.H.I.A., all players stand on it, press the button in the pillar ring.
      'The floor grate at S.O.P.H.I.A. opens: everyone stands on it, then press the button in the pillar ring.',
    ],
    links: [{ to: TABS.boss, section: 'boss-entry', label: 'Boss Fight' }],
  },
  {
    id: 'dragon-boss',
    title: 'Kill the dragon',
    goal: 'Hit each weak point Nikolai exposes as the dragon lands, with the Ray Gun Mark 3.',
    tab: 'boss',
    refs: [
      { type: 'sequence', label: 'Weak-point order', items: dragon.order },
    ],
    how: [...lines(dragon), dragon.cover],
    links: [{ to: TABS.boss, section: 'dragon-phase', label: 'Boss Fight' }],
  },
  {
    id: 'nikolai',
    title: 'Defeat Nikolai',
    goal: 'In Plain Sight, break the mech weak points, then finish the center.',
    tab: 'boss',
    refs: [
      { type: 'chips', label: 'Targets before the center', items: nikolai.targets },
      { type: 'facts', items: [{ k: 'Reward', v: nikolai.reward }] },
    ],
    how: lines(nikolai),
    links: [{ to: TABS.boss, section: 'nikolai-phase', label: 'Boss Fight' }],
  },
];

export default gorodGuideSteps;
