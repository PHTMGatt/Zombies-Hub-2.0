// src/data/sideEE/rev.js
// Revelations side Easter eggs. Checked 2026-12-06 (Zombies dept): every line has two or more independent guides
// behind it. The Keeper Protector is a main-quest step (Revelations guide). Left out as single-source or disputed:
// the M1927 chalk messages (order and two spots disputed), the Buzz Cut time limit, melee weapon costs, the Katana
// cost, the other hats' requirements and bonuses, upgraded Li'l Arnies.
//
// Sources
//   the gift:  zombiescodex.com/black-ops-3/revelations/ ; codzombieguides.com/revelations
//   radio:     gameranx.com/features/id/72984 (secret song) ; zombiescodex
//   free perk: codzombieguides ; accelerated-ideas.com/news/zombies-revelations-side-easter-eggs.aspx
//   melee:     gameranx.com/features/id/73105 ; segmentnext.com/black-ops-3-zombies-revelations-secret-melee-weapons-locations-guide
//   hats:      gameranx.com/features/id/72992 ; accelerated-ideas (as above)
//   katana:    gameranx.com/features/id/74263 ; accelerated-ideas (as above)
export const revSteps = [
  {
    id: 'free-perk',
    title: 'Free perk (wall-run)',
    goal: 'In the Der Eisendrache section, turn on low gravity, then wall-run and jump up and around the outside of the room to a perk bottle: a random perk, for everyone in co-op.',
  },
  {
    id: 'melee-trials',
    title: 'Time-trial melee weapons',
    goal: 'Reach each round inside its time limit, then buy the weapon from the board at the top of the Shangri-La temple stairs, on the right.',
    refs: [{
      type: 'facts',
      label: 'Unlocks',
      items: [
        { k: 'Round 5', v: 'Under 5 min: Nunchucks' },
        { k: 'Round 10', v: 'Under 12 min: Skull Splitter' },
        { k: 'Round 15', v: 'Buzz Cut (guides differ on the time limit)' },
        { k: 'Round 20', v: 'Under 32 min: Nightbreaker' },
      ],
    }],
  },
  {
    id: 'katana',
    title: 'Takeo’s Katana',
    goal: 'Only if you have finished all five earlier BO3 main Easter eggs. Grab the wisp on the Spawn truck’s headlights; when the main quest opens Samantha’s room, use the “?” box there. The Katana then appears on the Shangri-La melee board.',
  },
  {
    id: 'hats',
    title: 'Hats on the Kino stage',
    goal: 'Finish a hat’s challenge, then take it off a mannequin on the Kino der Toten stage.',
    refs: [{
      type: 'facts',
      label: 'Challenges',
      items: [
        { k: 'Wolf', v: 'Der Eisendrache low gravity on: grenade the cracked wall above the skulls, then kill zombies near the skull that drops' },
        { k: 'Keeper', v: 'Let your summoned Keeper Protector kill zombies' },
        { k: 'Viking', v: 'Shoot the Der Eisendrache clock 9-3-5, then get headshot kills next to the 4 urns: Der Eisendrache, Kino projector room, Verrückt kitchen, Origins' },
      ],
    }],
  },
  {
    id: 'radio',
    title: 'Old-songs radio',
    goal: 'Open Nacht (override any Corruption Engine), then press four hidden buttons fast until a chime. Shoot the WW2 radio that appears in Nacht: shoot again to skip a song, knife it to stop.',
    refs: [{
      type: 'facts',
      label: 'Buttons',
      items: [
        { k: '1', v: 'Dark corner right of the Der Eisendrache portal' },
        { k: '2', v: 'Upstairs in the Apothicon tesla room, by the crates' },
        { k: '3', v: 'Top of the stairs by the Tombstone room, under a bright light' },
        { k: '4', v: 'Bottom level by the spiral stairs, cracked corner wall' },
      ],
    }],
  },
  {
    id: 'song',
    title: 'Song: “The Gift”',
    goal: 'Hold Use on three teddy bears: Verrückt, on a wheelchair in the green-container room (KN-44 wall-buy) · Kino, front-row seat facing the stage · the Mob of the Dead section, on a stool.',
  },
];

export const revSources = [
  { label: 'Zombies Codex', href: 'https://www.zombiescodex.com/black-ops-3/revelations/' },
  { label: 'CoD Zombie Guides', href: 'https://www.codzombieguides.com/revelations' },
  { label: 'Gameranx', href: 'https://gameranx.com/features/id/73105/article/black-ops-3-revelations-how-to-unlock-bonus-melee-weapons' },
  { label: 'SegmentNext', href: 'https://segmentnext.com/black-ops-3-zombies-revelations-secret-melee-weapons-locations-guide' },
];

export default [];
