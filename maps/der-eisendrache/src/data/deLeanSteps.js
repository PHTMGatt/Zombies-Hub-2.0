/*
 * Der Eisendrache main guide, lean layout (Bryen, 2026-12-14, approved on Shadows): one scene and a few words per step, for
 * people who have played the map. Ids match deGuideSteps (Resume, Step details, old links). Every line is shortened from
 * Home's earlier cues, deGuide.ts, ritualScenes.ts and stepDetails.js; nothing new.
 */
import { bowLobbyRule } from './bowReferences';
import { pyramidTileRule } from './deGuide';
import { dragons } from './ritualScenes';
import { keeperTints } from './questRun';

const dragonSpots = { Courtyard: 'Above the lit Undercroft doorway, past Double Tap', 'Mission Control': 'Over the church fireplace near Speed Cola', Undercroft: 'Beside the pyramid, across from the workbench' };

const deLeanSteps = [
  { id: 'base-bow', label: 'Bow', title: 'Wrath of the Ancients', goal: 'One kill wakes each dragon. Feed it seven zombies, then take the bow from the Family Crypt.',
    list: dragons.map(({ name }) => [name, dragonSpots[name]]) },
  { id: 'upgrade-bow', label: 'Upgrade', title: 'Upgrade your bow', goal: bowLobbyRule },
  { id: 'gear', label: 'Gear', title: 'Gear up', goal: 'Activate the Death Ray once. Build a Ragnarok DG-4 for every player before the boss.' },
  { id: 'first-wisps', label: 'Wisps', title: 'First wisp cycle', goal: 'Prime all six teleporter prongs with base-bow shots. Shoot four active wisps with an upgraded bow in one round, then take the purple teleporter together.' },
  { id: 'past-lab-1', label: 'Past lab', title: 'Groph’s lab', goal: 'Write down the safe symbols, top to bottom. Take the blue canister and the small fuses.' },
  { id: 'death-ray-safe', label: 'Safe', title: 'Open the safe', goal: 'Fit the fuses. Set Protect and enter the code at Clock Tower this round. Take the key card, fit both coils and set Destroy.' },
  { id: 'simon-vril', label: 'Simon Says', title: 'Simon Says and Vril', goal: 'Solve both terminals until the console shuts down. Press the green Death Ray button, then grab the Vril Generator in the snow by the rocket debris.' },
  { id: 'second-wisps', label: 'Wisps 2', title: 'Second wisp cycle', goal: 'After the next-round growl, shoot four active wisps again. In the past, use the key card by the Kronorium and take the Keeper Stone.' },
  { id: 'keeper-ritual', label: 'Ritual', title: 'Keeper ritual', goal: 'Place Vril under the crypt knight. Follow the Keeper to four circles and fire the bow that matches the screen tint. Slot the stone at Double Tap.',
    list: keeperTints.map(({ k, v }) => [k, v + ' bow']) },
  { id: 'mpd-prep', label: 'MPD', title: 'Into the MPD', goal: 'Fit the canister in the empty MPD corner. Refill and repair first: planting starts the fight. ' + pyramidTileRule },
  { id: 'keeper-boss', label: 'Boss', title: 'The Keeper', goal: 'Plant a Ragnarok in the ground orb, hit the open chest, recharge on Panzers. Three damage phases.' },
  { id: 'ending', label: 'Ending', title: 'Summoning Key', goal: 'Use the blue MPD interface twice, then carry the key to the Clock Tower terminal.' },
];

export default deLeanSteps;
