/*
 * Shadows of Evil, main guide: a FLAT list (Bryen, 2026-11-16). Each step is { id, title, goal, links }: number, title, one
 * short line, small links. Warnings, how-to lines, task lines and reference lists moved to the Step details tab
 * (stepDetails.js, section #step-N). Facts come only from soeGuide.js (test-guarded). Per-game state (train symbols, Keeper picker) lives on the Step details tab.
 */
const BASE = '/maps/shadows-of-evil';
const DETAILS = `${BASE}/step-details`;

const soeGuideSteps = [
  {
    id: 'rituals',
    title: 'Four district rituals',
    goal: 'Break the truck crate as the Beast and collect the Summoning Key as a human. Take each district item to its altar. Keep four Gateworms.',
    links: [{ to: DETAILS, section: 'step-1', label: 'Ritual items & train symbols' }],
  },
  {
    id: 'sword',
    title: 'Apothicon Sword',
    goal: 'In the Rift by the Mystery Box, shock your three train symbols in Beast Mode, then charge the egg at all four statues.',
    links: [{ to: DETAILS, section: 'step-2', label: 'Egg statues' }],
  },
  {
    id: 'pap',
    title: 'Open Pack-a-Punch',
    goal: 'Sword not needed here. Place four Gateworms on the Sacred Place pedestals and the Summoning Key on the table. Survive to open Pack-a-Punch.',
    links: [{ to: DETAILS, section: 'step-3', label: 'Gateworm pedestals' }],
  },
  {
    id: 'upgrade',
    title: 'Upgrade the sword',
    goal: 'Get your Arch-Ovum from your Keeper. Each player can finish one red-circle challenge per round and needs all four.',
    links: [{ to: DETAILS, section: 'step-4', label: 'Character Keepers' }],
  },
  {
    id: 'flag',
    title: 'The flag',
    goal: 'Use Nero’s book. Defend the Rift flag at two lightning spots until each chimes. Deliver it to the district altar. Do one district per round.',
    links: [{ to: DETAILS, section: 'step-5', label: 'Flag locations & recovery' }],
  },
  {
    id: 'shadowman',
    title: 'Defeat the Shadowman',
    goal: 'Activate the Keepers, shoot the Shadowman over the ritual table and use it to trap him. Solo, duo and trio runs finish here.',
    links: [{ to: DETAILS, section: 'step-6', label: 'Shadowman fight' }],
  },
  {
    id: 'finale',
    title: 'Four-player train finale',
    goal: 'Call the tram as a human, then shock the third station box as a Beast. The Junction player shocks all three Keepers after the worm vanishes.',
    links: [{ to: DETAILS, section: 'step-7', label: 'Tram assignments' }],
  },
];

export default soeGuideSteps;
