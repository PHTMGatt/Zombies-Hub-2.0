// Revelations hats and helmets: data contract only, not imported yet (Astra renders it).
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
    effect: 'Purple Stamin-Up (longer sprint). Skips the Keeper Skull turret step.',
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
      'Kill a regular, a fire and a void Margwa, each with one shot per head.',
      'Use a Pack-a-Punched sniper or shotgun; Double Tap is fine.',
      'Chime: take it from the Kino stage, left side, next to the Fury Head.',
    ],
    notes: [
      'Any Wonder Weapon damage voids that Margwa.',
      'Main quest Reel 2 calls 9 Margwas, 3 of each type.',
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
      'Get about 15 Fury headshot kills; a sniper or shotgun helps.',
      'Chime: take it from the Kino stage, left side.',
    ],
    notes: [
      'Furies from Corruption Engines don’t count (wiki).',
      'Wonder Weapons can’t score headshots.',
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
      'Let it get about 30 kills; a chime plays.',
      'Kill about 7 Enslaved Keepers with a Corruption Turret; skip this if you have the Dire Wolf Head.',
      'Take it from the Kino stage, back centre, right of the Dire Wolf Head.',
    ],
    notes: [
      'Order is free: Protector kills first, Wolf later still works.',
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
      'Destroy a Panzer’s chest power core; keep firing after it breaks until the cue.',
      'Shoot off a Panzer’s face plate.',
      'Final cue: take it from the Kino stage, right side, at the back.',
    ],
    notes: [
      'One Panzer can give both; fire in bursts so it doesn’t die first.',
      'First Panzer about round 18-20, the next about 10 rounds later (wiki).',
      'Panzer step can glitch: if no chime, try another Panzer.',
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
      'Standing in the acid during the mist, kill: 50 zombies, 10 Furies, 5 Enslaved Keepers, 5 Parasites, 5 spiders, 3 Margwas (2+ types).',
      'Any order, any weapon; each enemy type chimes when done.',
      'Final chime: take it from the Kino stage, middle.',
    ],
    notes: [
      'Wiki says 15 Parasites and 15 spiders; SBZ, ANDYANATOR and Ray Pooperton say 5 each.',
      'No Panzer needed; Rofl’s 2016 guide added one.',
      'Li’l Arnies, Apothicon Servant and Wonder Weapons all count.',
    ],
    sources: ['S3', 'S12', 'S13', 'S14', 'S18', 'S19'],
  },
];
