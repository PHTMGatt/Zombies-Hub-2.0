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

export const rides = [
  { name: 'Leaving Canals', how: 'Left side, after the Devil-O Donuts and Hotel signs.' },
  { name: 'Leaving Footlight', how: 'Left side, after Peep Show, Rooster’s Pipe and Celeste’s.' },
  { name: 'Leaving Waterfront', how: 'Right side, just past the shack on the overpass. Top-right window of the square building.' },
];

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
