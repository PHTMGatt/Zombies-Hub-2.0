/*
 * Buildables tab: the 12 parts of the four builds Seeds of Doubt needs. One line per part: where, then what to do.
 * Sources: CoD Wiki notes (zh-notes-1126/ee/zetsubou-no-shima.md, KT-4 / Masamune section), codzombiesguides.com
 * Zetsubou main quest (Mule Kick, Bowie Knife and table landmarks), game scripts zm_island_ww_quest.gsc
 * (scientist vial, KT-4 and Masamune tables). Gas Mask piece names are the guide's own (codzombiesguides calls
 * them Strap, Cover and Breathing Tube): open for Bryen (docs/ZETSUBOU-PARTS-EVIDENCE.md).
 */
export const zetsGear = [
  {
    id: 'shield',
    name: 'Zombie Shield',
    why: 'Cog 3 and the Masamune vial need it electrified.',
    parts: [
      { place: 'Under Lab A', text: 'On the pillars around the Kuda wall-buy.' },
      { place: 'Outside Lab B', text: 'On one of the large trees on the green water side.' },
      { place: 'Bunker', text: 'In the Anti-Aircraft room, immediately right as you enter.' },
    ],
    build: 'Any workbench.',
  },
  {
    id: 'gas-mask',
    name: 'Gas Mask',
    why: 'Every player wears one for the elevator.',
    parts: [
      { place: 'Crashed plane', text: 'Cable/tubing piece, around the Propeller Trap and the Mystery Box rock.' },
      { place: 'Lab B green water', text: 'Face-mask piece, in the boxes by the green water, the plant spot or the perk machine.' },
      { place: 'Lower docks', text: 'Filtration/respirator piece, by the zipline and the challenge pedestal.' },
    ],
    build: 'Any workbench. Wear a fresh one for the elevator; it also makes the long underwater plant step safer.',
  },
  {
    id: 'kt4',
    name: 'KT-4',
    why: 'Grows the Cog 2 shell and becomes the Masamune.',
    parts: [
      { place: 'Around Lab B', text: 'Kill the glowing scientist zombie (after bunker power) and grab its vial within 20 seconds.' },
      { place: 'Lab A cage', text: 'On a spider round, trap a spider in the cage and take the venom.' },
      { place: 'Flooded bunker', text: 'The plant at the very bottom, right of Mule Kick. Shoot underwater spores for air.' },
    ],
    build: 'The KT-4 table in the bunker.',
  },
  {
    id: 'masamune',
    name: 'Masamune',
    why: 'The boss fight needs it.',
    parts: [
      { place: 'Lab B cage', text: 'Melee the cage panel with the electrified shield, ride the cage down into the swamp, take the Divinium vial from the skeleton. Co-op: one player shocks to open, one shocks to lower; the panel brings it back up.' },
      { place: 'Blue water cave', text: 'In the cave behind the blue water pool by Lab A: clear the webs with the KT-4, kill the Giant Spider, take the fang from its mouth.' },
      { place: 'Hidden planter', text: 'Mesmerize the torn blueprint (Living Quarters), then the right wall by the old underwater plant. Plant a seed; water it with rainbow water once a round for three rounds.' },
    ],
    water: 'Rainbow water: start with an empty bucket, ride the Sewer Pipe (Bunker → behind Lab B) and press Use after the 2nd blue section.',
    build: 'The table right of the KT-4 table, KT-4 in hand.',
  },
];
