// src/data/sideEE/zns.js
// Zetsubou No Shima side Easter eggs. Checked 2026-12-06 (Zombies dept): every line has two or more independent
// guides behind it. The Skull of Nan Sapwe, the KT-4, the Masamune and the giant spider are main-quest steps and
// live on the Zetsubou guide. Left out as single-source or disputed: the Golden Bucket, Spider Bait, the charged
// shield discount, Samantha's Lullaby bulbs, plant recipes beyond the perk fruit, and the exact bunker monkey spot.
//
// Sources
//   dead flowers: zombiescodex.com/black-ops-3/zetsubou-no-shima/ ; codzombieguides.com/zetsubou-no-shima
//   perk fruit:   segmentnext.com/call-of-duty-black-ops-3/maps/zetsubou-no-shima/plants ; zombiescodex ;
//                 trophieshunter.com (One Too Many achievement: full perks makes you vomit)
//   imprint:      segmentnext plants ; zombiescodex
//   thrasher:     codzombieguides ; zombiescodex
export const znsSteps = [
  {
    id: 'perk-fruit',
    title: 'Perk fruit (free perk)',
    goal: 'Plant a seed in a mud planter, water it once a round for three rounds with Blue, Green and Purple water (one colour each round), then eat the fruit: a random free perk.',
    refs: [{
      type: 'facts',
      label: 'Water',
      items: [
        { k: 'Blue', v: 'Lab A, the spider pond' },
        { k: 'Green', v: 'Outside Lab B' },
        { k: 'Purple', v: 'Inside the bunker' },
      ],
    }],
    critical: ['You need an empty perk slot: with full perks you just vomit.'],
  },
  {
    id: 'imprint',
    title: 'Imprint plant (self-revive)',
    goal: 'Shoot a watered plant with the KT-4 to fertilise it: it may grow an Imprint plant. If you go down, you respawn inside it with your guns and perks.',
    problems: ['Only one Imprint plant works at a time.'],
  },
  {
    id: 'thrasher',
    title: 'Friendly Thrasher',
    goal: 'Needs the Skull and the Masamune. In the bunker’s test-subjects room, Mesmerize the wall by the doorway with the Skull to reveal a spore, clear its vines with the Masamune, then let a zombie get infected: it becomes a Thrasher that fights for you.',
  },
  {
    id: 'song',
    title: 'Song: “Dead Flowers”',
    goal: 'Hold Use on three stuffed monkeys: Lab A, near the blue-water pool · Lab B, top floor, on a table · the bunker, on a table.',
  },
];

export const znsSources = [
  { label: 'Zombies Codex', href: 'https://www.zombiescodex.com/black-ops-3/zetsubou-no-shima/' },
  { label: 'CoD Zombie Guides', href: 'https://www.codzombieguides.com/zetsubou-no-shima' },
  { label: 'SegmentNext plants', href: 'https://segmentnext.com/call-of-duty-black-ops-3/maps/zetsubou-no-shima/plants' },
];

export default [];
