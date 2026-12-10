// docs/sources/zetsubou-no-shima.md, Cog 3 [S1, S6, S9]. The panel timing changes in co-op.
export const ziplineDrop = {
  goal: 'Bring a charged shield to the Docks. Solo, shock the panel first and melee over the pier. Co-op, shock when the rider is over the pier.',
  approach: 'Board at the Docks and ride toward Lab A. The small wooden pier is just beyond the start.',
  solo: 'Strike the fare box with the electrified shield before boarding. Melee again when directly over the pier.',
  team: 'One player rides. The shield holder stays at the controls and strikes the panel only when the rider is directly over the pier.',
};

export const zetsRun = [
  {
    title: 'Complete all three Trials',
    summary: 'Check the challenge tablets near spawn and have every player complete all three of their own Trials during setup. Every player must finish their three Trials for the quest.',
    details: [
      'Grab a bucket early because the colored-water plant steps are part of the setup.',
      'Anywhere But Here! is required later for one of the three elevator cogs.',
    ],
  },
  {
    title: 'Clean the Four Skulls',
    summary: 'Match each skull to its symbol pedestal, defend it until clean, return it, and repeat until all four skulls are complete.',
    details: [
      'The skull symbols vary by game, so match the markings rather than memorizing one fixed order.',
      'After the fourth skull, complete the Keeper encounter to unlock the Skull of Nan Sapwe.',
    ],
  },
  {
    title: 'Open the Bunker + Pack-a-Punch',
    summary: 'Power both lab sides, open the bunker, complete the underwater power lockdown, and collect the three Pack-a-Punch parts.',
    details: [
      'Fill your bucket at any Element 115 pool. Pour water into the generator funnels at Lab A and Lab B, then open the bunker while both have power.',
      'The bunker contains the underwater power sequence and the remaining Pack-a-Punch setup.',
      'Build the gas mask and Zombie Shield during this setup so later quest steps are ready.',
    ],
  },
  {
    title: 'Build the KT-4',
    summary: 'Collect the scientist vial, spider venom, and underwater plant part, then build the KT-4.',
    details: [
      'Kill the glowing scientist zombie for the vial.',
      'Trap a spider in the Lab A cage on a spider round to extract the venom part.',
      'Collect the underwater plant component in the bunker area.',
    ],
  },
  {
    title: 'Reveal the Elevator Quest',
    summary: 'Use the Skull of Nan Sapwe to Mesmerize the hidden blueprint and the concealed elevator machinery panel.',
    details: [
      'The revealed elevator panel shows the three missing cogs needed for the descent.',
      'This is the point where the quest shifts from setup into the three-cog hunt.',
    ],
  },
  {
    title: 'Upgrade the KT-4 to the Masamune',
    summary: 'Complete the upgraded-weapon ingredient steps, including the rainbow-water plant and giant-spider fang, then build the Masamune.',
    details: [
      'Water the hidden underwater plant with rainbow water across the required rounds.',
      'Kill the giant spider and collect the fang from its mouth before leaving the boss area.',
      'The upgraded Masamune is used for the later plant and boss-fight steps.',
    ],
  },
  {
    title: 'Collect Cog 1 — Anywhere But Here!',
    summary: 'Use Anywhere But Here! after the elevator quest is active to reach the hidden room and collect the first cog.',
    details: [
      'This is why Anywhere But Here! is treated as a hard prerequisite for the full quest.',
    ],
  },
  {
    title: 'Collect Cog 2 — AA Cannon',
    summary: 'Plant a seed, water it with Blue Water and shoot it once with the KT-4 or Masamune each round for three rounds, then collect the artillery shell, load the AA cannon, shoot down the cargo plane, and recover the dropped cog.',
    details: [
      'The fertilized plant can produce the artillery shell needed for the AA cannon; if it does not, repeat the three-round plant cycle.',
      'The plane cog can land in one of several locations, so watch where it falls.',
    ],
  },
  {
    title: 'Collect Cog 3 — Electrified Zipline',
    summary: 'Finish all three Trials for every player. Hold the shield out at the altar when lightning strikes, then take it to the Docks zipline.',
    details: [
      'Solo: ' + ziplineDrop.solo,
      'Co-op: ' + ziplineDrop.team,
    ],
  },
  {
    title: 'Open the Elevator',
    summary: 'Install all three cogs in the elevator machinery, prepare a fresh gas mask, then descend to the boss arena.',
    details: [
      'Bring the upgraded Masamune and a strong close-range weapon before committing to the descent.',
    ],
  },
  {
    title: 'Defeat the Giant Thrasher',
    summary: 'Use the Masamune on the vine spores around the arena, keep moving, kill Thrashers, and damage the boss whenever its weak point opens.',
    details: [
      'The fight repeats across several damage cycles; prioritize movement and gas-mask survival.',
      'Complete the final damage phase to finish Seeds of Doubt and trigger the ending sequence.',
    ],
  },
];
