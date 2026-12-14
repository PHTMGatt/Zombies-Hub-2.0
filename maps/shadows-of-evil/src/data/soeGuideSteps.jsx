/*
 * Shadows of Evil, main guide, for people who know the map (Bryen, 2026-12-14): one or two short lines per step and, where it
 * helps, one line per district. Nothing to open and nothing to come back from. `list` is [place, what]. Facts come only from
 * soeGuide.js (test-guarded). Photos, symbols and clips live on Symbols & sword; the written notes on Step details.
 */
const soeGuideSteps = [
  {
    id: 'rituals',
    title: 'Four district rituals',
    goal: 'Get the Summoning Key from the truck crate. Take each item to its altar and keep the Gateworms.',
    list: [['Junction', 'Lawyer’s Pen to Nero’s room'], ['Canals', 'Partner’s Badge to the Ruby Rabbit'], ['Waterfront', 'Championship Belt to the Boxing Gym'], ['Footlight', 'Producer’s Toupee to the Black Lace']],
  },
  {
    id: 'sword',
    title: 'Apothicon Sword',
    goal: 'Shock your three symbols in the Rift. Charge the egg at all four statues and trade it for the sword.',
  },
  {
    id: 'pap',
    title: 'Open Pack-a-Punch',
    goal: 'Gateworms on the four pedestals, Summoning Key on the table. Survive about 30 seconds.',
  },
  {
    id: 'upgrade',
    title: 'Upgrade the sword',
    goal: 'Get the Arch-Ovum from your Keeper. Clear one red circle a round, then go back to your Keeper.',
    list: [['Junction', 'Easy Street entrance'], ['Canals', 'Ruby Rabbit entrance, by the workbench'], ['Waterfront', 'Front of the Boxing Gym'], ['Footlight', 'Front of the Black Lace']],
  },
  {
    id: 'flag',
    title: 'The flag',
    goal: 'Use Nero’s book and grab the flag in the Rift. Defend it at two spots, then take it to the altar. One district a round.',
    list: [['Canals', 'Bridge entrance, then the Civil Protector panel'], ['Waterfront', 'Mystery Box, then upstairs by the Beast pedestal'], ['Footlight', 'GobbleGum machine, then out in the street'], ['Junction', 'Stamin-Up, then the Easy Street entrance']],
  },
  {
    id: 'shadowman',
    title: 'Defeat the Shadowman',
    goal: 'Activate the Keepers, shoot him, trap him at the table. Put the Death Machine away first. Fewer than four players? You’re done.',
  },
  {
    id: 'finale',
    title: 'Four-player train finale',
    goal: 'One player per post.',
    list: [['Canals', 'Call the tram as a human, then shock the box'], ['Waterfront', 'Keep the box shocked'], ['Footlight', 'Keep the box shocked'], ['Junction', 'Worm gone? Shock all three Keepers']],
  },
];

export default soeGuideSteps;
