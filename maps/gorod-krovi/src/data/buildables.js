const buildables = [
  {
    id: 'shield-parts',
    name: 'Guard of Fafnir (Dragon Shield)',
    type: 'Required Gear',
    steps: [
      'Collect 1 shield part: Armory (Maw)',
      'Collect 1 shield part: Infirmary (Visage)',
      'Collect 1 shield part: Bunker / Dept. Store (Core)',
    ],
    // Where the part can be, one short sub-line per step (same order as steps).
    hints: [
      'wall by the Wunderfizz · upstairs wall · top-floor crate',
      'top of the Bunker stairs · right bunk bed · debris by Stamin-Up',
      'Juggernog room chair · truck door · shelf by the trap switch',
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

export default buildables;
