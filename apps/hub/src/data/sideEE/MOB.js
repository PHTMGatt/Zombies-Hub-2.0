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
export const mobSteps = [
  {
    id: 'rusty-cage',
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
    title: 'Song: “Where Are We Going”',
    goal: 'Open the number pad at the bottom of the Citadel spiral stairs with the Warden’s Key, then in Afterlife shock 9-3-5 into it.',
  },
  {
    id: 'acid-gat',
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
    }],
  },
  {
    id: 'golden-spork',
    title: 'Golden Spork',
    goal: 'Needs the Spoon (Mob guide) and the Acid Gat. Drop the Spoon in the Infirmary blood tub, get Acid Gat kills in the Showers until a sound cue plays, then check the tub again. It replaces your knife.',
  },
  {
    id: 'jump-scare',
    title: 'Sniper jump scare',
    goal: 'On the Roof, aim a scoped sniper at the fireworks off the back left: a face and a scream pop up.',
  },
  {
    id: 'instant-ending',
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
