const BASE = '/maps/zetsubou-no-shima';
const DETAILS = `${BASE}/step-details`;

const zetsGuideSteps = [
  {
    id: 'trials',
    title: 'Three Trials each',
    goal: 'Every player finishes all three Trials at the spawn tablets.',
    links: [{ to: DETAILS, section: 'step-1', label: 'Trial requirements' }],
  },
  {
    id: 'skulls',
    title: 'Clean the four skulls',
    goal: 'Match the four skulls to their pedestals. Return each clean skull.',
    links: [{ to: `${BASE}/skull`, section: 'skulls', label: 'Skull guide' }, { to: DETAILS, section: 'step-2', label: 'Ritual sequence' }],
  },
  {
    id: 'bunker',
    title: 'Bunker + Pack-a-Punch',
    goal: 'Use any 115 water at both labs. Open the bunker while both run. Survive the underwater lockdown and get all three Pack-a-Punch parts.',
    links: [{ to: `${BASE}/buildables`, section: 'shield', label: 'Buildables' }, { to: DETAILS, section: 'step-3', label: 'Power and valves' }],
  },
  {
    id: 'kt4',
    title: 'Build the KT-4',
    goal: 'Scientist vial, Lab A spider venom, underwater plant.',
    links: [{ to: `${BASE}/buildables`, section: 'kt4', label: 'Buildables' }, { to: DETAILS, section: 'step-4', label: 'KT-4 ingredients' }],
  },
  {
    id: 'reveal',
    title: 'Reveal the elevator',
    goal: 'Mesmerize the hidden blueprint and the concealed elevator panel with the Skull of Nan Sapwe.',
    links: [{ to: `${BASE}/reveal-blueprint`, label: 'Reveal Blueprint' }, { to: DETAILS, section: 'step-5', label: 'Mesmerize targets' }],
  },
  {
    id: 'masamune',
    title: 'Upgrade to the Masamune',
    goal: 'Bring the spider fang, Divinium vial and rainbow-water plant to the second bench beside the KT-4 bench.',
    links: [{ to: `${BASE}/buildables`, section: 'masamune', label: 'Buildables' }, { to: DETAILS, section: 'step-6', label: 'Rainbow water and cage' }],
  },
  {
    id: 'cog-1',
    title: 'Cog 1 — Anywhere But Here!',
    goal: 'With the elevator quest active, use Anywhere But Here! to reach the hidden room and take the cog.',
    links: [{ to: `${BASE}/cogs/1`, label: 'Cog 1 details' }, { to: DETAILS, section: 'step-7', label: 'Room and exit' }],
  },
  {
    id: 'cog-2',
    title: 'Cog 2 — AA Cannon',
    goal: 'Grow an artillery shell, fire the AA cannon at the cargo plane, find the cog where it lands.',
    links: [{ to: `${BASE}/cogs/2`, label: 'Cog 2 details' }, { to: DETAILS, section: 'step-8', label: 'Shell and smoke trails' }],
  },
  {
    id: 'cog-3',
    title: 'Cog 3 — Zipline',
    goal: 'Charge the shield with the challenge lightning, electrify the zipline panel, drop onto the hidden dock.',
    links: [{ to: `${BASE}/cogs/3`, label: 'Cog 3 details' }, { to: DETAILS, section: 'step-9', label: 'Solo and co-op timing' }],
  },
  {
    id: 'elevator',
    title: 'Open the elevator',
    goal: 'Install all three cogs, put on a fresh gas mask, then descend to the boss arena.',
    links: [{ to: `${BASE}/elevator-battle`, label: 'Gas Mask + Masamune' }, { to: DETAILS, section: 'step-10', label: 'Descent loadout' }],
  },
  {
    id: 'thrasher',
    title: 'Defeat the Giant Thrasher',
    goal: 'Masamune the vine spores, keep moving, and damage the boss whenever its weak point opens.',
    links: [{ to: `${BASE}/elevator-battle`, label: 'Boss Fight' }, { to: DETAILS, section: 'step-11', label: 'Damage cycle' }],
  },
];

export default zetsGuideSteps;
