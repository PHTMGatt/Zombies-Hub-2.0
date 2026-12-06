// Love and War phases the guide steps read (steps 2, 3, 5 and 9; the egg phase is the record scripts/gorod-guide-health.test.mjs checks).
// Trophies, challenges and the boss phases have their own lists below.
export const gorodRun = [
  {
    title: 'Power + Dragon Network Controller',
    summary: 'Turn on power at Dragon Command, complete the blue, yellow, and red code-cylinder Groph Module defenses, then install all three recovered parts in the generator by Mule Kick.',
    details: [
      'Blue cylinder → blue terminal at Dragon Command.',
      'Yellow cylinder → yellow terminal at Supply Depot.',
      'Red cylinder → red terminal at Tank Factory.',
      'Follow each green Groph Module beam, defend the module with zombie kills, and collect the part after it opens.',
    ],
  },
  {
    title: 'Ride the Dragon + Get Dragon Strike',
    summary: 'Call the dragon, fly to the Pack-a-Punch/Hatchery area, and survive the four-direction lockdown to claim Dragon Strike.',
    details: [
      'The final lockdown wave opens all four directions at once.',
      'Clear the zombies and Manglers, then pick up Dragon Strike from its terminal.',
    ],
  },
  {
    title: 'Warm the Dragon Egg + Earn Siegfried',
    summary: 'Shoot down the green Dragon Egg in the Hatchery, warm it in the Dragon Command nest with dragon fire or Dragon Strike, wait one round, complete the three egg trials, then incubate it in the Hatchery basement.',
    details: [
      'After the warm-up round, complete the three egg trials: napalm/dragon-fire zombie kills, single-shot penetration multi-kills, and melee kills.',
      'Place the trial-complete egg in the Hatchery basement Incubator and charge it with zombie souls.',
      'When the cooled egg is ready, return it to the spawn tombstone to receive the Gauntlet of Siegfried.',
    ],
  },
  {
    title: 'Solve the Valve Network',
    // Shown on the Valves tab around the solver (the solver itself is ValveSolverTool + valveSolutions.js).
    summary: 'Power the Hatchery generator first: destroy a Valkyrie Drone next to it, in the basement under the tarp by the incubators.',
    details: [
      'You get about 5 minutes, and the green light only shows while the generator runs. Out of time: press the button beside the generator. The valves do not re-randomise.',
      'Never touch the whistling valve: it holds the Master Code Cylinder.',
      'Once the valves are set correctly, the cylinder releases and can be inserted at Dragon Command.',
    ],
  },
  {
    title: 'Take the Power Core + Open the Boss Fight',
    summary: 'After the Group 935 challenge, collect S.O.P.H.I.A.’s Power Core, use the Gauntlet Whelp at spawn to deliver the core to Nikolai, return to S.O.P.H.I.A., and enter the newly opened boss-fight route.',
    details: [
      'Before entering, bring strong perks, a Pack-a-Punched Ray Gun Mark 3 if available, a fresh shield, and In Plain Sight if you have it.',
    ],
  },
];

export const gorodPrerequisites = [
  'Solo or co-op compatible.',
  'Ray Gun Mark 3 is strongly recommended for the S.O.P.H.I.A. challenges and boss fight.',
  'Finish within 115 minutes of the game start to get all perks.',
];

export const gorodTrophies = [
  {
    location: 'Tank Factory / Double Tap',
    method: 'Fire the Guard of Fafnir at the left of the two windows beside Double Tap so the blast hits the pipe behind it and ejects the trophy.',
  },
  {
    location: 'Outside Dragon Command',
    method: 'Shoot the trophy from the raised statue hand above the tank, then collect it where it falls below.',
  },
  {
    location: 'Outside Supply Depot',
    method: 'Place a Dragon Strike on the marked puddle to reveal the trophy.',
  },
  {
    location: 'Supply Depot',
    method: 'Activate the giant laser trap and collect the trophy from the blasted floor after the trap finishes.',
  },
  {
    location: 'Pack-a-Punch / Hatchery',
    method: 'During the sewer ejection back toward spawn, shoot the red light until it turns green, then return to the Hatchery and collect the trophy from the toilet.',
  },
  {
    location: 'Operations Bunker safe',
    method: 'After earning the Gauntlet of Siegfried, release the Whelp at the locked safe, then heavy-melee/punch the safe with the Gauntlet to reveal the sixth trophy.',
  },
];

