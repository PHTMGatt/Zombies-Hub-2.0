import { speedSources } from './speedRun';

// The nine sword symbols, clockwise from the lower left of the Rift wall, traced from the wall photo at
// codzombiesguides.com/main-quests/black-ops-3/shadows-of-evil. x and y place each one on the wall, in percent.
const arrow = c => `M5 ${c - 13}L55 ${c}L5 ${c + 13}L18 ${c}Z`;
const fork = c => `M5 ${c - 13}V${c + 13}L19 ${c}ZM19 ${c - 12}V${c + 12}L34 ${c}ZM34 ${c}H55`;
const smallFork = c => `M5 ${c - 12}V${c + 12}L20 ${c}ZM20 ${c}H45`;
const arm = 'M30 30L19 5L30 12L41 5Z';

export const symbols = [
  { id: '1', name: 'Cross', cross: arm, height: 60, x: 10, y: 66 },
  { id: '2', name: 'One arrow', path: arrow(30), height: 60, x: 10, y: 48 },
  { id: '3', name: 'One fork', path: fork(30), height: 60, x: 15, y: 30 },
  { id: '4', name: 'Arrow over fork', path: arrow(16) + fork(44), height: 60, x: 30, y: 16 },
  { id: '5', name: 'Two forks', path: fork(16) + fork(44), height: 60, x: 50, y: 11 },
  { id: '6', name: 'Fork, arrow, fork', path: fork(15) + arrow(43) + fork(71), height: 86, x: 70, y: 16 },
  { id: '7', name: 'Two arrows', path: arrow(16) + arrow(44), height: 60, x: 85, y: 30 },
  { id: '8', name: 'Arrow, short fork, arrow', path: arrow(15) + smallFork(43) + arrow(71), height: 86, x: 90, y: 48 },
  { id: '9', name: 'Arrow, long fork, arrow', path: arrow(15) + fork(43) + arrow(71), height: 86, x: 90, y: 66 },
];

const clip = (time, label, videoId = 'zvFchLlilS4') => {
  const [minutes, seconds] = time.split(':').map(Number);
  const start = minutes * 60 + seconds;
  return { time, label, videoId, seconds: start, href: 'https://www.youtube.com/watch?v=' + videoId + '&t=' + start + 's' };
};
const tutorial = new URL(speedSources.tutorial).searchParams.get('v');

// Freckleston's two videos read all three without the tram: a short one, and a longer walk-through.
export const skips = [
  { name: 'Canals', how: 'As the Beast, stop on the Canals ledge and look at the red window. Jump for a clearer view.', clip: clip('1:43', 'Canals symbol'), slow: clip('2:36', 'Canals symbol, slower', tutorial) },
  { name: 'Footlight', how: 'Grapple up, walk along the wire and jump from its middle onto the roof.', clip: clip('1:16', 'Footlight symbol'), slow: clip('4:29', 'Footlight symbol, slower', tutorial) },
  { name: 'Waterfront', how: 'Knock the belt down, then look from the roof or jump on the stone ledge.', clip: clip('1:30', 'Waterfront symbol'), slow: clip('5:36', 'Waterfront symbol, slower', tutorial) },
];

// Ride the train (Bryen, 2026-12-19: it must carry every tram fact, in the form "start at X, set the tram toward Y,
// look out ..."). Two routes from docs/sources/shadows-of-evil.md (S1/S3 and the video route); the guide keeps both.
// The Bootlegger wall-buy is the anchor where the sources give one. The left/right on the window lines are the
// sources' own words: they are not yet mapped to the station side or the far side (flagged to Bryen, 2026-12-19).
export const rides = [
  { name: 'Waterfront first', legs: [
    ['Ride 1', 'Start at Waterfront, set the tram toward Footlight District. Symbols 1 and 2: look out the windows facing away from the Bootlegger wall-buy.'],
    ['Ride 2', 'Start at Footlight, set the tram toward Canals. Symbol 3: Bootlegger side, as you near the Canals station.'],
  ] },
  { name: 'Canals first', legs: [
    ['Ride 1', 'Start at Canals, set the tram toward Waterfront. Two symbols: one just after leaving, one nearing Waterfront.'],
    ['Ride 2', 'Start at Waterfront, set the tram toward Footlight District. The third, on the right.'],
  ] },
];

// The red-lit windows, by the station you leave from. Always shown under the routes.
export const rideWindows = [
  ['Leaving Waterfront', 'Just past the shack on the overpass: top-right window of the square building (right side).'],
  ['Leaving Footlight', 'After the Peep Show, Rooster’s Pipe and Celeste’s signs (left side).'],
  ['Leaving Canals', 'After the Devil-O Donuts and Hotel signs (left side).'],
];
export const rideTips = 'Symbols change every game. The tram has a cooldown between rides; you can change its destination from inside. Solo, pause to write them down.';

export const statues = [
  ['Rift', 'Across from the egg statue'],
  ['Footlight', 'The alley, under the perk spawn'],
  ['Waterfront', 'The ruined building past the perk. Shock its stairs first'],
  ['Canals', 'Behind the Ruby Rabbit front stairs'],
];

// One unbroken run in Freckleston's short video: four Beast Modes, about 90 seconds.
export const beastRuns = [
  { title: 'Junction and Canals', clip: clip('1:49', 'Junction and Canals'), steps: [
    ['Shock the power box by the first gate'], ['Smash the truck crate for the Summoning Key'], ['Shock the crane box for the pen'],
    ['Jump the railing into Canals'], ['Read the Canals symbol', true], ['Smash the badge crate and the Rift door'], ['Shock the box at the far end'],
  ] },
  { title: 'Waterfront', clip: clip('2:15', 'Waterfront'), steps: [
    ['Shock the power box'], ['Smash the Rift door'], ['Grapple up and knock the belt down'], ['Read the Waterfront symbol from the roof', true],
  ] },
  { title: 'Footlight', clip: clip('2:34', 'Footlight'), steps: [
    ['Open the ritual door'], ['Grapple up and take the wire to the roof'], ['Read the Footlight symbol on the way down', true],
  ] },
  { title: 'The Rift', clip: clip('2:58', 'The Rift'), steps: [
    ['Shock your three symbols on the wall', true], ['Smash the statue box'], ['Go up the stairs and shock the box at the top'],
  ] },
];
