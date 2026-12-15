/*
 * Gorod Krovi main guide, lean layout (Bryen, 2026-12-14, approved on Shadows): one scene and a few words per step, for
 * people who have played the map. Ids match gorodGuideSteps (Step details, old #step links). Every line is shortened from
 * gorodGuideSteps.jsx, stepDetails.js, gorodRun.js and buildables.js; nothing new.
 */
import details from './stepDetails';

const refs = id => details.find(step => step.id === id).refs;
const terminals = refs('dragon-network').find(ref => ref.label === 'Code cylinder → terminal').items;
const checklist = id => refs(id).find(ref => ref.label === 'Checklist').items.map(({ k, v }) => [k, v]);

const gorodLeanSteps = [
  { id: 'shield', label: 'Shield', title: 'Guard of Fafnir', goal: 'One part each in the Armory, the Infirmary and the Operations Bunker / Department Store. Build it at the Operations Bunker workbench and keep it all run.' },
  { id: 'dragon-network', label: 'Network', title: 'Power + Dragon Network', goal: 'Turn on the power. Defend the three Groph Modules, then fit their parts in the generator by Mule Kick.',
    list: terminals.map(({ k, v }) => [v, k + ' cylinder']) },
  { id: 'dragon-strike', label: 'Strike', title: 'Ride the dragon + Dragon Strike', goal: 'Call the dragon and fly to the Hatchery. Survive the lockdown (the last wave opens all four directions), then take Dragon Strike.' },
  { id: 'egg', label: 'Egg', title: 'Dragon Egg → Gauntlet', goal: 'Warm it with dragon fire or a Dragon Strike, finish that round and one full round. Then three trials: napalm kills, penetration multi-kills, melee kills.',
    list: [['Hatchery', 'Shoot the egg down'], ['Dragon Command', 'Warm it in the nest'], ['Hatchery basement', 'Incubate it after the trials'], ['Spawn tombstone', 'Collect the Gauntlet']] },
  { id: 'valves', label: 'Valves', title: 'Valve network', goal: 'Destroy a Valkyrie Drone by the Hatchery basement generator: the green light shows for about 5 minutes. Set the other five valves, then take the cylinder to S.O.P.H.I.A.' },
  { id: 'kronos', label: 'KRONOS', title: 'Spell KRONOS', goal: 'Shoot the sides of S.O.P.H.I.A.’s letter wheels, top to bottom, to spell KRONOS, then interact. Widow’s Wine and Electric Cherry can turn them by accident.' },
  { id: 'trophies', label: 'Trophies', title: 'Six silver trophies', goal: 'Collect all six, then place the set at Dragon Command.',
    list: checklist('trophies') },
  { id: 'challenges', label: 'Challenges', title: 'S.O.P.H.I.A. challenges', goal: 'Complete each challenge the lit trophies show; start each with the button under the monitor, not on a Valkyrie round. The Group 935 keycard lockdown always comes last.' },
  { id: 'power-core', label: 'Core', title: 'Power Core + boss route', goal: 'Take the Power Core and send it to Nikolai with the Gauntlet Whelp at spawn. Back at S.O.P.H.I.A., everyone stands on the floor grate; press the button in the pillar ring.' },
  { id: 'dragon-boss', label: 'Dragon', title: 'Kill the dragon', goal: 'Wait for Nikolai’s harpoon at each landing. Shoot the glowing wound: right shoulder by the wing, then belly, then neck.' },
  { id: 'nikolai', label: 'Nikolai', title: 'Defeat Nikolai', goal: 'Break the two yellow torso lights and both shoulder cores; the shoulders open while he deploys R.A.P.S. Then finish the exposed center core.' },
];

export default gorodLeanSteps;
