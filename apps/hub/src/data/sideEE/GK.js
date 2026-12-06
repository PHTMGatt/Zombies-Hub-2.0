// src/data/sideEE/gk.js
// Gorod Krovi side Easter eggs. Checked 2026-12-06 (Zombies dept): every line has two or more independent
// guides behind it. Details the guides disagree on (kill counts, egg cooling time, the Wings mannequin floor and
// prerequisite, the helmet unlock task, the upgraded Dragon Strike's effect) are left out on purpose.
//
// Sources
//   gauntlet: gameranx.com/features/id/64346 ; segmentnext.com/call-of-duty-black-ops-3/maps/gorod-krovi/gauntlet-of-siegfried ;
//             zombiescodex.com/black-ops-3/gorod-krovi/ ; margwa.net/gorod-krovi
//   strike:   gameranx.com/features/id/65166 ; segmentnext.com/black-ops-3-zombies-gorod-krovi-dragon-strike-upgrade ; zombiescodex
//   wings:    gameranx.com/features/id/64995 ; codzombiesguides.com/side-quests/black-ops-3/gorod-krovi/helmets-and-wings ; zombiescodex
//   helmets:  gameranx.com/features/id/64972 ; codzombiesguides helmets-and-wings ; zombiescodex
//   shield:   codzombiesguides dragon-shield-upgrade ; zombiescodex
//   trials:   zombiescodex ; callofduty.fandom.com/wiki/Trials (search snippet) ; thegamer.com (free perk, Max Ammo)
//   song:     gameranx.com/features/id/64305 ; segmentnext secret-song ; codzombiesguides.com/side-quests/black-ops-3/gorod-krovi/dead-ended/ ; zombiescodex
export const gkSteps = [
  {
    id: 'gauntlet',
    title: 'Gauntlet of Siegfried (dragon egg)',
    goal: 'Egg down, heated, three trials, incubated, then claim it at your spawn grave.',
    refs: [{
      type: 'facts',
      label: 'In order',
      items: [
        { k: 'Egg', v: 'Hatchery basement, above the sewer entrance: shoot the board under it, grab it before you drop' },
        { k: 'Heat', v: 'Dragon Command nest, by the sign at the foot of the big building’s steps: dragon fire or Dragon Strike. Take it once it cools' },
        { k: 'Trials', v: 'At your spawn grave: napalm-zombie kills, then penetrating multikills, then melee kills' },
        { k: 'Incubate', v: 'Hatchery basement (starts a lockdown). Let it cool, take it, claim at the spawn grave' },
      ],
    }],
  },
  {
    id: 'dragon-strike',
    title: 'Upgraded Dragon Strike',
    goal: 'Dragon Strike kills until a dragon roars, burn your Iron Cross flag with Dragon Strike, then rerun the Hatchery lockdown.',
    refs: [{
      type: 'facts',
      label: 'Flags (one per player, outside the map)',
      items: [
        { k: 'Spawn', v: 'Left of Quick Revive, in a building window past the water pipe' },
        { k: 'Dragon Command', v: 'Far wall, behind the rubble' },
        { k: 'Tank Factory', v: 'Right of the summon catwalk, on the ground below' },
        { k: 'Supply Depot', v: 'Far off in the fog, by a wrecked building' },
        { k: 'Lockdown', v: 'Upper Hatchery console. Fire Dragon Strike every wave; each lockdown lights 1 of 4 lights. All 4 lit: claim it there' },
      ],
    }],
  },
  {
    id: 'wings',
    title: 'Dragon Wings',
    goal: 'Ride the dragon from all three platforms (Dragon Command, Supply Depot, Tank Factory), then take the wings from a Department Store mannequin.',
    refs: [{
      type: 'facts',
      label: 'Effect',
      items: [
        { k: 'Resist', v: '30% fire and 30% explosive damage' },
        { k: 'Travel', v: 'Free, instant trip to the Hatchery (Pack-a-Punch) from any dragon platform' },
      ],
    }],
    problems: ['Wings or one helmet: you wear one at a time.'],
  },
  {
    id: 'helmets',
    title: 'Mangler and Valkyrie helmets',
    goal: 'Fight Manglers (or Valkyrie drones) until the completion jingle plays, then take the helmet from a Department Store mannequin.',
    refs: [{
      type: 'facts',
      label: 'Effect',
      items: [
        { k: 'Mangler helmet', v: '50% less damage from Manglers, 30% more damage to them' },
        { k: 'Valkyrie helmet', v: 'The same against Valkyrie drones' },
      ],
    }],
  },
  {
    id: 'tiamats-maw',
    title: 'Tiamat’s Maw (shield upgrade)',
    goal: 'Get Guard of Fafnir kills, shoot the three purple symbols, hold the shield in dragon fire until a big roar, then use the dead dragon in spawn.',
    refs: [{
      type: 'facts',
      label: 'Purple symbols',
      items: [
        { k: '1', v: 'Dragon Command' },
        { k: '2', v: 'Tank Factory, on the giant robot’s arm' },
        { k: '3', v: 'Supply Depot, the broken roof' },
      ],
    }],
  },
  {
    id: 'trials',
    title: 'Trials at your gravestone',
    goal: 'Your own gravestone in spawn shows three random trials. Finish one and claim its reward at the grave: a random perk, Max Ammo or a Pack-a-Punched weapon.',
  },
  {
    id: 'song',
    title: 'Song: “Dead Ended”',
    goal: 'Hold Use on three vodka bottles: Department Store ground-floor couch (just in from spawn) · the Operations Bunker crash site, among the truck’s spilled crates · Supply Depot first-floor room behind the 1,500 door, on the shelf.',
  },
];

export const gkSources = [
  { label: 'Zombies Codex', href: 'https://www.zombiescodex.com/black-ops-3/gorod-krovi/' },
  { label: 'CoD Zombies Guides', href: 'https://www.codzombiesguides.com/side-quests/black-ops-3/gorod-krovi/helmets-and-wings' },
  { label: 'SegmentNext', href: 'https://segmentnext.com/call-of-duty-black-ops-3/maps/gorod-krovi/gauntlet-of-siegfried' },
  { label: 'Gameranx', href: 'https://gameranx.com/features/id/64346/article/black-ops-3-gorod-krovi-how-to-wield-the-gauntlet-of-siegfried/' },
];

export default [
  {
    id: 'gk-video',
    title: 'Gorod Krovi Side-EE Video',
    videoUrl: 'https://www.youtube.com/embed/3zECn4yFCpE',
  },
];
