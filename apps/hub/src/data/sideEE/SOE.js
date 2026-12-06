// src/data/sideEE/SOE.js
// Shadows of Evil side Easter eggs and hidden mechanics. Checked 2026-12-06 (Zombies dept) against at least two
// independent guides each; anything only one source gave (exact bonus points, Margwa Mask numbers, the Mega
// GobbleGum lion statues) is left out until it can be confirmed. Notes:
// side-session-notes/.../zombies-soe-claims-1206.md (shared notes folder).
//
// Sources
//   noir:      mmmrkennedy.com/games/BO3/shadows_of_evil/shadows_of_evil_guide ; margwa.net/shadows-of-evil ;
//              zombiescodex.com/black-ops-3/shadows-of-evil/
//   servant:   mmmrkennedy (as above) ; zombiescodex (as above) ;
//              cod.tracker.gg/black-ops-3/articles/black-ops-3-zombies-apothicon-servant-upgrade-cut
//   meatballs: codzombiesguides.com/bestiary/insanity-elementals/ ; codzombiesguides.com/main-quests/black-ops-3/shadows-of-evil/ ;
//              mmmrkennedy (Xenomatter from Parasites or Meatballs after round 12)
//   skip:      mmmrkennedy ; margwa.net
//   song:      mmmrkennedy ; margwa.net
export const soeSteps = [
  {
    id: 'servant',
    title: 'Apothicon Servant',
    goal: 'Build it from three parts at a Servant bench. It only joins the Mystery Box after someone builds it.',
    refs: [{
      type: 'facts',
      label: 'Parts and benches',
      items: [
        { k: 'Margwa Heart', v: 'The first Margwa you kill' },
        { k: 'Margwa Tentacle', v: 'Purple Harvest Pods (open them with the Fumigator)' },
        { k: 'Xenomatter', v: 'Parasites or Meatballs, after round 12 (rare drop)' },
        { k: 'Benches', v: 'Waterfront behind the Gym · Canals by the Ruby Rabbit · Footlight below the train station' },
      ],
    }],
    problems: ['One player holds the Servant at a time.'],
  },
  {
    id: 'meatballs',
    title: 'Meatball farm (flag step)',
    goal: 'While the flag is out, Meatballs (Insanity Elementals) spawn nonstop until it reaches the ritual table: free kills and points, and Xenomatter after round 12.',
    critical: ['Meatballs that reach the flag destroy it. Grab it again underground.'],
  },
  {
    id: 'noir',
    title: 'Black-and-white "Noir" filter',
    goal: 'Boxing Gym upper floor (Waterfront): crouch at the desk’s front-right corner, hold Use, look at your feet, then straight up at the photo left of centre above the ring window.',
    refs: [{ type: 'facts', label: 'Effect', items: [{ k: 'Lasts', v: 'The rest of the match; only a restart turns it off' }] }],
  },
  {
    id: 'skip',
    title: 'Round skip (match start)',
    goal: 'Shoot the Shadowman on the Junction fire escape as the match starts. Enough damage jumps the game to round 5, 10 or 15 with bonus points.',
  },
  {
    id: 'song',
    title: 'Song: “Snakeskin Boots”',
    goal: 'Use the three radios: Boxing Gym upstairs desk, Ruby Rabbit ground floor, the bench by the Footlight station GobbleGum machine.',
  },
];

export const soeSources = [
  { label: 'mmmrkennedy SoE guide', href: 'https://mmmrkennedy.com/games/BO3/shadows_of_evil/shadows_of_evil_guide' },
  { label: 'margwa.net', href: 'https://margwa.net/shadows-of-evil' },
  { label: 'Zombies Codex', href: 'https://www.zombiescodex.com/black-ops-3/shadows-of-evil/' },
  { label: 'CoD Zombies Guides', href: 'https://www.codzombiesguides.com/bestiary/insanity-elementals/' },
];

export default [
  {
    id: 'soe-video',
    title: 'Shadows of Evil Side-EE Video',
    videoUrl: 'https://www.youtube-nocookie.com/embed/JQZLNhnxBQo'
  }
];
