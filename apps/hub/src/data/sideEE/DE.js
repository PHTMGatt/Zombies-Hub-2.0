import dePanzerClawHelmetTunnelClawReady from '../../assets/images/Secrets/de-panzer-claw-helmet-tunnel-claw-ready.webp';
import dePlungerMeleeWeapon935Clock from '../../assets/images/Secrets/de-plunger-melee-weapon-935-clock.webp';
import ragnarok from '../../../../../maps/der-eisendrache/src/assets/armory/panzer-ragnarok-part.webp';
// src/data/sideEE/de.js
// Der Eisendrache side Easter eggs. Checked 2026-12-06 (Zombies dept): every line has two or more independent
// guides behind it. Details the guides disagree on (left vs right gondola, the Plunger pickup spot, how much the
// Panzer helmet protects, the BRM tile count) are left out on purpose.
//
// Sources
//   ragnarok: codzombiesguides.com/main-quests/black-ops-3/der-eisendrache ; mmmrkennedy der_eisendrache_guide ; zombiescodex
//   helmet:   codzombiesguides.com/side-quests/black-ops-3/der-eisendrache/panzer-claw-helmet ; mmmrkennedy ; margwa.net/der-eisendrache ; zombiescodex
//   undercroft (Death Machine, BRM): zombiescodex ; margwa.net ; mmmrkennedy
//   gondola:  codzombiesguides.com/side-quests/black-ops-3/der-eisendrache/second-gondola/ ; mmmrkennedy ; margwa.net
//   plunger:  codzombiesguides.com/side-quests/black-ops-3/der-eisendrache/plunger-melee-weapon/ ; mmmrkennedy ; margwa.net ; zombiescodex
//   gobblegum: codzombiesguides free-mega-gobblegum ; mmmrkennedy ; margwa.net ; zombiescodex
//   song:     mmmrkennedy ; margwa.net ; zombiescodex
// 2026-12-07: Ragnarok part 1 re-drop and part 2 spot, shield parts, skeleton zombies, disco and the two extra songs come
// from docs/sources/der-eisendrache.md (two sources each, or one timestamped video with nothing against it).
export const deSteps = [
  {
    id: 'ragnarok',
    film: { artwork: ragnarok, videoId: 'FxpIlV5dN1g', start: '00:40', end: '01:08' },
    title: 'Ragnarok DG-4',
    goal: 'Three parts, built at any workbench.',
    refs: [{
      type: 'facts',
      label: 'Parts',
      items: [
        { k: '1', v: 'Dropped by the first Panzersoldat you kill' },
        { k: '2', v: 'Turn on the Death Ray: the part glows in the sky above the Bastion, in one of two spots. Grab it mid-air from the Upper Courtyard or Lower Courtyard (above Double Tap) Wundersphere' },
        { k: '3', v: 'During a rocket test, flip the lever at the rocket when it turns green, then the lever beside the teleporter once all 3 lights are green. The part appears in the teleporter' },
      ],
    }],
    problems: ['Part 1 vanished? The next Panzersoldat drops it again.'],
  },
  {
    id: 'panzer-helmet',
    film: { artwork: dePanzerClawHelmetTunnelClawReady, videoId: 'FxpIlV5dN1g', start: '03:28', end: '04:23' },
    title: 'Panzer Claw helmet',
    goal: 'Shoot down the three ceiling claws, each as a Panzersoldat walks under it, so the claw kills him. After three claw kills the helmet equips itself: less damage from Panzers.',
    refs: [{
      type: 'facts',
      label: 'Claws',
      items: [
        { k: '1', v: 'Courtyard walkway by the Wunderfizz room' },
        { k: '2', v: 'Mule Kick tunnel by Quick Revive' },
        { k: '3', v: 'Armoury / power-room hallway' },
      ],
    }],
    critical: ['Bullets only: no explosives, no bow splash. One try per claw per game.'],
  },
  {
    id: 'undercroft',
    film: { videoId: 'FxpIlV5dN1g', start: '03:13', end: '03:28', label: 'Free Death Machine' },
    title: 'Free Death Machine + hidden BRM',
    goal: 'In the Undercroft, stand on each of the four pads around the pyramid to start low gravity.',
    refs: [{
      type: 'facts',
      label: 'During low gravity',
      items: [
        { k: 'Death Machine', v: 'Wall-run the lone blue tile facing Pack-a-Punch' },
        { k: 'BRM', v: 'Wall-run all the blue wall tiles to reveal its wall-buy' },
      ],
    }],
  },
  {
    id: 'gondola',
    title: 'Second gondola',
    goal: 'Right at spawn, throw grenades into the departing gondola before it leaves. On your fifth Tram Fuse use, the second gondola comes with a reward: Monkey Bombs, or a Pack-a-Punched Man-o-War or Haymaker.',
  },
  {
    id: 'plunger',
    film: { artwork: dePlungerMeleeWeapon935Clock, videoId: 'FxpIlV5dN1g', start: '12:57' },
    title: 'Plunger (Clock Tower)',
    goal: 'Needs the Wrath of the Ancients bow and a Ragnarok. Finish a Panzer with the Plunger to ignite the weapon for one minute. While lit, it drops subsequent Panzers in one hit.',
    refs: [{
      type: 'facts',
      label: 'In order',
      items: [
        { k: 'Tower top', v: 'Charged-shoot the fire symbol, place the Ragnarok at the gears' },
        { k: 'Clock', v: 'Pull the ground-floor lever to start the clock. Pull it again at 9:35. A lightning strike, then an orb above the pyramid' },
        { k: 'Past', v: 'Undercroft low gravity: wall-run the glowing circle by the pyramid, then grab the Plunger' },
      ],
    }],
  },
  {
    id: 'mega-gum',
    film: { videoId: 'FxpIlV5dN1g', start: '12:40', end: '12:57' },
    title: 'Free Mega GobbleGum',
    goal: 'Take the plant from the cabinet right of the Teleporter Room door. During the main quest’s time travel, put it back on the same cabinet. Claim the grown plant when you return.',
  },
  {
    id: 'shield',
    film: { videoId: 'FxpIlV5dN1g', start: '01:08' },
    title: 'Shield parts',
    goal: 'Three parts, each in one of three spots: near the first dragon, around the Clock Tower / courtyard, and in the Undercroft (reached during low gravity). Small tanks on the floor refill one shield shot.',
  },
  {
    id: 'skeletons',
    film: { videoId: 'FxpIlV5dN1g', start: '04:23' },
    title: 'Skeleton zombies',
    goal: 'With the In Plain Sight GobbleGum active, shoot three invisible skulls with the bow: Double Tap ledge, Mule Kick ledge, Upper Courtyard above the church door. The stacked skulls on the church chair turn it off.',
  },
  {
    id: 'disco',
    film: { videoId: 'FxpIlV5dN1g', start: '02:59', end: '03:13' },
    title: 'Disco',
    goal: 'In the church, shoot the Moon globe, then the small rocket when it sits next to it.',
  },
  {
    id: 'song-lullaby',
    title: 'Song: “Samantha’s Lullaby”',
    goal: 'Use the music box on Samantha’s bedside table.',
  },
  {
    id: 'song-dies-irae',
    title: 'Song: “Dies Irae”',
    goal: 'Use three gramophones: Samantha’s shelf · the control-room chair · the pyramid room, facing the crypt stairs.',
  },
  {
    id: 'song',
    title: 'Song: “Dead Again”',
    goal: 'Hold Use on three teddy bears: the chair in Samantha’s room · a crate in the jail cell opposite Jugger-Nog · a truck’s passenger seat at the Rocket Pad.',
  },
];

export const deSources = [
  { label: 'mmmrkennedy DE guide', href: 'https://mmmrkennedy.com/games/BO3/der_eisendrache/der_eisendrache_guide' },
  { label: 'margwa.net', href: 'https://margwa.net/der-eisendrache' },
  { label: 'Zombies Codex', href: 'https://www.zombiescodex.com/black-ops-3/der-eisendrache/' },
  { label: 'CoD Zombies Guides', href: 'https://codzombiesguides.com/side-quests/black-ops-3/der-eisendrache/panzer-claw-helmet' },
];

export default [
  {
    id: 'de-video',
    title: 'Der Eisendrache Side-EE Video',
    videoUrl: 'https://www.youtube.com/embed/BfBoWcDIg7s',
  },
];
