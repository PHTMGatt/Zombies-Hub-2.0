// Revelations headgear for the guide and its field notes.
// Facts: docs/sources/revelations.md, "### Hats and helmets" and Conflicts. `sources` ids are that sheet's Sources table.
// Shape: { id, name, effect, steps: [imperative strings, in play order], notes: [tips, conflicts, single-source facts], sources }.
// Purple Jugg / purple Stamin-Up sit on a second perk row and stack with the real perks.

export const helmetRules = [
  'Every head except Al’s Hat appears on a mannequin on the Kino der Toten stage.',
  'Purple Jugg / Stamin-Up bonuses stack with the real perks and use no perk slot.',
  'Co-op: progress is shared; everyone can wear the same item (wiki).',
];

export default [
  {
    id: 'als-hat',
    name: 'Al’s Hat',
    effect: 'Cosmetic only.',
    steps: ['Take it from the upstairs cell in the Mob of the Dead cell block, facing the way into Origins.'],
    notes: ['Free from the start; no challenge, no Kino mannequin.'],
    sources: ['S3', 'S12', 'S13'],
  },
  {
    id: 'dire-wolf',
    name: 'Dire Wolf Head',
    effect: 'Purple Stamin-Up (longer sprint).',
    steps: [
      'Der Eisendrache Undercroft: stand on the four plates round the pyramid for low gravity.',
      'Grenade the high wall hole by the Kuda wall-buy; a wolf skull drops.',
      'With low gravity on, kill 15 zombies near the floating skull.',
      'Wolf howl: take it from the Kino stage, back centre.',
    ],
    notes: [
      'The skull only takes souls while low gravity is on.',
      'Widow’s Wine grenades work.',
    ],
    sources: ['S3', 'S12', 'S13', 'S14'],
  },
  {
    id: 'siegfried',
    name: 'Helmet of Siegfried',
    effect: 'Purple Jugg: +1 hit from zombies.',
    steps: [
      'Der Eisendrache Corruption Engine: shoot IX, III, V (9-3-5) on the floating clock; a bell tolls.',
      'Get about 5 headshot kills next to each sparking urn, any order.',
      'Urn: Der Eisendrache, stairs down to the statue room.',
      'Urn: Kino projector room.',
      'Urn: Verrückt upstairs kitchen.',
      'Urn: Origins, small room up the trench.',
      'Horn: take it from the Kino stage, right side.',
    ],
    notes: [
      'Clock: use a single-shot gun; an automatic can enter a numeral twice (SBZ).',
      'Wiki says 6 headshots per urn; SBZ, ANDYANATOR and Rofl say about 5.',
      'Kill close to the urn or the souls miss it.',
      'Verrückt urn: on the stove (SBZ, ToPro) or the bloody table (wiki, Rofl).',
    ],
    sources: ['S3', 'S12', 'S13', 'S14', 'S15'],
  },
  {
    id: 'margwa',
    name: 'Margwa Head',
    effect: 'Purple Stamin-Up. Margwas: 50% less damage taken, 33% more dealt. Hidden: no damage or stun from void skulls or purple marks.',
    steps: [
      'Use an upgraded sniper to break all three mouths of one Margwa (PC script). Aim for one shot per open mouth.',
      'Defeat both a fire and a void Margwa. The second reel brings rounds of each type. Wiki: one regular, one fire and one void Margwa, one shot per head.',
      'Chime: take it from the Kino stage, left side, next to the Fury Head.',
    ],
    notes: [
      'The community PC script tracks three sniper head breaks on one Margwa and separate fire and void kills.',
      'The wiki and SBZ describe one-shotting each head on one Margwa of each type.',
      'Don’t shoot while every mouth is shut.',
      'ToPro (2016): two elemental Margwas were enough; a regular only counted if killed first.',
    ],
    sources: ['S3', 'S12', 'S13', 'S14'],
  },
  {
    id: 'fury',
    name: 'Fury Head',
    effect: 'Purple Jugg: +1 hit from zombies. Furies: 33% less melee damage taken, 50% more dealt.',
    steps: [
      'Finish the four Corruption Engines. Kill Furies with a bullet weapon, aiming for headshots, until the chime. PC script: 40 kills. Wiki: about 15 headshots.',
      'Chime: take it from the Kino stage, left side.',
    ],
    notes: [
      'The community PC script counts 40 Fury bullet kills after all four engines are powered. Its counter does not check hit location.',
      'The wiki and video guides report about 15 headshots.',
      'ToPro (2016) guessed about 50 kills with normal guns.',
    ],
    sources: ['S3', 'S12', 'S13', 'S14'],
  },
  {
    id: 'keeper-skull',
    name: 'Keeper Skull Head',
    effect: 'Purple Jugg: +1 hit from zombies. Enslaved Keepers: 50% less damage taken, 33% more dealt. Keeper Protector lasts 30 s longer.',
    steps: [
      'Build the Summoning Altar and summon the Keeper Protector.',
      'Let it get 30 kills; a chime plays.',
      'Second part, either way: complete the Dire Wolf Head challenge, or kill about seven Enslaved Keepers with a Corruption Turret (wiki). Listen for the unlock chime after both parts.',
      'Take it from the Kino stage, back centre, right of the Dire Wolf Head.',
    ],
    notes: [
      'The wiki and later video guides describe an alternative using about seven turret kills on Enslaved Keepers. The PC save reference tracks the Dire Wolf and 30 Protector kills.',
      'Rofl (2016) heard the chime after 10-20 kills; ToPro after 20-30.',
    ],
    sources: ['S3', 'S12', 'S13', 'S14', 'S16'],
  },
  {
    id: 'king',
    name: 'Helmet of the King',
    effect: 'Purple Stamin-Up. Bosses (Panzer, every Margwa): 50% less damage taken, 33% more dealt. No damage from elemental zombie deaths. Hidden: no damage or stun from shock mines, Panzer death blasts, void skulls or purple marks.',
    steps: [
      'Any order:',
      'Kill about 50 zombies with traps: Verrückt electric trap or Origins flogger.',
      'Break a Panzer’s arm gun (PC script). The wiki and video guides shoot its chest core instead.',
      'Shoot off a Panzer’s face plate.',
      'Final cue: take it from the Kino stage, right side, at the back.',
    ],
    notes: [
      'One Panzer can give both; fire in bursts so it doesn’t die first.',
      'First Panzer about round 18-20, the next about 10 rounds later (wiki).',
      'The community PC script and save reference track gun and faceplate detachment. If a cue never plays, try another Panzer.',
      'Also called the Knight or Crusader helmet.',
    ],
    sources: ['S3', 'S12', 'S13', 'S14', 'S17', 'S18'],
  },
  {
    id: 'apothicon',
    name: 'Apothicon Mask',
    effect: 'Purple Jugg + Stamin-Up: +1 hit from all enemies, 50% more damage, 33% less taken (10 zombie hits with Jugg). Hidden: no stun from shock mines or void skulls; they still hurt.',
    steps: [
      'Go to the Giant Apothicon stomach (Pack-a-Punch room).',
      'Wait for the rumble and thick green mist (about every 3 min).',
      'Keep yourself and the target in the stomach acid during green mist. Listen for a chime as each enemy group is complete.',
      'PC script counters: 50 zombies, 10 Furies, 10 Enslaved Keepers, 5 Parasites, 5 spiders, 3 Margwas. Wiki: 5 Enslaved Keepers, 15 Parasites, 15 spiders.',
      'The wiki and Ray recommend including at least two Margwa types.',
      'Final chime: take it from the Kino stage, middle.',
    ],
    notes: [
      'The wiki lists 15 Parasites and 15 spiders. SBZ, ANDYANATOR and Ray Pooperton report five each. The PC script and save reference count five each and ten Keepers. Other guides list five Keepers.',
      'The PC script lists six enemy groups. Rofl’s 2016 route also killed a Panzer.',
      'Li’l Arnies, Apothicon Servant and Wonder Weapons all count.',
    ],
    sources: ['S3', 'S12', 'S13', 'S14', 'S18', 'S19'],
  },
];
