/*
 * My Brother's Keeper "Step details" tab (one anchored section per step: #step-1, #step-2, ...). Holds everything the flat main guide
 * (deGuideSteps.jsx) no longer shows: the fuller goal, warnings, how-to lines, task lines (now a plain checklist), tips and
 * reference lists. Same step ids and order. Moved here 2026-11-16 (Bryen flat main-guide spec); no fact was dropped.
 */
import React from 'react';
import SafeCodeNote from '../components/SafeCodeNote';
import { deGuide } from './deGuide';
import { bowGuides } from './bowGuides';
import { altarRule, fireCircles, wolfPaintings } from './bowReferences';

/*
 * My Brother's Keeper as guide steps. Facts come from the existing Der Eisendrache data (deGuide.ts
 * phases, bowGuides.ts, the wisp / gear / boss pages, and the Fire Bow video notes); this file only
 * reorganises them into what / quick reference / how / problems.
 */
const BASE = '/maps/der-eisendrache';

const TONE = {
  base: '#d8edff',
  storm: '#59bfff',
  fire: '#ff9853',
  wolf: '#79dcca',
  void: '#b58cff',
};

const seconds = (time) => time.split(':').reduce((total, part) => total * 60 + Number(part), 0);
const video = (time, label = 'Watch this section') => ({
  url: `https://www.youtube.com/watch?v=${deGuide.videoId}&t=${seconds(time)}s`,
  label,
});

const phase = (id) => deGuide.phases.find((item) => item.id === id);
const howFrom = (id, titles) =>
  phase(id).steps.filter((step) => !titles || titles.includes(step.title)).map((step) => `${step.title}: ${step.detail}`);

const stepTitles = (bow) => bowGuides[bow].steps.map((step) => step.title);

const wispObjects = [
  'Spawn / Quick Revive — phone on the table',
  'Spawn → Double Tap — back tire of the wrecked car',
  'Above Double Tap — cabinet / box',
  'Samantha / Richtofen rooms — globe',
  'Power Room — phone',
  'Mission Control — clock near the dragon',
  'Lower Mission Control — radio / machinery',
  'Courtyard → Clock Tower route — clock upstairs',
];

