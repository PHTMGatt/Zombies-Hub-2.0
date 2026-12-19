import { stepOrigin } from '../../../../shared/guide/stepLinks';
import questSteps from './soeGuideSteps';

// The Speed Run tab, for people who know the map (Bryen, 2026-12-14): one step per stretch of rounds, a few words each.
// Facts from Freckleston's solo Megas tutorial, the beast-mode clips in symbols.js and the board snapshot below.
// `list` rows are [place, what]; `record` is [time, run id] from `boards`.
const run = (time, id) => [time, id];

export const soloStages = [
  { id: 'setup', label: 'Setup', title: 'Setup', goal: 'Play as Nero. His Keeper shares a room with the flag book.',
    list: [['Gums', 'Reign Drops, Nukes, Wall Power, Perkaholic, Anywhere But Here'], ['Gun', 'KRM, no laser sight']] },
  { id: 'open', label: 'Rounds 1–3', title: 'Open it up, no train', goal: 'Four Beast Modes back to back, about 25 seconds each. Start Nero’s ritual, then Reign Drops and Nukes.',
    clips: true, // each row gets its beast-mode clip from symbols.js (which imports this file, so it is joined on the page)
    list: [['Junction & Canals', 'Key, pen, Canals symbol, Rift door'], ['Waterfront', 'Belt, symbol from the roof'], ['Footlight', 'Ritual door, symbol from the roof'], ['The Rift', 'Shock your three, take the egg']] },
  { id: 'eggs', label: 'Rounds 4–5', title: 'Eggs and sword', goal: 'Charge the egg during each district ritual. Place the four Gateworms, open Pack-a-Punch and take your sword.' },
  { id: 'circles', label: 'Rounds 5–8', title: 'Red circles', goal: 'Arch-Ovum from Nero’s Keeper. One circle a round, then back to the Keeper.',
    list: [['Round 5', 'Junction'], ['Round 6', 'Canals'], ['Round 7', 'Footlight'], ['Round 8', 'Waterfront']] },
  { id: 'flag', label: 'Flag', title: 'The flag', goal: 'Use the book, grab the flag. One district a round: Junction first, Waterfront last. After the last Keeper turns red, Anywhere But Here takes you to the boss.' },
  { id: 'boss', label: 'Boss', title: 'Shadowman', goal: 'One Keeper. Shoot him over the table and trap him. Death Machine away first. The clock stops when the fight ends.',
    record: run('19:26.35', 'y44l00ky') },
];

export const crewStages = [
  { id: 'rituals', label: 'Rituals', title: 'Rituals', goal: 'All four rituals, four Gateworms, Pack-a-Punch. Note this game’s three symbols.' },
  { id: 'swords', label: 'Swords', title: 'Four swords', goal: 'Everyone charges their own egg; one statue can charge them all together. Each player upgrades at their own Keeper, one circle a round.' },
  { id: 'flag', label: 'Flag', title: 'The flag', goal: 'Cover the carrier at two spots a district, one district a round. Broken flag? Grab it again in the Rift.' },
  { id: 'boss', label: 'Boss', title: 'Shadowman', goal: 'Four Keepers. Shoot him over the table and trap him. Keep the clock running.' },
  { id: 'tram', label: 'Tram', title: 'Tram finale', goal: 'One player per post. The clock stops when the cutscene starts.',
    list: [['Canals', 'Call the tram as a human, then shock the box'], ['Waterfront', 'Keep the box shocked'], ['Footlight', 'Keep the box shocked'], ['Junction', 'Worm gone? Shock all three Keepers']],
    record: run('20:35.60', 'yjrrxeoz') },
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
    to: { pathname: '/maps/shadows-of-evil/speed-run', search: query.toString(), hash: '' },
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
