import motdSecondSpoonLocation from '../../assets/images/Secrets/motd-second-spoon-location.webp';
import motdBlueNumbersOnSpiralStaircase from '../../assets/images/Secrets/motd-blue-numbers-on-spiral-staircase.webp';
import motdHellSRetriever from '../../assets/images/Secrets/motd-hell-s-retriever.webp';
// src/data/sideEE/mob.js
// Mob of the Dead (BO2) side Easter eggs. Checked 2026-12-06 (Zombies dept): every line has two or more
// independent guides behind it. The free Blundergat, the Spoon and Hell's Retriever are main-quest prerequisites
// and live on the Mob guide, so they are not repeated here. Left out as disputed: the Golden Spork kill count and
// the round its one-hit kills stop, and the name of the instant-ending song.
//
// Sources
//   rusty cage: mmmrkennedy.com/games/BO2/mob_of_the_dead/mob_of_the_dead_guide ; zombiescodex.com/black-ops-2/mob-of-the-dead/
//   where are we going: codzombieguides.com/mob-of-the-dead ; zombiescodex
//   acid gat:   mmmrkennedy ; zombiescodex
//   spork:      mmmrkennedy ; codzombieguides
//   jump scare: mmmrkennedy ; codzombieguides
//   ending:     zombiescodex ; codzombieguides
// 2026-12-07: Acid Gat spawn spots, the team Spork note, Hell's Redeemer, the shield, the tower trap and the map
// basics come from docs/sources/mob-of-the-dead.md (two sources each, or one timestamped video with nothing against it).
export const mobSteps = [
  {
    id: 'rusty-cage',
    film: { videoId: '6cmhXCNU0Lo', start: '20:30', end: '20:48' },
    title: 'Song: “Rusty Cage”',
    goal: 'Hold Use on three whisky bottles. Plays once per game.',
    refs: [{
      type: 'facts',
      label: 'Bottles',
      items: [
        { k: 'Library', v: 'Bookshelf right of the Olympia wall-buy' },
        { k: 'Docks', v: 'By a big wooden crate at the fence' },
        { k: 'Infirmary', v: 'Small table in the blood-bathtub room' },
      ],
    }],
  },
  {
    id: 'where-are-we-going',
    film: { artwork: motdBlueNumbersOnSpiralStaircase, videoId: '6cmhXCNU0Lo', start: '20:48', end: '21:10' },
    title: 'Song: “Where Are We Going”',
    goal: 'Open the number pad at the bottom of the Citadel spiral stairs with the Warden’s Key, then in Afterlife shock 9-3-5 into it.',
  },
  {
    id: 'acid-gat',
    film: { videoId: '6cmhXCNU0Lo', start: '17:39', end: '18:50' },
    title: 'Acid Gat Kit',
    goal: 'Find three parts, build them at a workbench and put your Blundergat in: the Acid Gat comes out.',
    refs: [{
      type: 'facts',
      label: 'Parts',
      items: [
        { k: 'Motor', v: 'Warden’s Office area' },
        { k: 'Case', v: 'Cell Block' },
        { k: 'Acid bottle', v: 'Infirmary' },
        { k: 'Pack-a-Punch', v: 'Vitriolic Withering' },
      ],
    }, {
      type: 'facts',
      label: 'Spawn spots (one of three each)',
      items: [
        { k: 'Case', v: 'Table outside spawn · under the stairs on the Warden’s side · by the Showers-entrance Afterlife box' },
        { k: 'Motor', v: 'Beside the plane-part cell · left of the Mystery Box spot · left of the fireplace by Speed Cola' },
        { k: 'Acid bottle', v: 'Roof-access hallway table · table by the bathtub · on the floor' },
      ],
    }],
  },
  {
    id: 'golden-spork',
    film: { artwork: motdSecondSpoonLocation, videoId: '6cmhXCNU0Lo', start: '19:37', end: '20:30' },
    title: 'Golden Spork',
    goal: 'Needs the Spoon (Mob guide) and the Acid Gat. Drop the Spoon in the Infirmary blood tub, get Acid Gat kills in the Showers until a sound cue plays, then check the tub again. It replaces your knife.',
    refs: [{ type: 'facts', label: 'Co-op', items: [{ k: 'Kills', v: 'Everyone’s Acid Gat kills count; each player still needs their own spoon in the tub' }] }],
  },
  {
    id: 'hells-redeemer',
    film: { artwork: motdHellSRetriever, videoId: '6cmhXCNU0Lo', start: '13:16' },
    title: 'Hell’s Redeemer',
    goal: 'Upgrade Hell’s Retriever. The Retriever stops one-shotting around round 20; a charged Redeemer kills any zombie.',
    refs: [{
      type: 'facts',
      label: 'Steps',
      items: [
        { k: '1', v: 'Retriever kills on the island until an Afterlife sound plays' },
        { k: '2', v: 'Round 10+: a whole bridge round of Retriever-only kills (shooting resets it; knifing the air is fine)' },
        { k: '3', v: 'Throw the Retriever into the lava pit under the Cerberus head by the B23R; it doesn’t come back' },
        { k: '4', v: 'Next round, take the blue Redeemer from the Retriever room in Afterlife' },
      ],
    }],
  },
  {
    id: 'shield',
    film: { videoId: '6cmhXCNU0Lo', start: '15:00' },
    title: 'Zombie Shield',
    goal: 'Three parts, each in one of three spots. Build at any workbench.',
    refs: [{
      type: 'facts',
      label: 'Parts',
      items: [
        { k: 'Door', v: 'Down the spiral stairs against a wall · the doorway toward the rigging lift · outside the generator room' },
        { k: 'Clamp', v: 'Inside the generator room: one of two shelves, or by a generator' },
        { k: 'Trolley', v: 'One of three spots on the Docks' },
        { k: 'Workbenches', v: 'Docks by the Cerberus head · back of the Cafeteria · upper Cell Block by Electric Cherry' },
      ],
    }],
  },
  {
    id: 'tower-trap',
    film: { videoId: '6cmhXCNU0Lo', start: '07:29' },
    title: 'Rocket tower trap',
    goal: 'Start the Docks tower trap, then zap it in Afterlife during the first half of its run: the sniper switches to rockets.',
  },
  {
    id: 'map-basics',
    film: { videoId: '6cmhXCNU0Lo', start: '03:42', end: '04:34', label: 'Power-up cells' },
    title: 'Map basics',
    goal: 'Small things the main guide doesn’t cover.',
    refs: [{
      type: 'facts',
      items: [
        { k: 'Power-up cells', v: 'Three locked cells: shock the voltmeter or yank the power-up with the Retriever. Solo-menu games: all Double Points' },
        { k: 'Gondola', v: 'Shock its voltmeter in Afterlife once, then 750 points a ride (upper Cell Block ↔ Docks)' },
        { k: 'Brutus', v: 'Can lock perks, the Box and workbenches: 2,000 points to unlock' },
      ],
    }],
  },
  {
    id: 'jump-scare',
    film: { videoId: '6cmhXCNU0Lo', start: '21:50' },
    title: 'Sniper jump scare',
    goal: 'On the Roof, aim a scoped sniper at the fireworks off the back left: a face and a scream pop up.',
  },
  {
    id: 'instant-ending',
    film: { videoId: '6cmhXCNU0Lo', start: '21:10', end: '21:50' },
    title: 'Secret instant ending',
    goal: 'At the start of the match, stay in the first Afterlife and let its meter run out: the game ends at once with a special game-over song.',
    critical: ['This ends your run.'],
  },
];

export const mobSources = [
  { label: 'mmmrkennedy Mob guide', href: 'https://mmmrkennedy.com/games/BO2/mob_of_the_dead/mob_of_the_dead_guide' },
  { label: 'Zombies Codex', href: 'https://www.zombiescodex.com/black-ops-2/mob-of-the-dead/' },
  { label: 'CoD Zombie Guides', href: 'https://www.codzombieguides.com/mob-of-the-dead' },
];

export default [];
