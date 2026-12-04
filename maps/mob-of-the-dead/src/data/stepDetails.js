/*
 * Pop Goes the Weasel: the how-to for each main-guide step, by step id. There is no Step details page any more
 * (Bryen, 2026-11-17): the Plane, Retriever and Ending tabs show these blocks. The content tests read this file
 * (scripts/guide-content.mjs), so every line here stays guarded.
 * Written to Bryen's Guide Writing Standard (2026-12-03): the action, the quantity, the weapon if it matters.
 * Counts and timers were checked against the Black Ops II scripts (github.com/plutoniummod/t6-scripts,
 * ZM/Maps/Mob of the Dead/maps/mp): the file is named next to each one.
 */
const stepDetails = [
  {
    id: 'key',
    refs: [
      // zm_alcatraz_sq.gsc setup_master_key: randomintrange( 0, 2 ) picks one of the two spots each game.
      { type: 'list', label: 'Where it hangs', items: ['Above the Cafeteria / Showers entrance', 'Outside the Warden’s Office, near the Citadel entrance'] },
    ],
    // zm_alcatraz_sq.gsc key_pulley: an Afterlife-only power panel ("master_key_pulley") lowers the key.
    how: ['One spot per game. In Afterlife, shock the power panel beside the key and it drops to the floor.'],
  },
  {
    id: 'plane',
    refs: [
      {
        type: 'facts',
        items: [
          // zm_alcatraz_sq.gsc: key door 1, "laundry_power_switch_afterlife", n_dryer_cycle_duration = 30.
          { k: 'Uniforms — Showers', v: 'Unlock with the key. In Afterlife, shock the power switch, then start the dryer and survive 30 seconds.' },
          // zm_alcatraz_sq.gsc key door 3; zm_alcatraz_sq_nixie.gsc: clue numbers seen in Afterlife, n_countdown = 60.
          { k: 'Rigging — Citadel Tunnels', v: 'Unlock with the key. In Afterlife, read the three glowing numbers and shock the tubes to match, then grab the part within 60 seconds.' },
          // zm_alcatraz_sq.gsc key door 4 (docks gate) + Afterlife gate panel.
          { k: 'Tanks — Docks', v: 'Unlock the outer gate with the key. In Afterlife, shock the voltmeter to open the inner gate.' },
          // zm_alcatraz_sq.gsc: key door 2 only shows after "generator_challenge_completed" (three panels).
          { k: 'Engine — Warden’s Office', v: 'In Afterlife, shock the three generators in the Docks generator room to switch off the electric gate, then unlock the door with the key.' },
          // zm_alcatraz_sq.gsc key door 5 (infirmary case).
          { k: 'Control Valve — Infirmary', v: 'Unlock the glowing green case (near the Cerberus head / roof access) with the key.' },
          { k: 'Roof door', v: 'In Afterlife, take the Infirmary doorway up and shock the voltmeter by the roof door.' },
        ],
      },
    ],
    problems: ['In co-op, each player can carry only one plane part at a time — place parts as you collect them.'],
  },
  {
    id: 'trip-1',
    refs: [{ type: 'sequence', label: 'Every trip (the codes need three)', items: ['Board the plane', 'Bridge (Pack-a-Punch)', 'Electric chairs back'] }],
    how: [
      'The chairs switch on 60 seconds after the crash.', // zm_alcatraz_sq.gsc manage_electric_chairs: n_chairs_wait = 60
      'Brutus can spawn on the bridge.',
      'After returning to the prison, the five fuel cans replace the plane parts on the following round.',
    ],
  },
  {
    id: 'trip-2',
    how: ['From the second trip on, the plane needs all five fuel cans.'], // zm_alcatraz_sq.gsc: level.n_plane_fuel_count == 5
  },
  // zm_alcatraz_sq.gsc bestow_quest_rewards: "quest_completed_thrice" after the third trip (label above).
  { id: 'trip-3' },
  {
    id: 'retriever',
    refs: [
      // zm_alcatraz_weap_quest.gsc: six souls per Cerberus head.
      { type: 'list', label: 'Kill six zombies next to each head', layout: 'row', items: ['Broadway Cell Block', 'Infirmary', 'Docks'] },
      { type: 'facts', label: 'Then pick it up', items: [{ k: 'Hell’s Retriever', v: 'Citadel Tunnels alcove, between the Showers and the spiral staircase' }] },
    ],
  },
  {
    id: 'skulls',
    how: ['Throw Hell’s Retriever through each skull.', 'Skulls show in Afterlife, but collect them while alive.'],
    refs: [
      {
        type: 'facts',
        items: [
          { k: 'Cell Block / Library', v: 'Toilet of the open cell' },
          { k: 'Docks', v: 'Third wooden pier pillar' },
          { k: 'Juggernog', v: 'Lamp post outside the perk' },
          { k: 'Rooftop', v: 'Far edge behind the plane' },
          { k: 'Outside the Warden’s Office', v: 'Power-line pole, seen from the office window' },
        ],
      },
      // zm_prison_sq_bg.gsc give_sq_bg_reward: "warden_blundergat_obtained" is set when a player takes it.
      { type: 'facts', label: 'Then take it', items: [{ k: 'Free Blundergat', v: 'Table by Speed Cola, in the Warden’s Office' }] },
    ],
    problems: [
      'A Mystery Box Blundergat does not count: the codes need this one.',
      'Do not board the Warden’s Office window by Speed Cola.',
    ],
  },
  {
    id: 'spoon',
    refs: [
      {
        type: 'sequence',
        items: [
          // zm_prison_spoon.gsc: frag_grenade_zm, bouncing_tomahawk_zm or upgraded_tomahawk_zm.
          'Hit the poster in the cell near the Warden’s Office with Hell’s Retriever, Hell’s Redeemer or a frag grenade.',
          'In Afterlife, go through the doorway it opens and shock the spoon on the floor until it vanishes and you hear a laugh.',
          // ee/mob-of-the-dead.md (CoD Wiki): the spoon sits on the table inside the Cafeteria barrier, back left.
          'From the Cafeteria window, throw Hell’s Retriever at the spoon on the table (back left).',
        ],
        // zm_prison_spoon.gsc wait_for_initial_conditions: someone has been on the bridge + "soul_catchers_charged".
        note: 'The poster only reacts after the first bridge trip, once all three heads are fed.',
      },
    ],
    problems: ['The Golden Spork upgrade is a separate optional side quest; the cafeteria pickup itself is the regular spoon.'],
  },
  {
    id: 'codes',
    // zm_prison_sq_final.gsc stage_one: quest_completed_thrice + spoon_obtained + warden_blundergat_obtained.
    critical: ['The panel starts cycling once three bridge trips are done and the spoon and the Blundergat are taken.'],
    refs: [{ type: 'list', label: 'Prisoner numbers', items: ['101', '386', '872', '481'] }],
    how: [
      // zm_alcatraz_sq_nixie.gsc nixie_tube_thread: every Afterlife shock counts a tube up by one.
      'In Afterlife, shock the three number tubes: each shock counts a digit up by one. Enter all four numbers, in any order.',
      'After all four have been accepted, the screen turns black and white and Stanley Ferguson’s narration begins.',
    ],
    problems: [
      'You may split the four numbers across more than one Afterlife session if needed.',
      'Co-op: a teammate half-reviving your body pauses the Afterlife meter.',
    ],
  },
  {
    id: 'audio',
    // zm_prison_sq_final.gsc stage_two: log 0 plays by itself, logs 2-6 each wait for a headphone pickup.
    how: ['The first recording plays by itself. Each headphone appears when the last recording ends.'],
    refs: [
      {
        type: 'facts',
        ordered: true,
        items: [
          { k: 'Citadel Tunnels', v: 'Stairs up from the spiral staircase' },
          { k: 'Double Tap', v: 'The room around the perk' },
          { k: 'Cell Blocks', v: 'Walkway, Warden’s Office ↔ Cafeteria' },
          { k: 'Infirmary', v: 'By the upper Cell Blocks entrance' },
          { k: 'Roof access', v: 'Stairs / doorway onto the roof' },
        ],
      },
    ],
  },
  {
    id: 'flight',
    // ee/mob-of-the-dead.md (CoD Wiki): the plane crashes on the bridge and everyone revives from the chairs.
    refs: [{ type: 'sequence', items: ['Enter Afterlife', 'Interact with the plane', 'Revive on the electric chairs'] }],
    how: [
      // zm_prison_sq_final.gsc: trigger only with 2+ players and Arlington present; nobody in last stand.
      'Needs 2+ players, one of them Weasel, and nobody downed.',
      'No fuel and no boarding prompt. The plane crashes on the bridge.',
    ],
  },
  {
    id: 'showdown',
    how: [
      // zm_prison_sq_final.gsc: p_weasel.maxhealth = team size * 2000, others 2000, regen delay 1000000.
      'Weasel gets 2,000 health per opponent; everyone else gets 2,000. Health does not regenerate.',
      // zm_prison_sq_final.gsc: final_showdown_zombie_logic, n_spawns_needed = 2 Brutus on the bridge.
      'Zombies ignore Weasel. Two Brutus spawn on the bridge.',
      // zm_prison_sq_final.gsc: "pop_goes_the_weasel_achieved" fires as the fight starts.
      'The achievement unlocks as the fight starts. Either outcome completes Pop Goes the Weasel and ends the game.',
    ],
    refs: [
      {
        type: 'facts',
        items: [
          // ee/mob-of-the-dead.md (CoD Wiki): break the cycle = Weasel kills all other mobsters; continue = they kill Weasel.
          { k: 'Weasel kills the others', v: 'The cycle is broken' },
          { k: 'The others kill Weasel', v: 'The cycle continues' },
        ],
      },
    ],
  },
];

export default stepDetails;

export const detailFor = (id) => {
  const entry = stepDetails.find((item) => item.id === id);
  if (!entry) throw new Error(`stepDetails: no entry for step "${id}"`);
  return entry;
};