// rules: extra per-challenge rules from the CoD Wiki (Love and War, read 2026-11-26), shown under the challenge on the Trophies tab.
export const gorodChallenges = [
  {
    title: 'Gersh Orb',
    objective: 'Find the floating orb, damage it, follow its teleports, and repeat until it returns to Dragon Command.',
    tip: 'The Pack-a-Punched Ray Gun Mark 3 makes the repeated damage windows much easier.',
    rules: ['The orb hums. Hit it with Pack-a-Punched weapons, 3 times; about 2 minutes without damage fails it.'],
  },
  {
    title: 'Bomb Sequence',
    objective: 'Watch the Dragon Command screen, memorize the flashed location order, then disable every terminal in that same order.',
    tip: 'Write or screenshot the sequence before leaving Dragon Command if needed.',
    rules: ['The slow flash order is the real one. 3 minutes solo, 2 in co-op; failing downs everyone outside the safe zones.', 'Co-op: wait 2-3 seconds between defuses.'],
  },
  {
    title: 'Mangler Escort',
    objective: 'Find the green-eyed Mangler, break the correct shoulder armor, then walk him onto the Dragon Command circle without killing him.',
    tip: 'Use a normal un-Pack-a-Punched bullet weapon for the shoulder shot and keep stray bullets away from the Mangler afterward.',
    rules: ['No Monkey Bombs or Turned.'],
  },
  {
    title: 'Valkyrie Escort',
    objective: 'Find the injured Valkyrie at the back of spawn and stay with it while it travels toward Dragon Command.',
    tip: 'Avoid Widow’s Wine and Electric Cherry effects near the drone because accidental damage can fail the challenge.',
    rules: ['Its route runs through the Department Store: open a 3rd-floor debris path first. One shotgun hit kills it.'],
  },
  {
    title: 'Groph Module Drop',
    objective: 'Go to the location called out on screen, defend the Groph Module, then use the Gauntlet Whelp to collect its drop and return it to S.O.P.H.I.A.',
    tip: 'The called-out module can be at Dragon Command, Tank Factory, or Supply Depot.',
  },
  {
    title: 'Group 935 Challenge',
    objective: 'Take the keycard to the Hatchery computer, survive the Mangler lockdown while the download completes, retrieve the keycard, and return it to S.O.P.H.I.A.',
    tip: 'This challenge always comes last after the other five are complete.',
  },
];

export const gorodBossPhases = [
  {
    title: 'Dragon Phase',
    summary: 'Activate the arena and survive until Nikolai fires on the dragon. When a wounded weak point opens, focus the Ray Gun Mark 3 on that exposed area.',
    details: [
      'Keep the shield between you and incoming dragon fire when repositioning.',
      'Repeat the exposed-weak-point cycle as the dragon lands at its different positions.',
      'After the final weak point is destroyed, the dragon dies and the Nikolai phase begins.',
    ],
    // CoD Wiki (Love and War, read 2026-11-26).
    order: ['Right wing', 'Belly', 'Neck'],
    cover: 'Fire breath: stay at the edges or in the trenches.',
  },
  {
    title: 'Nikolai Phase',
    summary: 'Use In Plain Sight as the phase begins, destroy the exposed mech weak points, then shoot the center when it opens.',
    details: [
      'Focus the lit mech sections and the upper left/right weak points first.',
      'Once those are destroyed, the middle opens for the finishing damage.',
    ],
    // CoD Wiki (Love and War, read 2026-11-26).
    targets: ['2 torso lights', '2 shoulder cores'],
    reward: 'Unlimited perk slots + all perks · 7500 XP · achievement',
  },
];
