/*
 * Shadows of Evil, main guide. Each step is { id, title, goal, links }: one short line, and links to pages that hold one thing
 * each (components/ThingPages.jsx, shown on the guide at #section). Facts come only from soeGuide.js (test-guarded). The written
 * notes for every step stay on Step details, linked from the footer.
 */
const BASE = '/maps/shadows-of-evil';

const soeGuideSteps = [
  {
    id: 'rituals',
    title: 'Four district rituals',
    goal: 'Break the truck crate as the Beast and collect the Summoning Key as a human. Take each district item to its altar. Keep four Gateworms.',
    links: [{ to: BASE, section: 'find-symbols', label: 'Find your three symbols' }],
  },
  {
    id: 'sword',
    title: 'Apothicon Sword',
    goal: 'In the Rift by the Mystery Box, shock your three train symbols in Beast Mode, then charge the egg at all four statues.',
    links: [{ to: BASE, section: 'egg', label: 'Charge the egg' }],
  },
  {
    id: 'pap',
    title: 'Open Pack-a-Punch',
    goal: 'Sword not needed here. Place four Gateworms on the Sacred Place pedestals and the Summoning Key on the table. Survive to open Pack-a-Punch.',
    links: [],
  },
  {
    id: 'upgrade',
    title: 'Upgrade the sword',
    goal: 'Get your Arch-Ovum from your Keeper. Each player can finish one red-circle challenge per round and needs all four.',
    links: [{ to: BASE, section: 'circles', label: 'The four red circles' }],
  },
  {
    id: 'flag',
    title: 'The flag',
    goal: 'Use Nero’s book. Defend the Rift flag at two lightning spots until each chimes. Deliver it to the district altar. Do one district per round.',
    links: [{ to: BASE, section: 'flag-spots', label: 'Where to take the flag' }],
  },
  {
    id: 'shadowman',
    title: 'Defeat the Shadowman',
    goal: 'Activate the Keepers, shoot the Shadowman over the ritual table and use it to trap him. Solo, duo and trio runs finish here.',
    links: [{ to: BASE, section: 'fight', label: 'Fight tips' }],
  },
  {
    id: 'finale',
    title: 'Four-player train finale',
    goal: 'Call the tram as a human, then shock the third station box as a Beast. The Junction player shocks all three Keepers after the worm vanishes.',
    links: [{ to: BASE, section: 'posts', label: 'Pick your post' }, { to: BASE, section: 'trouble', label: 'If it goes wrong' }],
  },
];

export default soeGuideSteps;
