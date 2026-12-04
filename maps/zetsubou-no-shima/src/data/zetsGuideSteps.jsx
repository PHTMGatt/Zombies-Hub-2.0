/*
 * Seeds of Doubt, main guide: a FLAT list (Bryen, 2026-11-16). Each step is { id, title, goal, links }: the action,
 * the quantity, the weapon if it matters (Bryen, 2026-12-03). The how-to lives on the tabs the links point to.
 * The main guide groups the ids into the egg's three phases (pages/MainGuide.jsx): set-up, the three cogs (any
 * order), the elevator and boss. Ids and order are fixed: search, achievements and "Back to step N" use them.
 * Sources: game scripts (t7-source zm_island_*.gsc), CoD Wiki notes (zh-notes-1126/ee/zetsubou-no-shima.md),
 * codzombiesguides.com Zetsubou main quest.
 */
const BASE = '/maps/zetsubou-no-shima';

const zetsGuideSteps = [
  {
    id: 'trials',
    title: 'Three Trials each',
    goal: 'Every player completes all three of their Trials at the challenge tablets near spawn.',
    links: [{ to: `${BASE}/skull`, section: 'trials', label: 'Trials' }],
  },
  {
    id: 'skulls',
    title: 'Clean the four skulls',
    goal: 'Defend all four skulls on their matching pedestals, then take the Skull of Nan Sapwe and kill the Keepers (20 solo).',
    links: [{ to: `${BASE}/skull`, section: 'skulls', label: 'Pedestals + Keepers' }],
  },
  {
    id: 'bunker',
    title: 'Bunker + Pack-a-Punch',
    goal: 'Power Lab A and Lab B with a full bucket of any water, open the bunker, survive the lockdown, collect the 3 Pack-a-Punch parts.',
    links: [{ to: `${BASE}/buildables`, section: 'shield', label: 'Shield + Gas Mask' }],
  },
  {
    id: 'kt4',
    title: 'Build the KT-4',
    goal: 'Collect the 3 parts (scientist vial, spider venom, underwater plant), then build the KT-4.',
    links: [{ to: `${BASE}/buildables`, section: 'kt4', label: 'KT-4 parts' }],
  },
  {
    id: 'reveal',
    title: 'Reveal the elevator',
    goal: 'Mesmerize the blueprint in Living Quarters, then the wall left of the dead elevator.',
    links: [{ to: `${BASE}/cogs`, section: 'reveal', label: 'Reveal spots' }],
  },
  {
    id: 'masamune',
    title: 'Upgrade to the Masamune',
    goal: 'Collect the Divinium vial, the Giant Spider fang and the rainbow water plant, then craft the Masamune.',
    links: [{ to: `${BASE}/buildables`, section: 'masamune', label: 'Masamune parts' }],
  },
  {
    id: 'cog-1',
    title: 'Cog 1 — Anywhere But Here!',
    goal: 'After the reveal, use Anywhere But Here! and take the cog from the floor of the room above Lab A.',
    links: [{ to: `${BASE}/cogs`, section: 'cog-1', label: 'Cog room' }],
  },
  {
    id: 'cog-2',
    title: 'Cog 2 — AA Cannon',
    goal: 'Grow a plant with blue water and one KT-4 shot each round for three rounds, then fire its shell at the cargo plane.',
    links: [{ to: `${BASE}/cogs`, section: 'cog-2', label: 'Landing spots' }],
  },
  {
    id: 'cog-3',
    title: 'Cog 3 — Zipline',
    goal: 'Charge your shield in the Trials lightning, shock the zipline panel, then ride and melee to drop onto the small dock.',
    links: [{ to: `${BASE}/cogs`, section: 'cog-3', label: 'Zipline drop' }],
  },
  {
    id: 'elevator',
    title: 'Open the elevator',
    goal: 'Place all three cogs in the generator, then everyone rides down in a fresh gas mask.',
    links: [{ to: `${BASE}/elevator-battle`, section: 'elevator', label: 'Elevator' }],
  },
  {
    id: 'thrasher',
    title: 'Defeat the Giant Thrasher',
    goal: 'With the Masamune: shoot the 3 vines, then 3 arm spores (one per wave), then the open core.',
    links: [{ to: `${BASE}/elevator-battle`, section: 'fight', label: 'Boss Fight' }],
  },
];

export default zetsGuideSteps;