const deGuideSteps = [
  {
    id: 'base-bow',
    title: 'Wrath of the Ancients',
    goal: 'Feed all three dragons, then take the base bow from the Family Crypt.',
    refs: [
      { type: 'chips', label: 'Dragon mounts · feed until they crumble', items: ['Courtyard — above the Double Tap tunnel', 'Mission Control — fireplace by Speed Cola', 'Undercroft — Pyramid'] },
      { type: 'facts', items: [{ k: 'Bow', v: 'Family Crypt / Knight’s Tomb, above the Undercroft' }] },
    ],
    checklist: ['Courtyard dragon', 'Mission Control dragon', 'Undercroft dragon', 'Bow collected'],
    how: bowGuides.base.steps.map((step) => `${step.title}: ${step.detail}`),
    problems: [...bowGuides.base.tips, bowGuides.base.warning],
    video: { url: 'https://www.youtube.com/watch?v=FxpIlV5dN1g&t=304s', label: 'Watch the dragon feeding · SBZ vSylent' },
  },
  {
    id: 'upgrade-bow',
    title: 'Upgrade your bow',
    goal: 'Ranked / online: one upgraded bow per player. Local / offline or unranked: all four bows.',
    refs: [
      {
        type: 'tabs',
        label: 'Bow',
        tabs: [
          {
            id: 'storm', label: 'Storm', tone: TONE.storm,
            problems: bowGuides.storm.tips,
            links: [{ to: `${BASE}/bows/electric`, label: 'Storm Bow page', tone: TONE.storm }],
            refs: [
              { type: 'facts', items: [{ k: 'Start', v: bowGuides.storm.start }, { k: 'Difficulty', v: bowGuides.storm.difficulty }] },
              { type: 'chips', label: 'Bonfires (charged shots)', items: ['Cliff at the Rocket Platform', 'Outside the Clock Tower', 'Mountain near Rocket Test'] },
              { type: 'chips', label: 'Urns (souls)', items: ['Under the Clock Tower stairs', 'Above Double Tap by the workbench', 'Rocket tunnel'] },
              { type: 'list', items: stepTitles('storm') },
            ],
          },
          {
            id: 'fire', label: 'Fire', tone: TONE.fire,
            problems: bowGuides.fire.tips.slice(1),
            links: [{ to: `${BASE}/bows/fire`, label: 'Fire Bow page', tone: TONE.fire }],
            refs: [
              { type: 'facts', items: [{ k: 'Start', v: bowGuides.fire.start }, { k: 'Difficulty', v: bowGuides.fire.difficulty }] },
              { type: 'facts', label: 'Circle → Wundersphere to use', items: fireCircles.map(({ circle, sphere }) => ({ k: circle, v: sphere, tone: TONE.fire })) },
              { type: 'facts', label: 'Lit circle → fireplace', items: fireCircles.map(({ circle, fireplace }) => ({ k: circle, v: fireplace, tone: TONE.fire })) },
              { type: 'warning', text: 'Four shots total to land the rock in the fireplace.' },
              { type: 'list', items: stepTitles('fire') },
            ],
          },
          {
            id: 'wolf', label: 'Wolf', tone: TONE.wolf,
            problems: bowGuides.wolf.tips,
            links: [{ to: `${BASE}/bows/wolf`, label: 'Wolf Bow page', tone: TONE.wolf }],
            refs: [
              { type: 'facts', items: [{ k: 'Start', v: bowGuides.wolf.start }, { k: 'Difficulty', v: bowGuides.wolf.difficulty }] },
              { type: 'sequence', label: 'Painting order (positions vary, order doesn’t)', items: wolfPaintings },
              // 2026-12-07, docs/sources/der-eisendrache.md (Missing from the guide)
              { type: 'chips', label: 'Wolf dig sites · about 10 kills each', items: ['Upper Courtyard', 'Outside spawn before the Gate Trap', 'Undercroft by the Pack-a-Punch spot'] },
              { type: 'list', items: stepTitles('wolf').slice(1) },
            ],
          },
          {
            id: 'void', label: 'Void', tone: TONE.void,
            problems: bowGuides.void.tips,
            links: [{ to: `${BASE}/bows/void`, label: 'Void Bow page', tone: TONE.void }],
            refs: [
              { type: 'facts', items: [{ k: 'Start', v: bowGuides.void.start }, { k: 'Difficulty', v: bowGuides.void.difficulty }] },
              { type: 'chips', label: '6 skulls', items: ['Mule Kick side', 'Double Tap side', 'Samantha’s room', 'Upper Courtyard windowsill, before the church', 'Teleporter-room sink', 'Truck bed at Rocket Test'] },
              { type: 'facts', items: [{ k: 'Success cue', v: '“That is my name.”' }] },
              { type: 'list', items: stepTitles('void') },
            ],
          },
        ],
      },
    ],
    checklist: ['Storm', 'Fire', 'Wolf', 'Void'],
    how: [
      'Every path ends the same way: place the reforged arrow in that bow’s altar around the Pyramid, feed it zombie souls, insert the Wrath of the Ancients, and collect the upgraded bow.',
      'Finish the required upgrade before starting the wisp cycle — the wisps are shot with an upgraded bow.',
    ],
    // Troubleshooting and the bow page link follow the selected tab (tab.problems / tab.links).
    problems: ['Only tick the bows you need; mark the step done when your lobby’s requirement is met.',
      // 2026-12-07, docs/sources/der-eisendrache.md (Missing from the guide)
      altarRule],
    video: video('00:48', 'Watch the Storm Bow route'),
  },
  {
    id: 'gear',
    title: 'Gear up: Shield + Ragnaroks',
    goal: 'Build as you go — every player needs a Ragnarok DG-4 before the boss.',
    critical: ['Activate the Death Ray at least once before the quest reaches the fuse and safe sequence.'],
    refs: [
      { type: 'facts', label: 'Ragnarok DG-4 parts', items: [
        { k: 'Panzer', v: 'First Panzersoldat drop. If it vanishes, collect it from the next Panzer' },
        { k: 'Death Ray', v: 'After the Death Ray stops, spot the part and take the Wundersphere outside the church or above Double Tap' },
        { k: 'Rocket Test', v: 'Pull the stair lever when it turns green, survive in the bunker, then pull the switch beside the teleporter when all three lights are green' },
      ] },
      { type: 'chips', label: 'Shield · one part per zone', items: ['Lower Courtyard / Gate Trap', 'Clock Tower / Mission Control', 'Undercroft — anti-gravity'] },
      { type: 'facts', items: [{ k: 'Workbench', v: 'Church · Gatehouse above Double Tap · Undercroft' }] },
    ],
    checklist: ['Rocket Shield', 'Panzer part', 'Death Ray part', 'Rocket Test part', 'Ragnaroks built'],
    how: [
      'Ragnarok parts: kill the first Panzersoldat; after the Death Ray stops, use the Wundersphere outside the church or above Double Tap to intercept the airborne part; during a Rocket Test, pull the stair lever when it turns green, survive in the bunker, then pull the switch beside the teleporter when all three lights turn green.',
      'Build the Ragnaroks at a workbench. Every player needs one before the boss-entry tiles.',
      'Shield parts sit in three zones (Lower Courtyard / Gate Trap, Clock Tower / Mission Control, Undercroft anti-gravity). Build it early.',
      'Stand on all four Pyramid floor plates so anti-gravity cycles become available, and move the three Pack-a-Punch teleporter pieces into position early.',
    ],
    video: video('04:22', 'Watch the Ragnarok parts'),
  },
  {
    id: 'first-wisps',
    title: 'First wisp cycle',
    goal: 'Prime the teleporter, hit four wisps, travel to the past together.',
    critical: [phase('first-wisps').warning],
    refs: [
      { type: 'sequence', items: ['Base bow → 6 prongs', 'Upgraded bow → 4 wisps', 'Purple teleporter · everyone'] },
      { type: 'list', label: '8 possible wisp objects', items: wispObjects },
      // 2026-12-07, docs/sources/der-eisendrache.md (Missing from the guide)
      { type: 'facts', label: 'Wisp rules', items: [
        { k: 'Timer (SBZ)', v: 'About two minutes per wisp; every hit resets it' },
        { k: 'Instant fail', v: 'Too slow, a shot on an object that isn’t sparking, a base bow, the round ending, or a Widow’s Wine grenade near a wisp' },
      ] },
    ],
    checklist: ['6 prongs primed', '4 wisps hit', 'Teleported'],
    how: howFrom('first-wisps', ['Prime all six teleporter prongs', 'Shoot four wisps', 'Travel together']),
    problems: [
      'Only one wisp is active at a time, and it moves after every hit.',
      'If the cycle fails, listen for the growl at the start of the next round and hunt the four wisps again.',
      // 2026-12-07, docs/sources/der-eisendrache.md (Missing from the guide)
      'Prongs: use uncharged shots. SBZ says a charged shot doesn’t register.',
    ],
    video: { url: 'https://www.youtube.com/watch?v=NhDv6R5YPEs&t=109s', label: 'Watch the wisp locations (1:49)' },
  },
  {
    id: 'past-lab-1',
    title: 'Past lab: canister, fuses, safe code',
    goal: 'Grab the blue Soul Canister and the small fuses, and record the three safe symbols.',
    critical: ['Record the code on this visit. If you repeat the wisp hunt after a failure, check the code again.'],
    refs: [
      { type: 'chips', label: 'Take', items: ['Blue Soul Canister', 'Small fuses'] },
      { type: 'custom', key: 'safe-code', render: () => React.createElement(SafeCodeNote) },
    ],
    checklist: ['Soul Canister', 'Small fuses', 'Safe code noted'],
    how: howFrom('first-wisps', ['Take the Soul Canister and fuses', 'Memorize the safe code']),
    video: video('02:01'),
  },
  {
    id: 'death-ray-safe',
    title: 'Death Ray + safe',
    goal: 'Fuses into the Death Ray, enter the safe code, loot the safe, power the pylons.',
    refs: [
      { type: 'sequence', items: ['Kill the Panzer', 'Fuses → Death Ray panel', 'Lever: Protect', 'Code at Clock Tower terminal', 'Loot safe', 'Coils → pylons', 'Lever: Destroy', 'Start the memory terminal'] },
      { type: 'custom', key: 'safe-code-entry', render: () => React.createElement(SafeCodeNote) },
    ],
    checklist: ['Panzer killed', 'Safe opened', 'Coils installed, key card collected'],
    how: howFrom('safe', ['Kill the returning Panzer', 'Install the fuses and set Protect', 'Enter the safe code', 'Loot the safe', 'Install the large coils']),
    problems: ['The past trip through opening the safe has to happen in one round.', 'Wrong safe code: redo the wisp cycle and the trip to the past.'],
    video: video('02:45'),
  },
  {
    id: 'simon-vril',
    title: 'Simon Says + Vril Generator',
    goal: 'Solve both memory terminals, crash Dempsey’s pod, take the Vril Generator.',
    critical: ['TAKE THE VRIL GENERATOR from the snow beside the rocket debris — the game does not make the pickup obvious.'],
    refs: [
      { type: 'sequence', items: ['Clock Tower terminal', 'Rocket Platform terminal', 'Green Death Ray button', 'Pod crashes in courtyard', 'Take Vril Generator'] },
    ],
    checklist: ['Clock Tower terminal', 'Rocket Platform terminal', 'Vril Generator taken'],
    how: howFrom('safe', ['Complete both Simon Says terminals', 'Bring Dempsey’s pod down', 'TAKE THE VRIL GENERATOR']),
    problems: ['Hellhounds may pressure you while a Simon Says puzzle is active.', 'Fail the second terminal and you redo both. Retries are free in the same round.'],
    video: video('02:45'),
  },
  {
    id: 'second-wisps',
    title: 'Second wisp cycle + Keeper Stone',
    goal: 'Repeat the wisps, go back to the past, take the Keeper Stone.',
    critical: ['Listen for the next-round growl. Shoot the active wisps with your upgraded bow.'],
    refs: [
      { type: 'sequence', items: ['Next-round growl', 'Upgraded bow → 4 wisps', 'Past lab: open the case', 'Take the Keeper Stone'] },
      { type: 'facts', items: [{ k: 'Case computer', v: 'Left of the Kronorium (use the key card)' }] },
      { type: 'list', label: 'Same 8 wisp objects', items: wispObjects },
    ],
    checklist: ['4 wisps hit', 'Keeper Stone'],
    how: howFrom('second-wisps'),
    video: video('03:37'),
  },
  {
    id: 'keeper-ritual',
    title: 'Ghost Keeper ritual',
    goal: 'Summon the Keeper, follow it to four circles, charge each with the bow it asks for.',
    refs: [
      { type: 'sequence', items: ['Vril Generator → Family Crypt knight socket', 'Follow the Keeper', 'Stand in the circle', 'Kill with the bow colour shown'] },
      { type: 'facts', items: [
        { k: 'Which bow?', v: 'The colour at the edge of your screen while standing in the circle' },
        { k: 'Double Tap circle', v: 'Insert the Keeper Stone into the wall / lamppost slot' },
      ] },
      { type: 'chips', label: '4 circles · random order', items: ['Church courtyard box', 'Mule Kick', 'Knight armours by power', 'Double Tap (Keeper Stone first)'] },
      { type: 'facts', label: 'Screen tint → bow', items: [
        { k: 'Blue', v: 'Storm', tone: TONE.storm },
        { k: 'Teal', v: 'Wolf', tone: TONE.wolf },
        { k: 'Orange', v: 'Fire', tone: TONE.fire },
        { k: 'Purple', v: 'Void', tone: TONE.void },
      ] },
    ],
    checklist: ['Circle 1', 'Circle 2', 'Circle 3', 'Circle 4'],
    how: howFrom('keeper'),
    problems: [
      'Zombies do not need to be standing inside the circle — only the player does.',
      'Hellhound kills and arrow melee do not count for the circles.',
      'Hellhounds spawn nonstop once the ghost Keeper is out.',
      'Ranked solo: every circle wants your one upgraded bow.',
      // 2026-12-07, docs/sources/der-eisendrache.md (Missing from the guide)
      'SBZ: about 40 kills per circle.',
    ],
    video: video('03:59'),
  },
  {
    id: 'mpd-prep',
    title: 'MPD + boss prep',
    goal: 'Soul Canister into the MPD, every player ready, then plant Ragnaroks together.',
    critical: ['No return: planting the Ragnaroks on the pyramid tiles starts the boss fight.'],
    refs: [
      { type: 'chips', label: 'Before you plant', items: ['Soul Canister in the MPD', 'Ragnarok for every player', 'Perks + ammo', 'Shield repaired', 'Upgraded bow ready'] },
    ],
    checklist: ['Canister in MPD', 'Everyone has a Ragnarok', 'Perks / ammo / shield'],
    how: howFrom('mpd'),
    video: video('04:15'),
  },
  {
    id: 'keeper-boss',
    title: 'Keeper boss',
    goal: 'Three Keeper damage phases with Panzer waves between. Stun with a Ragnarok, shoot the chest.',
    critical: ['Missed the stun? Get behind a blue pillar before the shockwave.'],
    refs: [
      { type: 'sequence', label: 'Damage loop', items: ['Orb under the Keeper', 'Plant Ragnarok in it', 'Chest opens', 'Dump damage'] },
      { type: 'sequence', label: 'Fight order', items: ['Keeper', 'Panzers', 'Keeper', 'Panzers', 'Keeper'] },
    ],
    checklist: ['Keeper phase 1', 'Keeper phase 2', 'Keeper phase 3'],
    how: deGuide.bossFight.map((item) => `${item.title}: ${item.detail}`),
    problems: ['Recharge the Ragnaroks during every Panzer wave.', 'Hellhounds join from the second damage phase; keep the arena controlled.',
      // 2026-12-07, docs/sources/der-eisendrache.md (Missing from the guide)
      'Pick your Ragnarok back up after every plant, or it won’t recharge.'],
    video: video('05:22'),
  },
  {
    id: 'ending',
    title: 'Ending',
    goal: 'Take the Summoning Key from the MPD to the Clock Tower terminal.',
    refs: [
      { type: 'sequence', items: ['Reveal the Key at the blue Vril Interface', 'Pick up the Summoning Key', 'Clock Tower terminal', 'Griffin Station destroyed'] },
      { type: 'facts', items: [{ k: 'Reward', v: 'All perks (lost if downed) · 2500 XP · achievement' }] },
    ],
    how: deGuide.ending,
  },
];

// The old tracker task lines, as a plain checklist after the step's references: lines with a hint become
// "name: hint" facts, the rest plain list lines.
const withChecklist = ({ checklist, ...step }) => {
  if (!checklist) return step;
  const plain = checklist.filter((item) => typeof item === 'string');
  const hinted = checklist.filter((item) => typeof item !== 'string');
  return {
    ...step,
    refs: [
      ...(step.refs ?? []),
      ...(plain.length ? [{ type: 'chips', label: 'Checklist', items: plain }] : []),
      ...(hinted.length ? [{ type: 'facts', label: plain.length ? undefined : 'Checklist', items: hinted }] : []),
    ],
  };
};

export default deGuideSteps.map(withChecklist);
