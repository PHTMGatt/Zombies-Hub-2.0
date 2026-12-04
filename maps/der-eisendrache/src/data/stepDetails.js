/*
 * What each main-guide step shows beside its one line: the glance facts (dragons, wisp objects, the safe-code
 * notepad, Ragnarok parts, circle tints, the boss loop), a warning when one matters, short notes, and the video
 * timestamp. The Main Guide page renders these next to deGuideSteps.jsx (same ids, same order). There is no
 * Step details tab any more (Bryen 2026-11-17: "THATS WHAT THE MAIN GUIDE IS FOR"); the file keeps its name
 * because the content-preservation test reads it from here (scripts/guide-content.mjs detailsFile).
 *
 * Facts checked 2026-12-03 against the decompiled game scripts (github.com/shiversoftdev/t7-source, scripts/zm):
 * zm_castle_ee.gsc (prongs once, 4 wisps with an upgraded bow, teleport the same round, Simon 7 + 8 matches with a
 * miss resetting both, circle kills Storm 20 / Wolf 18 / Void 17 / Fire 16 with the zombie and you inside),
 * zm_castle_weap_quest.gsc (8 fed per dragon, one at a time) and zm_castle_ee_bossfight.gsc. The brief with the
 * function names: D:/Code/_tools/shots/der-eisendrache-1203/brief.md.
 *
 * Ref types are the shared guide ones (facts, chips, list, sequence, tabs, custom) so the content test reads them;
 * the Main Guide page draws them in its own way. Extra fields only the page uses: facts items `note`, `sigil`,
 * `to` (a link into a bow tab), chips `spots` (the possible spots for each item) and chips `sigil` (drawn on every
 * item: the dragon head on step 1's three dragons).
 */
import { bowGuides, bowList } from './bowGuides';

const BASE = '/maps/der-eisendrache';
const VIDEO_ID = 'NhDv6R5YPEs'; // CodenamePizza's full My Brother's Keeper guide

const seconds = (time) => time.split(':').reduce((total, part) => total * 60 + Number(part), 0);
const video = (time, label = 'Watch this section') => ({
  url: `https://www.youtube.com/watch?v=${VIDEO_ID}&t=${seconds(time)}s`,
  label,
});

// One bow quest as a tab of the "Upgrade your bow" step: the page draws it as a row that opens that bow's tab.
const bowRef = (ref) => {
  if (ref.kind === 'pairs') return { type: 'facts', label: ref.label, items: ref.items.map(([k, v]) => ({ k, v })) };
  return { type: ref.kind === 'order' ? 'sequence' : 'list', label: ref.label, items: ref.items };
};
const bowTab = (bow) => ({
  id: bow.id,
  label: bow.label,
  tone: bow.tone,
  refs: [
    { type: 'facts', items: [{ k: 'Start', v: bow.start }, { k: 'Difficulty', v: bow.difficulty }, ...(bow.facts ?? [])] },
    ...bow.refs.map(bowRef),
    { type: 'list', items: bow.steps.map((step) => step.title) },
  ],
  problems: bow.tips,
  links: [{ to: `${BASE}/bows/${bow.path}`, label: `${bow.shortName} page`, tone: bow.tone }],
});

// The Keeper circle tint key, in the game's order.
const TINT_ORDER = ['storm', 'wolf', 'fire', 'void'];

