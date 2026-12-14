import { speedSources } from './speedRun';

// The nine sword symbols, clockwise from the lower left of the Rift wall, traced from the wall photo at
// codzombiesguides.com/main-quests/black-ops-3/shadows-of-evil. x and y place each one on the wall, in percent.
const arrow = c => `M5 ${c - 13}L55 ${c}L5 ${c + 13}L18 ${c}Z`;
const fork = c => `M5 ${c - 13}V${c + 13}L19 ${c}ZM19 ${c - 12}V${c + 12}L34 ${c}ZM34 ${c}H55`;
const smallFork = c => `M5 ${c - 12}V${c + 12}L20 ${c}ZM20 ${c}H45`;
const arm = 'M30 30L19 5L30 12L41 5Z';

export const symbols = [
  { id: '1', name: 'Cross', cross: arm, height: 60, x: 10, y: 82 },
  { id: '2', name: 'One arrow', path: arrow(30), height: 60, x: 9, y: 59 },
  { id: '3', name: 'One fork', path: fork(30), height: 60, x: 13, y: 36 },
  { id: '4', name: 'Arrow over fork', path: arrow(16) + fork(44), height: 60, x: 28, y: 18 },
  { id: '5', name: 'Two forks', path: fork(16) + fork(44), height: 60, x: 50, y: 11 },
  { id: '6', name: 'Fork, arrow, fork', path: fork(15) + arrow(43) + fork(71), height: 86, x: 72, y: 18 },
  { id: '7', name: 'Two arrows', path: arrow(16) + arrow(44), height: 60, x: 87, y: 36 },
  { id: '8', name: 'Arrow, short fork, arrow', path: arrow(15) + smallFork(43) + arrow(71), height: 86, x: 91, y: 59 },
  { id: '9', name: 'Arrow, long fork, arrow', path: arrow(15) + fork(43) + arrow(71), height: 86, x: 90, y: 83 },
];

const videoId = new URL(speedSources.tutorial).searchParams.get('v');
const clip = (time, label) => {
  const [minutes, seconds] = time.split(':').map(Number);
  const start = minutes * 60 + seconds;
  return { time, label, videoId, seconds: start, href: speedSources.tutorial + '&t=' + start + 's' };
};

// Freckleston's tutorial reads all three without the tram.
export const skips = [
  { name: 'Canals', how: 'As the Beast, stop on the Canals ledge and look at the red window. Jump for a clearer view.', clip: clip('2:36', 'Canals symbol') },
  { name: 'Footlight', how: 'Grapple up, walk along the wire and jump from its middle onto the roof.', clip: clip('4:45', 'Footlight symbol') },
  { name: 'Waterfront', how: 'Knock the belt down, then look from the roof or jump on the stone ledge.', clip: clip('5:52', 'Waterfront symbol') },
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

export const beastRuns = [
  { title: 'Junction into Canals', when: 'Round 1', steps: [
    ['1:53', 'Shock the power box by the first gate'],
    ['2:16', 'Smash the truck crate for the Summoning Key'],
    ['2:19', 'Shock the crane box for the pen'],
    ['2:25', 'Jump the railing into Canals'],
    ['2:36', 'Read the Canals symbol', true],
    ['3:12', 'Smash the badge crate and the Rift door'],
    ['3:18', 'Shock the box at the far end'],
  ] },
  { title: 'Footlight', when: 'Round 3', steps: [
    ['4:36', 'Open the ritual door'],
    ['4:38', 'Grapple out and take the wire to the roof'],
    ['5:20', 'Read the Footlight symbol', true],
  ] },
  { title: 'Waterfront', when: 'Round 3', steps: [
    ['5:41', 'Shock the power box'],
    ['5:45', 'Smash the Rift door'],
    ['5:52', 'Knock the belt down'],
    ['5:58', 'Read the Waterfront symbol', true],
  ] },
].map(run => ({ ...run, steps: run.steps.map(([time, text, symbol]) => ({ ...clip(time, text), symbol })) }));
