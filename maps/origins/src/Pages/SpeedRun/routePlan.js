/*
 * How the Speed Run pages lay out the guide's own facts (shared/data/originsSpeedRun.js). A cue is a
 * few-word handle for the sentence it sits above; `needs` and `leave` repeat only what the guide says.
 * Nothing here reorders anything: `steps` line up one to one with each checkpoint's `details`.
 */
export const checkpointPlan = {
  opening: {
    steps: [
      { cue: 'Spawn, then Gen 1' },
      { cue: 'Gen 3: shovel', tag: 'while' },
      { cue: 'Gen 2: watch the first robot', tag: 'while' },
      { cue: 'Four things before you leave', tag: 'exit' },
      { cue: 'Save round-4 zombies', tag: 'careful' },
    ],
    switches: ['spawn', 'gen-2'],
  },
  'wind-cycle': {
    needs: ['G-Strike tablet'],
    steps: [
      { cue: 'Gramophone, Gen 5, church', tag: 'while' },
      { cue: 'Charge G-Strikes at church', tag: 'while' },
      { cue: 'Ice puzzle before Odin?', tag: 'if' },
      { cue: 'Pick a robot cycle', tag: 'pick' },
      { cue: 'Leave on a fresh round 7', tag: 'exit' },
    ],
    switches: ['gen-5'],
    unpinned: true,
  },
  lightning: {
    needs: ['Boomhilda (tank-skip only)'],
    steps: [
      { cue: 'Tank-skip', tag: 'pick' },
      { cue: 'Self-Medication covers the skip', tag: 'careful' },
      { cue: 'Safe route: tank', tag: 'pick' },
      { cue: 'Hildaless first piece', tag: 'pick' },
      { cue: 'Seven switch directions' },
    ],
    leave: ['All three Lightning pieces', 'Self-Medication ready'],
    unpinned: true,
  },
  'dupe-one': {
    needs: ['Self-Medication', 'Quick Revive', 'Mule Kick'],
    steps: [
      { cue: 'Build Fire, leave it' },
      { cue: 'Swap to Ice, down, self-revive' },
      { cue: 'Trade Ice for Wind' },
      { cue: 'Quick Revive ends: Ice comes back' },
    ],
    leave: ['Wind in hand', 'Duplicate Ice Staff in the mound'],
  },
  templars: {
    needs: ['G-Strikes', 'A wall weapon', 'Self-Medication'],
    steps: [
      { cue: 'Transfer Ice and Wind' },
      { cue: 'G-Strike the Templars' },
      { cue: 'Dupe #2: Fire and Lightning' },
      { cue: 'Cycle GobbleGum for the ending' },
    ],
  },
  upgrades: {
    steps: [
      { cue: 'Gramophone stays at Wind' },
      { cue: 'Fire souls, then Lightning', tag: 'while' },
      { cue: '7–8 more kills on the move', tag: 'while' },
      { cue: 'Round 13: 39 zombies, 40 souls', tag: 'careful' },
      { cue: 'Pre-Nuke the Templars', tag: 'if' },
    ],
  },
  ending: {
    needs: ['Self-Medication'],
    steps: [
      { cue: 'Three boxes first' },
      { cue: 'Gen 4 box, then church', tag: 'while' },
      { cue: 'About 30 per box: confirm', tag: 'careful' },
    ],
  },
  'afd-skip': {
    needs: ['Duplicate Ice Staff', 'Thompson wall buy'],
    steps: [
      { cue: 'Place Fire, take the hidden copy' },
      { cue: 'Down by the Thompson' },
      { cue: 'Repeat until all four register' },
      { cue: 'Tightest timing of the route', tag: 'careful' },
    ],
  },
};

export const TAGS = {
  while: 'Same time',
  pick: 'Pick one',
  if: 'If',
  careful: 'Careful',
  exit: 'Before leaving',
};

// The guide ties these three to a moment in checkpoint 1 or 2. It does not say which checkpoint the
// other four belong to, so they are listed as still to set instead of being placed.
export const UNPINNED_SWITCHES = ['gen-4', 'church-basement', 'church-upstairs', 'excavation'];

export const loadoutPlan = [
  { cue: 'Five GobbleGums', when: 'Before load-in' },
  { cue: 'Keep the Mauser', when: 'In the run' },
  { cue: 'VMP and M8A7 attachments', when: 'Before load-in' },
  { cue: 'Track Mule Kick order', when: 'In the run' },
];

export const ruleCues = {
  Snow: 'Round 4 or 5 is guaranteed',
  Robots: 'From about 1:00, about every 2 minutes',
  Trios: 'Next cycle shifts about 10 seconds',
  'Reset pace': 'Odin early at Gen 2, or no snow in 3 and 4: reset',
};

export const switchWhen = {
  spawn: 'Leaving spawn',
  'gen-2': 'At Tank Station',
  'gen-5': 'Gen 5 pass',
  'gen-4': 'Through Gen 4',
  'church-basement': 'Passing the tank area',
  'church-upstairs': 'Church setup',
  excavation: 'A mound pass',
};
