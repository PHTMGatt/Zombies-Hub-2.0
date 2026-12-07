import znsFriendlyThrasherSpore from '../../assets/images/Secrets/zns-friendly-thrasher-spore.webp';
import znsGoldenBucket from '../../assets/images/Secrets/zns-golden-bucket.webp';
import znsSpiderBaitRedSmokeSpider from '../../assets/images/Secrets/zns-spider-bait-red-smoke-spider.webp';
import znsDeadFlowersLabAMonkey from '../../assets/images/Secrets/zns-dead-flowers-lab-a-monkey.webp';
import chargedShield from '../../../../../maps/zetsubou-no-shima/src/assets/field/cog-3-shield.webp';
import trials from '../../../../../maps/zetsubou-no-shima/src/assets/field/trial-of-the-ancients.webp';
import water from '../../../../../maps/zetsubou-no-shima/src/assets/field/blue-water.webp';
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
// 2026-12-07: Golden Bucket, Spider Bait, the electrified-shield discount, the free Widow's Wine and the Trials reward
// tiers now have two or more sources (or one timestamped video with nothing against it): docs/sources/zetsubou-no-shima.md.
export const znsSteps = [
  {
    id: 'perk-fruit',
    film: { artwork: water, videoId: 'wd0JtJqhIUU', start: '06:47', end: '06:58' },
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
    film: { videoId: 'wd0JtJqhIUU', start: '06:58' },
    title: 'Imprint plant (self-revive)',
    goal: 'Shoot a watered plant with the KT-4 to fertilise it: it may grow an Imprint plant. If you go down, you respawn inside it with your guns and perks.',
    problems: ['Only one Imprint plant works at a time.'],
  },
  {
    id: 'thrasher',
    film: { artwork: znsFriendlyThrasherSpore, videoId: 'wd0JtJqhIUU', start: '10:50', end: '11:11' },
    title: 'Friendly Thrasher',
    goal: 'Needs the Skull and the Masamune. In the bunker’s test-subjects room, Mesmerize the wall by the doorway with the Skull to reveal a spore, clear its vines with the Masamune, then let a zombie get infected: it becomes a Thrasher that fights for you.',
  },
  {
    id: 'golden-bucket',
    film: { artwork: znsGoldenBucket, videoId: 'wd0JtJqhIUU', start: '01:37' },
    title: 'Golden Bucket',
    goal: 'First grow one of each plant: all-blue, all-green, all-purple and a mixed fruit plant. Then Mesmerize the vines on the planter under Lab B, place your bucket, plant seeds in the three new mounds and let the plants eat zombies.',
    refs: [{ type: 'facts', items: [
      { k: 'Reward', v: 'Harvest the bucket plant: every player can take a Golden Bucket that never empties and cycles water' },
      { k: 'Watch out', v: 'Thrashers kill the plants' },
    ] }],
  },
  {
    id: 'spider-bait',
    film: { artwork: znsSpiderBaitRedSmokeSpider, videoId: 'wd0JtJqhIUU', start: '09:50', end: '10:50' },
    title: 'Spider Bait',
    goal: 'Needs every player’s Trials, the Skull, the Giant Spider dead and the Lab A cage already used for the KT-4 venom; second Spider round or later.',
    refs: [{ type: 'facts', label: 'Steps', items: [
      { k: '1', v: 'Mesmerize the Spiders to find the one with red mist. Keep it alive and let it drink purple, green and blue water' },
      { k: '2', v: 'Cage it at Lab A, raise it, shock the panel with an electrified shield, lower it again' },
      { k: '3', v: 'Survive the next Spider round (all red, aggressive), then raise the cage: Spider Bait for everyone' },
    ] }],
  },
  {
    id: 'shield-discount',
    film: { artwork: chargedShield, videoId: 'WSHuCarwbWQ', start: '00:30', end: '02:04' },
    title: 'Electrified shield discount',
    goal: 'Once the Trials lightning has electrified your shield, it halves perk and GobbleGum prices, the Sewer Pipe and the zipline.',
    refs: [{ type: 'facts', items: [
      { k: 'GobbleGum', v: 'Only the first buy is halved; later spins take 250 off' },
      { k: 'No effect', v: 'Traps and Pack-a-Punch' },
      { k: 'Lab A cage', v: 'Shock it and lower it: a power-up, once per game' },
    ] }],
  },
  {
    id: 'trials-rewards',
    film: { artwork: trials, videoId: 'wd0JtJqhIUU', start: '11:11', label: 'Trial rewards' },
    title: 'Trials rewards and free Widow’s Wine',
    goal: 'Top trial: a free perk. Middle: a weapon (Dingo, SVG-100 or 205 Brecci; you can re-roll). Bottom: a Max Ammo.',
    refs: [{ type: 'facts', items: [{ k: 'Widow’s Wine', v: 'Killing the Giant Spider opens a free Widow’s Wine pool (needs an empty perk slot)' }] }],
  },
  {
    id: 'song',
    artwork: znsDeadFlowersLabAMonkey,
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
