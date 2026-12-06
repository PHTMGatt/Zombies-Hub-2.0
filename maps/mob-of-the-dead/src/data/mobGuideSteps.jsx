/*
 * Pop Goes the Weasel, main guide: a flat list (Bryen, 2026-11-16), one bold step + one short line each.
 * No Step details links (Bryen, 2026-11-17): the how-to lives on the Plane, Retriever and Ending tabs
 * (stepDetails.js, by step id). Facts checked against the Black Ops II game scripts (plutoniummod/t6-scripts,
 * ZM/Maps/Mob of the Dead) on 2026-12-03; the script files are named next to each corrected fact.
 */

// Before you start (shown above the steps).
export const mobBeforeYouStart = [
  { k: 'Players', v: 'Solo works up to the final flight. The ending needs 2+ players, one of them Weasel.' }, // zm_prison_sq_final.gsc stage_two
  { k: 'Difficulty', v: 'Original. Easy turns the egg off.' }, // zm_prison_sq_final.gsc stage_one: gamedifficulty 0
  { k: 'Version', v: 'Black Ops II counts and timers.' },
];

const mobGuideSteps = [
  {
    id: 'key',
    title: 'Warden’s Key',
    // zm_alcatraz_sq.gsc setup_master_key / key_pulley: one of two spots, lowered by shocking its pulley power panel.
    goal: 'In Afterlife, shock the panel beside the hanging key (Cafeteria / Showers entrance or outside the Warden’s Office).',
  },
  {
    id: 'plane',
    title: 'Build the Plane',
    goal: 'Collect the five Icarus parts and place each one on the rooftop plane.',
  },
  {
    id: 'trip-1',
    title: 'First bridge trip',
    // zm_alcatraz_sq.gsc manage_electric_chairs: n_chairs_wait = 60 after "plane_crashed".
    goal: 'Board the plane. On the bridge, the electric chairs switch on 60 seconds after the crash: sit in one to return.',
  },
  {
    id: 'retriever',
    title: 'Refuel + Hell’s Retriever',
    goal: 'Bring five fuel cans to the plane and feed each Cerberus head six souls, then take Hell’s Retriever.',
  },
  {
    id: 'trip-2',
    title: 'Second bridge trip',
    goal: 'Fly to the bridge and back, then advance a round so the fuel cans respawn.',
  },
  {
    id: 'skulls',
    title: 'Five blue skulls',
    // zm_prison_sq_bg.gsc: the codes wait for "warden_blundergat_obtained" (picked up, not just spawned).
    goal: 'Throw Hell’s Retriever through all five blue skulls, then take the free Blundergat from the Warden’s Office.',
  },
  {
    id: 'spoon',
    title: 'The spoon',
    goal: 'Hit the cell poster with Hell’s Retriever, shock the spoon in Afterlife, then throw Hell’s Retriever at the Cafeteria spoon.',
  },
  {
    id: 'trip-3',
    title: 'Third bridge trip',
    // zm_prison_sq_final.gsc stage_one: waits for quest_completed_thrice + spoon_obtained + warden_blundergat_obtained.
    goal: 'Fly to the bridge and back. With the spoon and the Blundergat taken, the Citadel number panel starts cycling.',
  },
  {
    id: 'codes',
    title: 'Afterlife codes',
    // zm_prison_sq_final.gsc nixie_final_codes: 386, 481, 101, 872, any order.
    goal: 'In Afterlife, shock the number tubes to enter 101, 386, 872 and 481, in any order.',
  },
  {
    id: 'audio',
    title: 'Audio trail',
    goal: 'Collect the five headphones in order, listening to each recording before the next appears.',
  },
  {
    id: 'flight',
    title: 'Final Afterlife flight',
    // zm_prison_sq_final.gsc stage_two + plane trigger: 2+ players, Arlington present, nobody downed.
    goal: 'In Afterlife, use the rooftop plane. No fuel needed; it needs 2+ players with Weasel and nobody downed.',
  },
  {
    id: 'showdown',
    title: 'Break or continue the cycle',
    goal: 'Weasel against the other mobsters. Either result completes Pop Goes the Weasel.',
  },
];

export default mobGuideSteps;
