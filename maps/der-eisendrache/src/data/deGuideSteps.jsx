/*
 * My Brother's Keeper, main guide steps: { id, title, goal } in egg order. The goal is the one line a player
 * needs mid-game: the action, the quantity, the weapon if it matters (Bryen 2026-12-03 Guide Writing Standard).
 * The facts each step shows beside it (dragons, wisp objects, the safe-code notepad, Ragnarok parts, circle
 * tints, the boss loop) are in stepDetails.js; the four bow quests are the Storm / Fire / Wolf / Void tabs
 * (bowGuides.ts). There is no Step details tab any more (Bryen 2026-11-17).
 * Step ids are deep-link anchors used by search and achievements: never rename them.
 */
const deGuideSteps = [
  {
    id: 'base-bow',
    title: 'Wrath of the Ancients',
    goal: 'Feed all three dragons, then take the base bow from the Family Crypt.',
  },
  {
    id: 'upgrade-bow',
    title: 'Upgrade your bow',
    goal: 'Ranked / online: one upgraded bow per player. Local / offline or unranked: all four bows.',
  },
  {
    id: 'gear',
    title: 'Gear up: Shield + Ragnaroks',
    goal: 'Build as you go — every player needs a Ragnarok DG-4 before the boss.',
  },
  {
    id: 'first-wisps',
    title: 'First wisp cycle',
    goal: 'Shoot the 6 teleporter prongs with the base bow, then 4 wisps with an upgraded bow. Everyone teleports the same round.',
  },
  {
    id: 'past-lab-1',
    title: 'Past lab: canister, fuses, safe code',
    goal: 'Grab the blue Soul Canister and the small fuses, and record the three safe symbols.',
  },
  {
    id: 'death-ray-safe',
    title: 'Death Ray + safe',
    goal: 'Fuses into the Death Ray, enter the safe code, loot the safe, power the pylons.',
  },
  {
    id: 'simon-vril',
    title: 'Simon Says + Vril Generator',
    goal: 'Match the flashed symbol 7 times at one terminal and 8 at the other. Then crash Dempsey’s pod and take the Vril Generator.',
  },
  {
    id: 'second-wisps',
    title: 'Second wisp cycle + Keeper Stone',
    goal: 'Hit 4 wisps again with an upgraded bow (the prongs stay primed), teleport, open the case and take the Keeper Stone.',
  },
  {
    id: 'keeper-ritual',
    title: 'Ghost Keeper ritual',
    goal: 'Vril Generator into the Family Crypt knight socket. Follow the Keeper to 4 circles; fill each with kills from the bow its tint shows.',
  },
  {
    id: 'mpd-prep',
    title: 'MPD + boss prep',
    goal: 'Soul Canister into the MPD’s empty corner, then every player plants a Ragnarok on a blue anti-gravity tile.',
  },
  {
    id: 'keeper-boss',
    title: 'Keeper boss',
    goal: 'Three Keeper damage phases with Panzer waves between. Stun with a Ragnarok, shoot the chest.',
  },
  {
    id: 'ending',
    title: 'Ending',
    goal: 'Take the Summoning Key from the MPD to the Clock Tower terminal.',
  },
];

export default deGuideSteps;
