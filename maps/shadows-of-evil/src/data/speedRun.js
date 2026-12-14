import { stepOrigin } from '../../../../shared/guide/stepLinks';
import questSteps from './soeGuideSteps';

// Freckleston's solo Megas tutorial and the board snapshot in docs/sources/shadows-of-evil-speedrun.md.
export const soloStages = [
  {
    marker: 'R1–2', label: 'Ritual', title: 'Junction ritual',
    action: 'As the Beast, open the truck for the Summoning Key and shock the crane meter for the pen. Cross into Canals to read the symbol and open the badge crate and Rift door.',
    cue: 'Take the key and pen. Start Nero’s ritual, then use the Reign Drops and Nukes to advance the rounds.',
  },
  {
    marker: 'R3', label: 'Symbols', title: 'Read the other two symbols',
    action: 'Open the Black Lace as the Beast. Use the Footlight roof for its symbol, then set up Waterfront’s belt and portal. Read the Waterfront symbol from the roof or stone ledge.',
    cue: 'Enter the Rift from Waterfront. Shock the three matching symbols and break the statue crate. Take your egg and charge it at the Rift statue.',
  },
  {
    marker: 'R4–5', label: 'Eggs', title: 'Pair eggs with district rituals',
    action: 'At Footlight, charge the egg near the alley wall and finish round four during the ritual. At Canals, place the egg behind the Ruby Rabbit stairs before starting the ritual. Nearby Keeper kills can charge it.',
    cue: 'Finish the last egg in Waterfront and take the gym’s Gateworm. Hold round five while you place the four Gateworms, open Pack-a-Punch and claim your sword.',
  },
  {
    marker: 'R5–8', label: 'Circles', title: 'One Arch-Ovum circle per round',
    action: 'Take the Arch-Ovum from Nero’s Keeper. Clear Junction on round five, Canals on six, Footlight on seven and Waterfront on eight. Finish your circle before advancing.',
    cue: 'Return to Nero’s Keeper for the upgraded sword. Use the book on the floor, then collect the flag beside Widow’s Wine in the Rift.',
  },
  {
    marker: 'Flag', label: 'Flag', title: 'Start in Junction, finish in Waterfront',
    action: 'Defend both lightning spots until each one chimes, then deliver the flag to the district’s ritual table. Run one district per round. After Junction, take Canals on a meatball round or Footlight on a zombie round. Do the remaining district next.',
    cue: 'Leave Waterfront for last. In this route, using Anywhere But Here after the final Keeper turns red takes you to the boss arena.',
  },
  {
    marker: 'Finish', label: 'Boss', title: 'Capture the Shadowman',
    action: 'Activate one Keeper. From behind the table, face Pack-a-Punch and fire until the Shadowman is above the table. Put away a Death Machine before using the table to trap him.',
    cue: 'Stop the solo Easter Egg timer when the Shadowman fight ends. Duos and trios share this endpoint.',
  },
];

export const crewStages = [
  {
    marker: 'Rituals', label: 'Rituals', title: 'Open the four ritual rooms',
    action: 'Take the Summoning Key and finish the rituals in Junction, Canals, Waterfront and Footlight. Bring all four Gateworms to the Sacred Place to open Pack-a-Punch.',
    cue: 'Record the three symbols for this game. Each player needs their own egg. The same statue can charge everyone’s eggs together.',
  },
  {
    marker: 'Swords', label: 'Swords', title: 'Bring back four upgraded swords',
    action: 'Charge each egg in the Rift and the three outer districts. Claim the swords, then have each player collect their Arch-Ovum from their own character’s Keeper.',
    cue: 'Each player can clear one circle per round. Finish one player’s Margwas before starting the next player’s circle. Each player trades their egg at their Keeper. Once everyone has upgraded, use the book in Nero’s room.',
  },
  {
    marker: 'Flag', label: 'Flag', title: 'Protect the carrier through four deliveries',
    action: 'Use the book, take the flag from the Rift and cover it at two lightning spots per district. Move after each chime and carry the charged flag to the local ritual table.',
    cue: 'A delivery completes one district for the round. If the flag breaks, back away from its spawn so the carrier can collect it in the Rift and retry.',
  },
  {
    marker: 'Boss', label: 'Boss', title: 'Capture the Shadowman together',
    action: 'Activate the four Keepers in the Sacred Place. Shoot the Shadowman until he reaches the table and interact to trap him. Put away any Death Machine before the interaction.',
    cue: 'Keep the four-player Easter Egg timer running. The giant Gateworm in Junction signals the tram finale.',
  },
  {
    marker: 'Tram', label: 'Tram', title: 'Call the tram and keep three rails blue',
    action: 'Kill purple Margwas to relight Beast pedestals and cleanse at white wisps. Send one player to each station and the fourth to Junction. The two non-callers shock their station boxes.',
    cue: 'The Canals caller stays human to call the tram, steps off, then enters Beast Mode to shock the Canals box. All three stations need blue rails.',
  },
  {
    marker: 'Finish', label: 'Finish', title: 'Wait for the Gateworm to disappear',
    action: 'The Junction player waits in Beast Mode. After the tram removes the Gateworm, shock all three Keepers. If the worm returns, recharge the stations and call the tram again.',
    cue: 'Stop the four-player Easter Egg timer as the ending cutscene begins.',
  },
];

