import courtyardDragon from '../assets/armory/courtyard-dragon.webp';
import churchDragon from '../assets/armory/church-dragon.webp';
import pyramidDragon from '../assets/armory/undercroft-dragon.webp';
import tower from '../assets/armory/storm-bow-clock-tower-bonfire.webp';
import krm from '../assets/armory/storm-bow-krm-wall-buy-bonfire.webp';
import rocket from '../assets/armory/storm-bow-rocket-pad-bonfire.webp';
import bastionRing from '../assets/armory/fire-bow-glowing-circle-near-death-ray.webp';
import towerRing from '../assets/armory/fire-bow-glowing-circle-near-clock-tower.webp';
import bridgeRing from '../assets/armory/fire-bow-glowing-circle-near-double-tap.webp';
import churchHearth from '../assets/armory/church-fireplace.webp';
import supplyHearth from '../assets/armory/supply-room-fireplace.webp';
import samanthaHearth from '../assets/armory/samantha-room-fireplace.webp';
import throne from '../assets/armory/wolf-king-1.webp';
import horse from '../assets/armory/wolf-king-2.webp';
import castle from '../assets/armory/wolf-king-3.webp';
import king from '../assets/armory/wolf-king-4.webp';
import mule from '../assets/armory/void-bow-broken-wall-skull.webp';
import tap from '../assets/armory/void-bow-double-tap-skull.webp';
import chest from '../assets/armory/void-bow-samantha-toy-chest-skull.webp';
import sill from '../assets/armory/void-bow-church-windowsill-skull.webp';
import sink from '../assets/armory/void-bow-teleporter-room-skull.webp';
import truck from '../assets/armory/void-bow-rocket-test-site-skull.webp';
import { fireCircles, wolfPaintings } from './bowReferences';

// Center and extent of each carving, in percentages of its original room frame.
export const dragons = [
  { image: courtyardDragon, name: 'Courtyard', clue: 'Above the lit doorway to the Undercroft, past Double Tap.', frame: { x: 50.4, y: 38.5, width: 9.3, height: 18.2 } },
  { image: churchDragon, name: 'Mission Control', clue: 'Over the church fireplace near Speed Cola.', frame: { x: 52.4, y: 43.3, width: 10.5, height: 21.7 } },
  { image: pyramidDragon, name: 'Undercroft', clue: 'On the wall beside the pyramid, across from the workbench.', frame: { x: 53.1, y: 43.2, width: 8.6, height: 23.6 } },
];

// Percent coordinates center the detail view on the green ring in the credited room frame.
export const bonfires = [
  {
    image: tower, height: 541, centerX: 53.4, centerY: 50,
    post: 'Clock Tower',
    target: 'Castle rampart',
    line: 'Look left from outside the Clock Tower toward the turret.',
    urn: 'Under the Clock Tower stairs.',
  },
  {
    image: krm, height: 542, centerX: 52.2, centerY: 49.9,
    post: 'Double Tap',
    target: 'Mountain ridge',
    line: 'Stand at the KRM wall buy. Aim over the parapet at the distant ridge.',
    urn: 'At the workbench above Double Tap.',
  },
  {
    image: rocket, height: 544, centerX: 52.6, centerY: 48.5,
    post: 'Rocket Test',
    target: 'Rock face',
    line: 'From the rocket platform, look to the right of the rocket at the snowy cliff.',
    urn: 'In the tunnel leading to the rocket.',
  },
];

const ringImages = [bastionRing, towerRing, bridgeRing];
const hearthImages = [churchHearth, supplyHearth, samanthaHearth];
export const firePaths = fireCircles.map((path, i) => ({
  ...path,
  ring: ringImages[i],
  hearth: hearthImages[i],
}));

export const paintings = [
  { title: 'The throne', image: throne, width: 232, height: 375 },
  { title: 'The rider', image: horse, width: 232, height: 375 },
  { title: 'The siege', image: castle, width: 217, height: 375 },
  { title: 'The fallen king', image: king, width: 300, height: 300 },
].map((painting, i) => ({ ...painting, clue: wolfPaintings[i] }));
export const paintingRooms = ['Trophy Room', 'Clock Tower', 'Church balcony', 'Hall by Samantha’s room'];

export const skulls = [
  { image: mule, x: 56, y: 48, name: 'Mule Kick', clue: 'From spawn, pass the L-CAR wall buy. Before the perk room, look beneath the lantern to the left of the body on the broken wall.' },
  { image: tap, x: 58, y: 49, name: 'Double Tap', clue: 'Check the wall immediately right of Double Tap.' },
  { image: chest, x: 60, y: 50, name: 'Samantha’s room', clue: 'Look inside the open toy chest.' },
  {
    image: sill, x: 52, y: 48,
    name: 'Church windowsill',
    clue: 'Check the Upper Courtyard windowsill before the church, past the Vesper wall buy.',
  },
  { image: sink, x: 40, y: 51, name: 'Teleporter', clue: 'Look in the sink to the right of the teleporter.' },
  { image: truck, x: 61, y: 55, name: 'Rocket Test', clue: 'Check the truck bed left of the Trip Mines wall buy.' },
];
