import revelationsFreePerkWallRun from '../../assets/images/Secrets/revelations-free-perk-wall-run.webp';
import revelationsLilArniesUpgrade from '../../assets/images/Secrets/revelations-lil-arnies-upgrade.webp';
import revelationsAllZombieSongsRadio from '../../assets/images/Secrets/revelations-all-zombie-songs-radio.webp';
import revelationsTheGiftKinoTeddyBear from '../../assets/images/Secrets/revelations-the-gift-kino-teddy-bear.webp';
import apothicon from '../../../../../maps/revelations/src/assets/helmets/apothicon.webp';

// src/data/sideEE/rev.js
// Revelations side Easter eggs. See docs/sources/revelations.md for the videos, disputed figures and PC script comparison.
//
// Sources
//   the gift:  zombiescodex.com/black-ops-3/revelations/ ; codzombieguides.com/revelations
//   radio:     gameranx.com/features/id/72984 (secret song) ; zombiescodex
//   free perk: codzombieguides ; accelerated-ideas.com/news/zombies-revelations-side-easter-eggs.aspx
//   melee:     gameranx.com/features/id/73105 ; segmentnext.com/black-ops-3-zombies-revelations-secret-melee-weapons-locations-guide
//   hats:      gameranx.com/features/id/72992 ; accelerated-ideas (as above)
//   katana:    gameranx.com/features/id/74263 ; accelerated-ideas (as above)
// 2026-12-07: katana rules and reward, the Wolf kill count, the Keeper hat's second step, the Margwa, Fury, King and
// Apothicon headgear and the Li'l Arnie upgrade come from docs/sources/revelations.md (two sources, or one timestamped
// video with nothing against it).
// 2026-12-07 (helmets pass): Wolf hole spot, Al’s Hat, King traps and the Apothicon count note come from the sheet's
// "Hats and helmets" block (wiki plus SBZ, ANDYANATOR, Ray Pooperton). Full per-hat data: maps/revelations/src/data/helmets.js.
export const revSteps = [
  {
    id: 'free-perk',
    film: { artwork: revelationsFreePerkWallRun, videoId: 'WTGTp5VJNts', start: '00:29' },
    title: 'Free perk (wall-run)',
    goal: 'In the Der Eisendrache section, turn on low gravity, then wall-run and jump up and around the outside of the room to a perk bottle: a random perk, for everyone in co-op.',
  },
  {
    id: 'melee-trials',
    film: { videoId: '5ubYEOggujY', start: '00:11' },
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
    film: { videoId: '5ubYEOggujY', start: '10:58', label: 'Spawn truck wisp' },
    title: 'Takeo’s Katana',
    goal: 'Only if you have finished all five earlier BO3 main Easter eggs. Grab the wisp on the Spawn truck’s headlights; when the main quest opens Samantha’s room, use the “?” box there. The Katana then appears on the Shangri-La melee board.',
    critical: ['Take no damage while carrying the wisp.'],
    refs: [{ type: 'facts', items: [{ k: 'Reward', v: 'One-hit kills to about round 42, and every wall or Box gun comes Pack-a-Punched' }] }],
  },
  {
    id: 'hats',
    film: { artwork: apothicon, videoId: 'BA87HyIVmvw', start: '00:06' },
    title: 'Masks & Helmets',
    goal: 'Collect unlocked heads on the Kino stage.',
    refs: [{
      type: 'facts',
      label: 'Challenges',
      items: [
        { k: 'Wolf', v: 'Der Eisendrache low gravity on: grenade the high wall hole by the Kuda wall-buy, then kill zombies near the skull that drops' },
        { k: 'Keeper', v: 'Let your summoned Keeper Protector get 30 zombie kills' },
        { k: 'Viking', v: 'Shoot the Der Eisendrache clock 9-3-5, then get headshot kills next to the 4 urns: Der Eisendrache, Kino projector room, Verrückt kitchen, Origins' },
      ],
    }, {
      type: 'facts',
      label: 'More detail',
      items: [
        { k: 'Wolf kills', v: '15 near the floating skull' },
        { k: 'Keeper, step 2', v: 'About 7 Enslaved Keepers with a Corruption Turret (skipped if you already have the Wolf head)' },
        { k: 'Margwa head', v: 'PC script: a sniper on all three mouths of one Margwa, plus a fire and a void kill. Wiki: one-shot every head of a regular, fire and void Margwa; wonder weapons don’t count' },
        { k: 'Fury head', v: 'PC script: 40 bullet kills after all four engines. Wiki: about 15 headshots; Furies from the engines don’t count' },
        { k: 'Helmet of the King', v: 'About 50 trap kills (Verrückt electric trap or Origins flogger), plus a Panzer, any order. PC script: break its gun and face plate. Wiki: shoot its chest core and face plate' },
        { k: 'Apothicon mask', v: 'During the green mist, kills in the acid pool: 50 zombies, 10 Furies, 10 Keepers, 5 Parasites, 5 spiders, 3 Margwas (PC script). Wiki: 5 Keepers, 15 Parasites and 15 spiders' },
        { k: 'Al’s Hat', v: 'No challenge: in an upstairs Mob of the Dead cell; cosmetic only, not on the stage' },
      ],
    }],
  },
  {
    id: 'arnies',
    film: { artwork: revelationsLilArniesUpgrade, videoId: '5ubYEOggujY', start: '05:41' },
    title: 'Upgraded Li’l Arnies (SBZ)',
    goal: 'Get 150 Li’l Arnie kills, then throw one into the Spawn church window and wait for Samantha’s laugh.',
  },
  {
    id: 'radio',
    film: { artwork: revelationsAllZombieSongsRadio, videoId: 'cRQaGmif6rU', start: '00:20' },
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
    film: { artwork: revelationsTheGiftKinoTeddyBear, videoId: 'qljon85gwaQ', start: '00:18' },
    title: 'Song: “The Gift”',
    goal: 'Hold Use on three teddy bears: Verrückt, on a wheelchair in the green-container room (KN-44 wall-buy) · Kino, front-row seat facing the stage · the Mob of the Dead section, on a stool.',
  },
];

export const revSources = [
  { label: 'Revelations headgear · PC script', href: 'https://github.com/shiversoftdev/t7-source/blob/main/scripts/zm/zm_genesis_wearables.gsc' },
  { label: 'Revelations mask paths · saved progress', href: 'https://github.com/colin969/bo3_archipelago/blob/main/SAVE_SYSTEM.md#revelations' },
  { label: 'Radio button route · EliteSnipersRF', href: 'https://www.youtube.com/watch?v=cRQaGmif6rU&t=24s' },
  { label: 'The Gift · GregFPS', href: 'https://www.youtube.com/watch?v=qljon85gwaQ' },
  { label: 'Zombies Codex', href: 'https://www.zombiescodex.com/black-ops-3/revelations/' },
  { label: 'CoD Zombie Guides', href: 'https://www.codzombieguides.com/revelations' },
  { label: 'Gameranx', href: 'https://gameranx.com/features/id/73105/article/black-ops-3-revelations-how-to-unlock-bonus-melee-weapons' },
  { label: 'SegmentNext', href: 'https://segmentnext.com/black-ops-3-zombies-revelations-secret-melee-weapons-locations-guide' },
];

export default [];