export function readRun(params) {
  const crew = params.get('crew') === '4';
  const stages = crew ? crewStages : soloStages;
  const split = Number(params.get('split'));
  const current = Number.isInteger(split) && split >= 1 && split <= stages.length ? split - 1 : 0;
  const query = new URLSearchParams();
  if (crew) query.set('crew', '4');
  if (current > 0) query.set('split', String(current + 1));
  const origin = stepOrigin(params, questSteps);
  if (origin) query.set('from', origin.step.id);
  return { crew, stages, current, query };
}

export function returnToRun(search) {
  const params = new URLSearchParams(search);
  if (params.get('from') !== 'speed-run' && params.get('via') !== 'speed-run') return null;
  const { crew, current, query } = readRun(params);
  return {
    to: { pathname: '/maps/shadows-of-evil/speed-run', search: query.toString(), hash: '#soe-route-title' },
    label: 'Back to ' + (crew ? 'four-player' : 'solo') + ' split ' + (current + 1),
  };
}

// Times are leaderboard entries, not route targets. Record IDs link to their verification pages.
export const boards = [
  { label: 'Easter Egg · Megas', rule: 'Power Vacuum, Round Robbin’ and Flavour Hexed are banned in this category.', records: [
    ['19:26.35', 'y44l00ky'], ['19:52.40', 'ydpok8jy'], ['19:58.25', 'ywo5l10m'], ['20:35.60', 'yjrrxeoz'],
  ] },
  { label: 'Easter Egg · Classics', rule: 'Equip only Classic GobbleGums and use at least one during the run.', records: [
    ['22:17.25', 'zg1qj1nz'], ['22:59.00', 'm7j7dvem'], ['23:03.60', 'yjrpld3z'], ['1:14:23', 'yw35nk0m'],
  ] },
  { label: 'Easter Egg · No Gums', rule: 'Use no GobbleGums at any point during the run.', records: [
    ['22:25.25', 'zqne1orz'], ['23:14.15', 'ywokqo0m'], ['27:38.20', 'mrw8llgy'], ['1:04:47.73', 'yj3vl0oz'],
  ] },
  { label: 'Any% EE · Megas', rule: 'Round skips, glitches and the normally banned Mega gums are allowed. Mods and patches remain banned. The snapshot has Megas entries only for Any% EE.', records: [
    ['18:29.85', 'ydp1vp0y'], ['16:01.70', 'y6w8k7pz'], ['15:15.25', 'z107wd9m'], ['16:27.32', 'm7vlgdem'],
  ] },
];

export const speedSources = {
  tutorial: 'https://www.youtube.com/watch?v=_KblXMlhddU',
  canals: 'https://docs.google.com/document/d/1ApN4ZICatufv0JJ8SWZp564-Sb14J1-cDsFwINJZsZs/edit',
  rules: 'https://www.speedrun.com/bo3zombies',
};

/**
 * Which tab is lit: 'page' on the tab's own address; on Step details, 'true' for the tab the player came from
 * (Speed Run when the address remembers a run, otherwise Main guide), so that page is never without a lit tab.
 */
export function soeTabCurrent(tab, pathname, search = '') {
  const page = pathname.toLowerCase().replace(/\/+$/, '').slice('/maps/shadows-of-evil'.length); // the pages load in any letter case
  if (page === { main: '', sword: '/sword', speed: '/speed-run' }[tab]) return 'page';
  if (page !== '/step-details') return undefined;
  return (returnToRun(search) ? 'speed' : 'main') === tab ? 'true' : undefined;
}
