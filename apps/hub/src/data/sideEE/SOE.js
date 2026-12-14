import soeFreeMegaGobblegumCandyShopPlate from '../../assets/images/Secrets/soe-free-mega-gobblegum-candy-shop-plate.webp';
import soeNoireModeFilterFrame from '../../assets/images/Secrets/soe-noire-mode-filter-frame.webp';
import soeShadowmanRoundSkip from '../../assets/images/Secrets/soe-shadowman-round-skip.webp';
import soeSnakeskinBootsRubyRabbitClockLocation from '../../assets/images/Secrets/soe-snakeskin-boots-ruby-rabbit-clock-location.webp';
import soeColdHardCashStage from '../../assets/images/Secrets/soe-cold-hard-cash-stage.webp';
import soeFree500PointsOriginalTicket from '../../assets/images/Secrets/soe-free-500-points-original-ticket.webp';
import soeUpgradedTripMinesCanalsCartLocation from '../../assets/images/Secrets/soe-upgraded-trip-mines-canals-cart-location.webp';
import soeUpgradedLilArniesStage from '../../assets/images/Secrets/soe-upgraded-lil-arnies-stage.webp';
import soeMargwaMaskFinalHeart from '../../assets/images/Secrets/soe-margwa-mask-final-heart.webp';
import soeJumpscare from '../../assets/images/Secrets/soe-jumpscare.webp';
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
//              gamerant.com/cod-black-ops-3-shadows-of-evil-easter-egg-guide-steps/ (endless spawn during the flag step)
//   xenomatter (Bryen's 'meatball method', checked 2026-12-06): Parasite kills only, 10% each, round 12+ —
//              mmmrkennedy (Parasites, 10%, round 13) ; zombiescodex (~round 12+) ; game script github.com/shiversoftdev/t7-source
//              scripts/zm/zm_zod_idgun_quest.gsc (drop hook on Parasites only, round_number < 12 returns). Some guides say
//              Meatballs drop it too; the script gives them no drop hook, so the page says no farm.
//   skip:      mmmrkennedy ; margwa.net
//   song:      mmmrkennedy ; margwa.net
// 2026-12-07: Fumigator spawn, Waterfront bench, Civil Protector, Rocket Shield and the Mega GobbleGum lions added from
// docs/sources/shadows-of-evil.md (two sources each, or one timestamped gameplay video with nothing against it).
export const soeSteps = [
  {
    id: 'servant',
    film: { videoId: 'oALSmR1lPV8', start: '26:17', label: 'Xenomatter and the workbench' },
    title: 'Apothicon Servant',
    goal: 'Build it from three parts at a Servant bench. It only joins the Mystery Box after someone builds it.',
    refs: [{
      type: 'facts',
      label: 'Parts and benches',
      items: [
        { k: 'Margwa Heart', v: 'The first Margwa you kill' },
        { k: 'Margwa Tentacle', v: 'Purple Harvest Pods (open them with the Fumigator)' },
        { k: 'Xenomatter', v: 'Parasite kills from round 12–13: about 1 in 10 drops it' },
        { k: 'Benches', v: 'Waterfront behind the Gym · Canals by the Ruby Rabbit · Footlight below the train station' },
        { k: 'Waterfront bench (video)', v: 'Next to the HVK wall-buy' },
        { k: 'Fumigator', v: 'Always spawns in the starting area' },
      ],
    }],
    problems: ['One player holds the Servant at a time.'],
  },
  {
    id: 'meatballs',
    title: 'Meatballs during the flag step',
    goal: 'While the flag is out, Meatballs (Insanity Elementals) spawn nonstop and go for it.',
    critical: ['Meatballs that reach the flag break it.'],
    refs: [{
      type: 'facts',
      label: 'Servant part farm? No',
      items: [
        { k: 'Meatballs', v: 'No Xenomatter: the game’s script never rolls the drop for them' },
        { k: 'Instead', v: 'Kill Parasites from round 12–13: about 1 in 10 drops Xenomatter' },
      ],
    }],
  },
  {
    id: 'civil-protector-build',
    film: { videoId: 'oALSmR1lPV8', start: '15:44' },
    title: 'Civil Protector',
    goal: 'Find three fuses, one per district, and place them at the master switch underground. That powers the summon panels around the map.',
    refs: [{
      type: 'facts',
      label: 'Using him',
      items: [
        { k: 'Cost', v: '2000 points a summon; players can chip in together' },
        { k: 'Helps', v: 'Kills nearby Margwas and revives a solo player without Quick Revive' },
      ],
    }],
  },
  {
    id: 'rocket-shield-build',
    film: { videoId: 'oALSmR1lPV8', start: '14:13', end: '15:44' },
    title: 'Rocket Shield',
    goal: 'Three parts, one each in Footlight, Waterfront and Canals (a few spawn spots per part). Build it at a workbench.',
  },
  {
    id: 'mega-gum',
    film: { artwork: soeFreeMegaGobblegumCandyShopPlate, videoId: 'oALSmR1lPV8', start: '25:36' },
    title: 'Free Mega GobbleGum',
    goal: 'Throw a Widow’s Wine grenade into each of the four lion mouths in the Canals room next to that game’s perk room. Each lion drops a grey orb (one per player).',
    refs: [{ type: 'facts', label: 'Cash it in', items: [{ k: 'Shop', v: 'Put the orb on the plate in the spawn-area shop with the GobbleGum picture, wait, then take a random Mega' }] }],
  },
  {
    id: 'noir',
    film: { artwork: soeNoireModeFilterFrame, videoId: 'JQZLNhnxBQo', start: '01:43', end: '02:08', caption: 'Noir Mode begins at 1:49' },
    title: 'Black-and-white "Noir" filter',
    goal: 'Boxing Gym upper floor (Waterfront): crouch at the desk’s front-right corner, hold Use, look at your feet, then straight up at the photo left of centre above the ring window.',
    refs: [{ type: 'facts', label: 'Effect', items: [{ k: 'Lasts', v: 'The rest of the match; only a restart turns it off' }] }],
  },
  {
    id: 'skip',
    film: { artwork: soeShadowmanRoundSkip, videoId: 'JQZLNhnxBQo', start: '00:16', end: '00:40' },
    title: 'Round skip (match start)',
    goal: 'Shoot the Shadowman on the Junction fire escape as the match starts. Enough damage jumps the game to round 5, 10 or 15 with bonus points.',
  },
  {
    id: 'song',
    film: { artwork: soeSnakeskinBootsRubyRabbitClockLocation, videoId: 'JQZLNhnxBQo', start: '03:08', end: '03:33' },
    title: 'Song: “Snakeskin Boots”',
    goal: 'Use the three radios: Boxing Gym upstairs desk, Ruby Rabbit ground floor, the bench by the Footlight station GobbleGum machine.',
  },
  // Added 2026-12-07 from the side-EE video walkthrough Bryen supplied (single source; re-check before calling it final).
  {
    id: 'song-2',
    film: { artwork: soeColdHardCashStage, videoId: 'JQZLNhnxBQo', start: '03:33', end: '04:06' },
    title: 'Second song (Black Lace stage)',
    goal: 'Collect three parts, then walk up to the Black Lace stage and the song starts.',
    refs: [{
      type: 'facts',
      label: 'Parts',
      items: [
        { k: 'Mic stand', v: 'Back of Nero’s room (Junction)' },
        { k: 'Mic cable', v: 'Canals, near the Beast symbol on the wall' },
        { k: 'Microphone', v: 'Rift, under the bench above Widow’s Wine' },
      ],
    }],
  },
  {
    id: 'free-500',
    film: { artwork: soeFree500PointsOriginalTicket, videoId: 'JQZLNhnxBQo', start: '00:40', end: '00:55' },
    title: 'Free 500 points',
    goal: 'Laundromat window outside spawn: cook a grenade so it explodes on the ticket on the jacket. It drops onto the crate in front of the window; pick it up.',
    refs: [{ type: 'facts', label: 'Tip', items: [{ k: 'Also works', v: 'Widow’s Wine grenades' }] }],
  },
  {
    id: 'donut-mines',
    film: { artwork: soeUpgradedTripMinesCanalsCartLocation, videoId: 'JQZLNhnxBQo', start: '00:55', end: '01:27' },
    title: 'Donut Trip Mines',
    goal: 'Buy Trip Mines (Waterfront wall-buy). Stick one on each donut cart and let it kill a zombie: you hear Samantha laugh each time.',
    refs: [{
      type: 'facts',
      label: 'Donut carts',
      items: [
        { k: '1', v: 'Junction, middle of the map' },
        { k: '2', v: 'Footlight, upper area' },
        { k: '3', v: 'Canals' },
      ],
    }],
  },
  {
    id: 'arnies',
    film: { artwork: soeUpgradedLilArniesStage, videoId: 'JQZLNhnxBQo', start: '02:08', end: '02:40' },
    title: 'Upgraded Li’l Arnies',
    goal: 'Get Li’l Arnies from the Box and earn 100 kills with them, then throw one at each prop until it vanishes, and finish on the Black Lace stage.',
    refs: [{
      type: 'facts',
      label: 'Throw order',
      items: [
        { k: 'Hat stand', v: 'Nero’s room' },
        { k: 'Cane', v: 'Ruby Rabbit' },
        { k: 'Bow', v: 'Boxing Gym shelf' },
        { k: 'Stage', v: 'Black Lace: the dance show plays; after the song they turn purple (upgraded)' },
      ],
    }],
  },
  {
    id: 'shield',
    film: { videoId: 'JQZLNhnxBQo', start: '02:40', end: '03:08' },
    title: 'Upgraded Rocket Shield',
    goal: 'Kill 10+ zombies with one shield blast (bowling-pin sound), 13 blasts in a row. Normal guns between blasts are fine.',
  },
  {
    id: 'margwa-mask',
    film: { artwork: soeMargwaMaskFinalHeart, videoId: 'JQZLNhnxBQo', start: '04:06' },
    title: 'Margwa Mask',
    goal: 'After you have the upgraded sword, shoot six Margwa hearts from the tram on two rides: Waterfront → Footlight, then on to Canals. Miss one and it resets.',
    critical: ['Explosives help: Ray Gun, XM-53 or the Apothicon Servant.'],
    refs: [
      {
        type: 'facts',
        label: 'Hearts',
        items: [
          { k: '1–2', v: 'Left, right after leaving Waterfront; then on a sign soon after' },
          { k: '3–4', v: 'Entering Footlight: theatre sign, then a sign outside Footlight' },
          { k: '5–6', v: 'Ride to Canals: billboard mid-map (through the broken glass), then the Ruby Rabbit sign' },
        ],
      },
      {
        type: 'facts',
        label: 'Mask spark (one of five)',
        items: [
          { k: 'Black Lace', v: 'On the stage' },
          { k: 'Ruby Rabbit', v: 'Very top balcony' },
          { k: 'Boxing Gym', v: 'Locker room, near the bench' },
          { k: 'Rift', v: 'Corner of the train carriage' },
          { k: 'Nero’s room', v: 'On the table' },
        ],
      },
    ],
  },
  {
    id: 'civil-protector',
    film: { videoId: '_gBMpQRRT3c', start: '08:43' },
    title: 'Golden Civil Protector',
    goal: 'Finish the main quest, then call the Civil Protector: he is golden with a Pack-a-Punched gun.',
  },
  {
    id: 'jumpscare',
    film: { artwork: soeJumpscare, videoId: 'JQZLNhnxBQo', start: '01:27', end: '01:43' },
    title: 'Jumpscare',
    goal: 'After the main ritual opens Pack-a-Punch, take a sniper from the Box to the Waterfront by the Boxing Gym and scope the red light on the building across the water.',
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