const stepDetails = [
  {
    id: 'base-bow',
    refs: [
      { type: 'chips', label: 'Dragons · 8 single kills each', sigil: 'main', items: ['Courtyard — above the Double Tap tunnel', 'Mission Control — fireplace by Speed Cola', 'Undercroft — Pyramid'] },
      { type: 'facts', items: [{ k: 'Bow', v: 'Family Crypt / Knight’s Tomb, above the Undercroft' }] },
    ],
    how: ['Kill each zombie right under the dragon’s head. A fed head crumbles.'],
    problems: ['A dragon only accepts one corpse at a time.', 'Start feeding dragons while opening the map so the base bow is ready early.'],
    video: video('00:30'),
  },
  {
    id: 'upgrade-bow',
    refs: [{ type: 'tabs', label: 'Bow', tabs: bowList.map(bowTab) }],
    how: [
      'Every quest ends at the Pyramid: the reforged arrow in that bow’s altar, 20 kills, then insert the base bow.',
      'Finish the required upgrade before starting the wisp cycle — the wisps are shot with an upgraded bow.',
    ],
  },
  {
    id: 'gear',
    critical: ['Activate the Death Ray at least once before the quest reaches the fuse and safe sequence.'],
    refs: [
      { type: 'facts', label: 'Ragnarok DG-4 parts', items: [
        { k: 'Panzer', v: 'First Panzersoldat drop' },
        { k: 'Death Ray', v: 'Death Ray on → Wundersphere to the part above the Bastion' },
        { k: 'Rocket Test', v: 'Arm the stair switch, survive the bunker, green teleporter console' },
      ] },
      {
        type: 'chips',
        label: 'Shield · one part per zone',
        items: ['Lower Courtyard / Gate Trap', 'Clock Tower / Mission Control', 'Undercroft — anti-gravity'],
        spots: {
          'Lower Courtyard / Gate Trap': ['Crates past the Gate Trap', 'Lower stair / Landing Pad area', 'Stairs toward Death Ray / Bastion'],
          'Clock Tower / Mission Control': ['Crates/wall near Mission Control entrance', 'Seated corpse / desk in Clock Tower area', 'Lower side of Clock Tower stairs'],
          'Undercroft — anti-gravity': ['Above the Pack-a-Punch teleporter position', 'Above the Rocket Test teleporter doorway', 'High on Pyramid metalwork / above a bow altar'],
        },
      },
      { type: 'facts', items: [
        { k: 'Workbench', v: 'Church · Gatehouse above Double Tap · Undercroft' },
        { k: 'Low Gravity', v: 'Stand on all four Pyramid floor plates' },
        { k: 'Pack-a-Punch', v: 'Move the three teleporter pieces into place' },
      ] },
    ],
    how: ['The Rocket Shield is optional; build it early.'],
    video: video('04:22', 'Watch the Ragnarok parts'),
  },
  {
    id: 'first-wisps',
    refs: [
      { type: 'list', label: '8 possible wisp objects', items: [
        'Spawn / Quick Revive — phone on the table',
        'Spawn → Double Tap — broken car front wheel',
        'Above Double Tap — cabinet / box',
        'Samantha / Richtofen rooms — globe',
        'Power Room — phone',
        'Mission Control — clock near the dragon',
        'Lower Mission Control — radio / machinery',
        'Courtyard → Clock Tower route — clock upstairs',
      ] },
    ],
    how: ['The prongs glow orange/gold when hit; the teleporter turns purple after the fourth wisp.'],
    problems: [
      'Only one wisp is active at a time, and it moves after every hit.',
      'Wrong bow, wrong object or too slow: the cycle fails. Try again next round; the prongs stay primed.',
    ],
    video: { url: 'https://www.youtube.com/watch?v=NhDv6R5YPEs&t=109s', label: 'Watch the wisp locations (1:49)' },
  },
  {
    id: 'past-lab-1',
    critical: ['The safe code changes every game — record it before you are sent back.'],
    refs: [{ type: 'custom', key: 'safe-code' }],
    how: ['No weapons in the past. Move quickly before the return sequence begins.'],
    video: video('02:01'),
  },
  {
    id: 'death-ray-safe',
    refs: [
      { type: 'sequence', items: ['Kill the Panzer', 'Fuses → Death Ray panel', 'Lever: Protect', 'Code at Clock Tower terminal', 'Loot safe', 'Coils → pylons', 'Lever: Destroy', 'Key card at terminal'] },
      { type: 'custom', key: 'safe-code-readout' },
      { type: 'facts', items: [
        { k: 'Fuse panel', v: 'Clock Tower side of the Death Ray' },
        { k: 'Safe', v: 'Teleporter room' },
        { k: 'Inside', v: '2 large Tesla coils + key card' },
      ] },
    ],
    problems: ['Wrong safe code: redo the wisp cycle and the trip to the past. The code stays the same.'],
    video: video('02:45'),
  },
  {
    id: 'simon-vril',
    critical: ['TAKE THE VRIL GENERATOR from the crashed pod — the game does not make the pickup obvious.'],
    refs: [
      { type: 'sequence', items: ['Clock Tower terminal', 'Rocket Platform terminal', 'Green Death Ray button', 'Pod crashes in courtyard', 'Take Vril Generator'], note: 'Terminals in any order.' },
    ],
    problems: [
      'A miss, or about 7 seconds without a press, resets both terminals. Retry right away.',
      'Hellhounds may pressure you while a Simon Says puzzle is active.',
    ],
  },
  {
    id: 'second-wisps',
    refs: [
      { type: 'facts', items: [
        { k: 'Wisp objects', v: 'Same 8 as step 4' },
        { k: 'Case computer', v: 'Left of the Kronorium (use the key card)' },
      ] },
    ],
    video: video('03:37'),
  },
  {
    id: 'keeper-ritual',
    refs: [
      { type: 'facts', label: 'Screen tint → bow', items: TINT_ORDER.map((id) => {
        const bow = bowGuides[id];
        return { k: bow.tint, v: bow.label, tone: bow.tone, sigil: bow.id, note: `${bow.circleKills} kills` };
      }) },
      { type: 'chips', label: '4 circles · random order', items: ['Church courtyard box', 'Mule Kick', 'Knight armours by power', 'Double Tap'] },
      { type: 'facts', items: [{ k: 'Double Tap circle', v: 'Insert the Keeper Stone into the wall / lamppost slot' }] },
    ],
    problems: [
      'You and the zombie both have to be inside the circle.',
      'Reach the kill count and the circle fills at the end of the round (at once with 4 players).',
      'Hellhound kills and arrow melee do not count for the circles.',
      'Hellhounds spawn nonstop once the ghost Keeper is out.',
      'Ranked solo: every circle wants your one upgraded bow.',
    ],
    how: ['After the fourth circle the Keeper returns to the Undercroft and the MPD arrives.'],
    video: video('03:59'),
  },
  {
    id: 'mpd-prep',
    critical: ['No return: planting the Ragnaroks on the pyramid tiles starts the boss fight.'],
    refs: [
      { type: 'chips', label: 'Before you plant', items: ['Ragnarok for every player', 'Perks + ammo', 'Shield repaired', 'Upgraded bow ready'] },
    ],
    video: video('04:15'),
  },
  {
    id: 'keeper-boss',
    critical: ['Missed the stun? Get behind a blue pillar before the shockwave.'],
    refs: [
      { type: 'sequence', label: 'Damage loop', items: ['Orb under the Keeper', 'Plant Ragnarok in it', 'Chest opens', 'Dump damage'] },
      { type: 'sequence', label: 'Fight order', items: ['Keeper', 'Panzers', 'Keeper', 'Panzers', 'Keeper'] },
    ],
    problems: [
      'Recharge the Ragnaroks during every Panzer wave.',
      'Panzer waves bring skeletons; grab the Max Ammo between phases.',
      'Hellhounds join from the second damage phase; keep the arena controlled.',
      'In co-op, expect extra enemies in the final damage window.',
    ],
    video: video('05:22'),
  },
  {
    id: 'ending',
    refs: [{ type: 'facts', items: [{ k: 'Reward', v: 'All perks (lost if downed) · 2500 XP · achievement' }] }],
    how: ['Interact with the terminal to trigger the ending and destroy Griffin Station.'],
  },
];

export default stepDetails;
