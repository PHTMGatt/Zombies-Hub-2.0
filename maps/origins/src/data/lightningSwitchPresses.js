/*
 * Lightning Staff switches: how many presses each one needs from where the match starts it.
 * The starts are fixed, not random. zm_tomb_quest_elec.gsc (electric_puzzle_2_init) hard-codes every switch's start
 * and each press turns it a quarter turn, the same in BO2 (github.com/plutoniummod/t6-scripts, ZM/Maps/Origins/maps/mp)
 * and BO3 Chronicles (github.com/shiversoftdev/t7-source, scripts/zm, decompiled). The 8th panel, in the Workshop, is
 * not connected. GameRant's BO2 Lightning Staff guide gives the same seven counts.
 * Settled from the game scripts 2026-12-03 (Bryen: investigate it, don't guess).
 */
export const SWITCH_PRESSES = {
  spawn: 2,
  'gen-2': 3,
  'gen-5': 3,
  'gen-4': 2,
  'church-basement': 2,
  'church-upstairs': 1,
  excavation: 3,
};

// Speed Run shows the counts; this line keeps them honest once a switch has been touched.
export const SWITCH_PRESS_RULE = 'Turn counts assume the switch is still in its untouched match-start position. If you already interacted with it, ignore the count and use the final arrow.';
