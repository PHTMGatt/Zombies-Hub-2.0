const buildables = [
  {
    id: 'shield-parts',
    name: 'Guard of Fafnir (Dragon Shield)',
    type: 'Required Gear',
    // One row per part. `image` stays null until we have our own part photos; then the card's
    // single image slot shows the selected part (see Buildables.jsx).
    parts: [
      { id: 'maw', step: 'Collect 1 shield part: Armory (Maw)', hint: 'wall by the Wunderfizz · upstairs wall · top-floor crate', image: null },
      { id: 'visage', step: 'Collect 1 shield part: Infirmary (Visage)', hint: 'top of the Bunker stairs · right bunk bed · debris by Stamin-Up', image: null },
      { id: 'core', step: 'Collect 1 shield part: Bunker / Dept. Store (Core)', hint: 'Juggernog room chair · truck door · shelf by the trap switch', image: null },
    ],
    note: 'The exact part spawn within each area is randomized. The shield is required for the egg progression and one of the silver trophies.',
  },
  {
    id: 'dragon-controller',
    name: 'Dragon Network Controller',
    type: 'Quest Assembly',
    steps: [
      'Complete the blue Code Cylinder Groph Module defense from Dragon Command.',
      'Complete the yellow Code Cylinder Groph Module defense from Supply Depot.',
      'Complete the red Code Cylinder Groph Module defense from Tank Factory.',
      'Install all three recovered parts into the generator in the Operations Bunker / Mule Kick area.',
    ],
    note: 'Completing this assembly enables the dragon network so you can ride to the Hatchery / Pack-a-Punch area.',
  },
  {
    id: 'gauntlet',
    name: 'Gauntlet of Siegfried',
    type: 'Quest Specialist',
    steps: [
      'Shoot down the Dragon Egg in the Hatchery and place it in a nest.',
      'Let the dragon breathe on the egg, wait the required rounds, then pick it back up.',
      'Fill the egg with Napalm Zombie kills, penetration multi-kills, then melee kills.',
      'Complete the Hatchery egg lockdown, wait the required rounds, then place the finished egg at spawn to receive the Gauntlet.',
    ],
    note: 'The Gauntlet is used later for the final trophy and the Groph Module drop challenge.',
  },
];

// Cards with parts take their checklist from them.
for (const item of buildables) if (item.parts) item.steps = item.parts.map(part => part.step);

export default buildables;
