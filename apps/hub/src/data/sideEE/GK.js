import gkGauntletOfSiegfried from '../../../../../maps/gorod-krovi/src/assets/gk-gauntlet-of-siegfried.webp';
import gkDragonStrikeUpgradeDragonCommandFlag from '../../assets/images/Secrets/gk-dragon-strike-upgrade-dragon-command-flag.webp';
import gkHelmetsAndWingsDragonWings from '../../assets/images/Secrets/gk-helmets-and-wings-dragon-wings.webp';
import gkHelmetsAndWingsManglerHelmet from '../../assets/images/Secrets/gk-helmets-and-wings-mangler-helmet.webp';
import gkDragonShieldUpgradeDragonCommandSymbols from '../../assets/images/Secrets/gk-dragon-shield-upgrade-dragon-command-symbols.webp';
import gkMonkeyBombsUpgradeBlueFlask from '../../assets/images/Secrets/gk-monkey-bombs-upgrade-blue-flask.webp';
import gkMeleeWeapons from '../../assets/images/Secrets/gk-melee-weapons.webp';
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
// 2026-12-07: the Tiamat's Maw robot shoulder, SBZ's helmet tasks and mannequins, the Monkey Bomb upgrade and the
// time-trial melee weapons come from docs/sources/gorod-krovi.md (timestamped videos; nothing against them there).
//   trials:   zombiescodex ; callofduty.fandom.com/wiki/Trials (search snippet) ; thegamer.com (free perk, Max Ammo)
//   song:     gameranx.com/features/id/64305 ; segmentnext secret-song ; codzombiesguides.com/side-quests/black-ops-3/gorod-krovi/dead-ended/ ; zombiescodex
export const gkSteps = [
  {
    id: 'gauntlet',
    film: { artwork: gkGauntletOfSiegfried, videoId: 'Z72BrqyOSbA', start: '04:29', label: 'Heating the dragon egg', caption: 'Heating the egg · Gauntlet reward shown at spawn' },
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
    film: { artwork: gkDragonStrikeUpgradeDragonCommandFlag, videoId: '1yAdvnjykT0', start: '02:54', end: '04:23', label: 'Iron Cross flags' },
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
    film: { artwork: gkHelmetsAndWingsDragonWings, videoId: 'Z72BrqyOSbA', start: '05:23', end: '05:44' },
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
    film: { artwork: gkHelmetsAndWingsManglerHelmet, videoId: 'Z72BrqyOSbA', start: '05:44', end: '06:19' },
    title: 'Mangler and Valkyrie helmets',
    goal: 'Fight Manglers (or Valkyrie drones) until the completion jingle plays, then take the helmet from a Department Store mannequin.',
    refs: [{
      type: 'facts',
      label: 'Effect',
      items: [
        { k: 'Mangler helmet', v: '50% less damage from Manglers, 30% more damage to them' },
        { k: 'Valkyrie helmet', v: 'The same against Valkyrie drones' },
      ],
    }, {
      type: 'facts',
      label: 'Tasks (SBZ)',
      items: [
        { k: 'Mangler helmet', v: 'Shoot off 5 Mangler helmets and 5 arm cannons; mannequin on the Department Store 2nd floor' },
        { k: 'Valkyrie helmet', v: 'Shoot the arms off 6 drones and the chest plates off 6; mannequin in front of Juggernog' },
      ],
    }],
  },
  {
    id: 'tiamats-maw',
    film: { artwork: gkDragonShieldUpgradeDragonCommandSymbols, videoId: 'Z72BrqyOSbA', start: '01:49', label: 'Shield symbols' },
    title: 'Tiamat’s Maw (shield upgrade)',
    goal: 'Get Guard of Fafnir kills, shoot the three purple symbols, hold the shield in dragon fire until a big roar, then use the dead dragon in spawn.',
    refs: [{
      type: 'facts',
      label: 'Purple symbols',
      items: [
        { k: '1', v: 'Dragon Command' },
        { k: '2', v: 'Tank Factory, on the fallen robot’s shoulder (seen from the right dragon platform)' },
        { k: '3', v: 'Supply Depot, the broken roof' },
      ],
    }],
  },
  {
    id: 'monkey-upgrade',
    film: { artwork: gkMonkeyBombsUpgradeBlueFlask, videoId: 'Z72BrqyOSbA', start: '06:19' },
    title: 'Upgraded Monkey Bombs',
    goal: 'Take the flowers from the desk upstairs-left in Dragon Command, light a candle with the shield fireball (four spots), then get 25 Monkey kills: a flask drops. Throw a Monkey at your tombstone and take the upgrade from the green flame.',
  },
  {
    id: 'time-trials',
    film: { artwork: gkMeleeWeapons, videoId: 'Z72BrqyOSbA', start: '00:55' },
    title: 'Time-trial melee weapons (SBZ)',
    goal: 'Reach a round fast enough and a melee weapon unlocks: round 5 under 5 min (wrench), round 10 under 13 min, round 15 under 24 min, round 20 under 32 min (Fury’s Song).',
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
