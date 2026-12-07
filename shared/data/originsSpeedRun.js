const videoId = '-li89mVRqSY';

// Audit Origins #12 (YouTube oEmbed): the route is Freckleston's video, the hildaless demo is Aiden Ross's.
export const originsSpeedRunVideo = {
  title: 'How To Speedrun: Origins Easter Egg',
  author: 'Freckleston',
  url: `https://youtu.be/${videoId}`,
  timestampUrl: (seconds) => `https://youtu.be/${videoId}?t=${seconds}`,
};

export const originsSpeedRun = {
  intro:
    'Routing, robot and snow timing, staff dupes, and skips for a fast Black Ops III Origins run, built from the advanced route in Freckleston’s walkthrough, How To Speedrun: Origins Easter Egg. Puzzle solutions stay on the staff tabs.',

  loadout: [
    'GobbleGums: Raindrops, Extra Credit, Nukes, Perkaholic, Self-Medication.',
    'Keep the Mauser. For tank-skip routes, Pack-a-Punch it into the Boomhilda before the Lightning section.',
    'Set attachments for the VMP and M8A7; both are useful wall buys during the run.',
    'Keep track of Mule Kick weapon order. The route intentionally manipulates staff slots later.',
    // 2026-12-07, docs/sources/origins-speedrun.md (Missing from the guide); all from Freckleston's route video.
    'Never trade the Mauser away. Take a third gun only when you pick up the Ice Staff, so Ice sits in the Mule Kick slot.',
  ],

  quickRules: [
    {
      label: 'Snow',
      text: 'Round 3 snow is possible; either round 4 or 5 is guaranteed. Dig constantly even off-snow because failed digs improve later Ice-part odds.',
    },
    {
      label: 'Robots',
      text: 'Robots begin around 1:00 and repeat roughly every 2 minutes. The robot is decided about 20 seconds before it spawns.',
    },
    {
      label: 'Trios',
      text: 'Robot trios alter the next cycle timing by about 10 seconds. Round timing can be used to skip an unwanted trio cycle.',
    },
    {
      label: 'Trio rounds',
      text: 'Trios come every four rounds from the end of Ascend From Darkness until Rain Fire; any foot can open on one.',
    },
    {
      label: 'First dig',
      text: 'The spawn and middle Ice pieces never come from the first dig in their area.',
    },
    {
      label: 'Reset pace',
      text: 'For this WR-style route, an early Odin at Gen 2 or missing both round-3 and round-4 snow is treated as a reset condition.',
    },
  ],

  hildalessLightning: {
    title: 'Hildaless First Lightning Piece',
    videoUrl: 'https://youtu.be/zUwv9CWpNck',
    videoAuthor: 'Aiden Ross',
    summary:
      'Optional advanced first-piece route, demonstrated by Aiden Ross, that uses movement and death-barrier timing instead of the tank or Boomhilda.',
    steps: [
      'Set max FPS below 110; the demonstrated setup uses about 100 FPS and notes that lower values can make the movement easier.',
      'Run straight at the wall near the first Lightning-piece area. Near the corner, jump and hold the movement input to climb onto the edge.',
      'Aim roughly toward the wooden platform and hold forward briefly along the edge.',
      'Face the final wall, run, and jump as late as possible to get onto the piece area.',
      'Use a consistent timer reference for the death barrier. In the demonstrated setup, checks repeat on roughly three-second intervals; begin the final run just before the next check to maximize the safe window.',
      'Reach the wooden stairs before the following check and favor the left side, where the death barrier disables sooner.',
      'Grab the Lightning Staff piece and rejoin the normal route.',
    ],
    warning:
      'Practice this separately before using it in a run. If the timing is inconsistent, use the normal tank route or the Boomhilda skip instead.',
  },

  // Video offsets in seconds. The 2026-12-07 S1 audit in docs/sources/origins-speedrun.md
  // verifies the mound transition, Templars, upgrades, soul boxes and final skip.
  route: [
    {
      id: 'opening',
      title: 'Opening + Gen 1 / 3 / 2',
      timestamp: 59,
      summary: 'Set the run with money, early round nukes, the first Wind part, the spawn Ice piece, Ice disc, G-Strike tablet, and Lightning dial progress.',
      details: [
        'Spawn: grab the Maxis Drone brain, spin the spawn Lightning dial twice, hit GobbleGum, then start Gen 1.',
        'Go Gen 3 first, grab the shovel, and dig the Gen 3 trench spot on the way.',
        'At Gen 2, watch the first robot while finishing the generator and clearing Tank Station collectibles.',
        'Desired exit state: Thor/spawn Wind piece, spawn Ice piece, Ice disc, and G-Strike tablet.',
        'Do not burn the round-4 zombies if you need them for the G-Strike tablet.',
        'With Raindrops, nuke round 1 at about 18.65 s on the round timer.',
        'Nuke round 3 after 2:40 so round 4 can’t open on a trio; ending round 4 before 4:40 skips its trio.',
      ],
    },
    {
      id: 'wind-cycle',
      title: 'Ice + Wind Staff / Robot Cycle',
      timestamp: 383,
      summary: 'Build Ice, manage Freya/Odin, charge G-Strikes, and finish the Wind Staff with a 4-cycle as the preferred route.',
      details: [
        'At the mound grab the Gramophone, then work Gen 5 and church while digging for the middle Ice piece.',
        'Use church zombies to charge the G-Strike tablet and collect the church Ice piece during snow.',
        'A build time around 6:45 or faster can allow the Ice puzzle before catching Odin.',
        '4-cycle: preferred clean route. 5-cycle: finish G-Strikes at Gen 2, then catch Odin fifth. 3-cycle: catch Odin early and route around Freya as the third robot.',
        'Target a fresh round 7 when leaving the mound with Wind built.',
        'The G-Strike tablet needs 20 kills: about 12–15 at church on round 4, the rest at Gen 2 on round 7.',
        'Tank-skip runs: turn on Gen 4 and shoot the Ice gravestones while catching Odin, then Pack-a-Punch the Mauser on the way out (tank riders can’t yet: Gen 4 is still off).',
      ],
    },
    {
      id: 'lightning',
      title: 'Lightning Staff Route',
      timestamp: 873,
      summary: 'Choose the fast Boomhilda tank-skip route, the safer normal tank route, or the hildaless first-piece route, then leave with all three Lightning pieces and Self-Medication ready.',
      details: [
        'Tank-skip route: use controlled Boomhilda boosts to reach the Lightning-part ledges, disable the death barrier, and collect the parts without riding the full tank route.',
        'Self-Medication protects the skip route if the death barrier downs you and a nearby zombie triggers the revive condition.',
        'Safe route: use the Fire portal, exit through Ice, send the tank, do Gen 4 while it moves, and board only when needed to reduce cooldown time.',
        'Hildaless alternate: the first Lightning piece can be reached with movement + FPS/death-barrier timing instead of the tank or Boomhilda. The full sequence is on the Lightning Switches page.',
        'Use the Lightning Switches page for the seven dial directions instead of stopping the run to remember them.',
        'Round 8: a Panzer spawns by the Wind tunnel; the Wind Staff kills it fast.',
        'The sandbag jump onto the tank path is the moment to check it for a Maxis Drone part, which is hard to get later.',
      ],
    },
    {
      id: 'dupe-one',
      title: 'Staff Dupe #1 — Ice + Wind',
      timestamp: 1104,
      summary: 'Use Self-Medication + Quick Revive + Mule Kick timing to leave the mound holding Ice and Wind while creating the duplicate Ice Staff needed later.',
      details: [
        'Build the Fire Staff but leave it in the holder.',
        'Swap Wind for Ice, down yourself, and revive with Self-Medication.',
        'During the remaining Quick Revive window, trade Ice for Wind and hold your non-Mule-Kick gun.',
        'When Quick Revive finishes, the game returns the Ice Staff while you keep Wind; a duplicate Ice Staff remains in the mound.',
      ],
    },
    {
      id: 'templars',
      title: 'Round 10 Templars + Staff Dupe #2',
      timestamp: 1235,
      summary: 'Transfer Ice/Wind, handle the generator Templars, then duplicate Fire + Lightning and start the final upgrade cycle.',
      details: [
        'Transfer Ice and Wind through the Lightning tunnel and collect the Lightning crystal.',
        'Use G-Strikes for most Templar generator attacks; Gen 1 is especially bad for top pace.',
        'Buy a wall weapon before the second dupe. Fire → down/Self-Med → build Lightning → trade Fire for Lightning → hold the wall gun through Quick Revive.',
        'Wall-gun options: HVK in the Lightning tunnel, M8A7 above the mound, or the Thompson.',
        'The second Templar round lands on round 13, 14 or 15: keep Nukes ready.',
        'From here, cycle GobbleGum for Nukes and another Self-Medication charge for the ending skip.',
      ],
    },
    {
      id: 'upgrades',
      title: 'Finish All Staff Upgrades',
      timestamp: 1423,
      summary: 'Fill Fire souls, solve Lightning while the exit opens, finish Ice/Wind, and manipulate the round-13 soul count for a faster final upgrade.',
      details: [
        'Leave the Gramophone at Wind for the rest of the game.',
        'Use 32 zombies for the Fire cauldrons, then solve Lightning while the Ice exit portal builds.',
        'Kill roughly 7–8 additional zombies while moving to finish Ice/Wind progress.',
        'Round 13 has 39 regular zombies against a 40-soul need; a dig-site zombie can remove the extra round-change requirement.',
        'A precisely timed pre-Nuke can kill Templars before normal zombies spawn, preserving the souls you need.',
        'After the last staffs go in, buy another wall gun (Vesper or STG-44 in the Crazy Place) and leave holding the upgraded Fire Staff as the Mule Kick weapon.',
      ],
    },
    {
      id: 'ending',
      title: 'Soul Boxes + Ending Setup',
      timestamp: 1585,
      summary: 'Build Maxis, fill the early soul boxes, prepare the useful Rain Fire cycle, and make sure Self-Medication is ready for the final exploit.',
      details: [
        'A common route fills three soul boxes before the first useful Rain Fire cycle.',
        'Start with the Gen 4 box, then church, while using safe GobbleGum windows to find the next Self-Medication.',
        'Each box is roughly 30 souls; simultaneous kills can occasionally undercount, so confirm completion before leaving.',
      ],
    },
    {
      id: 'afd-skip',
      title: 'Fire Staff / Ascend From Darkness Skip',
      timestamp: 1657,
      summary: 'Use the duplicated Fire/Ice weapon state and repeated revive windows to count all four staff placements without running the full intended AFD sequence.',
      details: [
        'Place Fire in the AFD pedestal, then collect the visually hidden duplicate Fire Staff from its original holder.',
        'Down near the Thompson wall buy; during revive, trade the non-Mule-Kick wall weapon for the duplicate Ice Staff and immediately hold the Thompson.',
        'Quick Revive returns another Fire Staff. Repeat the down/revive placement sequence until all four pedestal slots register.',
        'This is the most timing-sensitive section of the route; use the linked video if the text timing is unclear.',
        // 2026-12-07, docs/sources/origins-speedrun.md (Missing from the guide): the finish after the skip (video 29:59 on).
        'A third box by the mound can be filled if you climb out around the :45 mark, before the trio walks.',
        'Rain Fire is one foot in three. Pre-throw a G-Strike at the hole so the drone goes in as soon as you leave the robot.',
        'No natural Zombie Blood? Shoot the Fire Chariots with the Ice Staff in hand to make one, then shoot down the pilot.',
        'Every generator must still be on when you pick up the upgraded drone, or the ending cutscene won’t play.',
        'Upgrade the fists on a fresh round, take the Fire Staff from the bottom of the mound to the Crazy Place, then get the 100 kills (about two rounds; Raindrops helps).',
      ],
    },
  ],
};

export default originsSpeedRun;
