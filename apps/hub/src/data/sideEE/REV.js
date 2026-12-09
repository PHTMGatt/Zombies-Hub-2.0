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
    goal: 'Turn on low gravity at the Der Eisendrache pyramid and follow the outside wall-run to the perk bottle. In co-op, each player can make the run and claim a random perk.',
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
    goal: 'Look for a wisp on the Spawn truck’s headlight. Carry it to the “?” box in Samantha’s room during the Kronorium trip. Buy the katana at the top of the Shangri-La stairs toward Der Eisendrache.',
    critical: ['Take no damage while carrying the wisp.'],
    refs: [{ type: 'facts', items: [{ k: 'Wisp prerequisite', v: 'The wiki lists a lobby member with A Better Tomorrow. SBZ describes completing the five earlier main quests. Check the truck for the wisp.' }, { k: 'Reward', v: 'One-hit kills to about round 42, and every wall or Box gun comes Pack-a-Punched' }] }],
  },
  {
    id: 'hats',
    film: { artwork: apothicon, videoId: 'BA87HyIVmvw', start: '00:06' },
    title: 'Masks & Helmets',
    goal: 'Seven unlockable heads appear on the Kino stage. Pick up Al’s Hat directly from an upstairs Mob cell.',
    refs: [{
      type: 'facts',
      label: 'Challenges',
      items: [
        { k: 'Wolf', v: 'Der Eisendrache low gravity on: grenade the high wall hole by the Kuda wall-buy, then kill zombies near the skull that drops' },
        { k: 'Keeper', v: 'Let your summoned Keeper Protector kill zombies' },
        { k: 'Viking', v: 'Shoot the Der Eisendrache clock 9-3-5, then get headshot kills next to the 4 urns: Der Eisendrache, Kino projector room, Verrückt kitchen, Origins' },
      ],
    }, {
      type: 'facts',
      label: 'More detail',
      items: [
        { k: 'Wolf kills', v: '15 near the floating skull' },
        { k: 'Keeper, step 2', v: 'Earn the Dire Wolf Head and let the Keeper Protector kill zombies until its chime. Some guides also report a turret route.' },
        { k: 'Margwa head', v: 'Use an upgraded sniper on all three mouths of one Margwa. Defeat a fire and a void Margwa and listen for the unlock chime.' },
        { k: 'Fury head', v: 'Finish the four engines, then kill Furies with a bullet weapon until the chime. Guides report about 15 headshots. The PC script counts 40 bullet kills.' },
        { k: 'Helmet of the King', v: 'Get trap kills until the cue and shoot off a Panzer’s faceplate. For the other cue, guides target the chest core. The PC script tracks gun detachment.' },
        { k: 'Apothicon mask', v: 'During green mist, keep yourself and each enemy in the stomach acid. Listen for a chime for each group. The PC script counts 50 zombies, 10 Furies, 10 Keepers, 5 Parasites, 5 spiders and 3 Margwas. Guide counts differ.' },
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
    goal: 'Override any Corruption Engine to open Nacht. Press its four hidden buttons quickly in any order until you hear a click. Shoot the downstairs radio to play or skip a song. Knife it to stop.',
    refs: [{
      type: 'facts',
      label: 'EliteSnipersRF’s button route',
      items: [
        { k: '1', v: 'Upstairs, around the corner from the console' },
        { k: '2', v: 'At the back of the upstairs floor' },
        { k: '3', v: 'Downstairs, by the window' },
        { k: '4', v: 'At the top of the stairs on the right' },
      ],
    }],
  },
  {
    id: 'song',
    film: { artwork: revelationsTheGiftKinoTeddyBear, videoId: 'qljon85gwaQ', start: '00:18' },
    title: 'Song: “The Gift”',
    goal: 'Hold Use on three teddy bears. In Verrückt, check the chair near the Mob jump-pad landing. In Kino, check the front row facing the stage. In Mob, look on the chair by the tunnel from Origins.',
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
