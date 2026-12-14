/*
 * Shadows of Evil "Step details" tab (one anchored section per step: #step-1, #step-2, ...). Holds everything the flat main guide
 * (soeGuideSteps.jsx) no longer shows: the fuller goal, warnings, how-to lines, task lines (now a plain checklist), tips and
 * reference lists. Same step ids and order. Moved here 2026-11-16 (Bryen flat main-guide spec); no fact was dropped.
 */
import React from 'react';
import ArchOvumCircles from '../components/ArchOvumCircles';
import FlagDefense from '../components/FlagDefense';
import RunNote from '../../../../shared/guide/RunNote';
import soeGuide from './soeGuide';

/*
 * Shadows of Evil as guide steps. Facts come only from soeGuide.js (test-guarded); this file reorganises
 * them into what / quick reference / tools / how / problems.
 * 2026-12-07: Bryen supplied the quest's wiki article and a video walkthrough; the lines marked "added 2026-12-07" below come
 * from that fact sheet only (artifacts/guide-system/soe-sources-from-bryen.md), rewritten as short mid-run lines. Nothing was
 * removed or reordered. Where the two sources disagree, the existing wording stays and the other version is labelled.
 */
const MAP = 'shadows-of-evil';
const TRAIN_NOTE_KEY = 'zh-soe-train-symbols';
const CHARACTER_KEY = 'zh-soe-character';

// Look phases up by title and lines by content; a missing match fails loudly (and in the smoke test).
const phase = (title) => {
  const found = soeGuide.find((item) => item.title === title);
  if (!found) throw new Error(`soeGuideSteps: no soeGuide phase titled "${title}"`);
  return found;
};
const line = (title, pattern) => {
  const found = phase(title).notes.find((note) => pattern.test(note));
  if (!found) throw new Error(`soeGuideSteps: no line matching ${pattern} in "${title}"`);
  return found;
};
const except = (title, ...patterns) => phase(title).notes.filter((note) => !patterns.some((pattern) => pattern.test(note)));

const RITUALS = 'Complete the Four District Rituals';
const SWORD = 'Obtain the Apothicon Sword';
const PAP = 'Open Pack-a-Punch';
const UPGRADE = 'Upgrade the Apothicon Sword';
const FLAG = 'Complete the Flag Step';
const SHADOWMAN = 'Defeat the Shadowman';
const FINALE = 'Four-Player Final Train Sequence';

const trainNote = () => React.createElement(RunNote, {
  storageKey: TRAIN_NOTE_KEY,
  mapId: MAP,
  label: 'Train symbols · this game',
  hint: 'in the order you see them',
  slots: ['Symbol 1', 'Symbol 2', 'Symbol 3'],
});

// From the Arch-Ovum note: "Nero: Nero’s room. Jackie Vincent: Ruby Rabbit. Floyd: Boxing Gym. Jessica: Black Lace."
const keeperPicker = () => React.createElement(ArchOvumCircles, {
  storageKey: CHARACTER_KEY,
  mapId: MAP,
  prompt: 'Who are you playing?',
  answerLabel: 'Your Keeper and Arch-Ovum:',
  options: [
    { id: 'nero', label: 'Nero', answer: 'Nero’s room' },
    { id: 'jackie', label: 'Jackie Vincent', answer: 'Ruby Rabbit' },
    { id: 'floyd', label: 'Floyd', answer: 'Boxing Gym' },
    { id: 'jessica', label: 'Jessica', answer: 'Black Lace' },
  ],
});

const soeGuideSteps = [
  {
    id: 'rituals',
    title: 'Four district rituals',
    goal: 'In Beast Mode, open each ritual room and item, finish the ritual, take its Gateworm. Note the train symbols on the way.',
    refs: [
      { type: 'sequence', label: 'Train rides for the symbols', items: ['Waterfront → Footlight (symbols 1–2)', 'Footlight → Canals (symbol 3)'] },
      { type: 'custom', key: 'train-note', render: trainNote },
      // added 2026-12-07
      { type: 'facts', label: 'Where to look from the tram', items: [
        { k: 'Waterfront → Footlight', v: 'Look out the side opposite the Bootlegger wall-buy. Two symbols' },
        { k: 'Footlight → Canals', v: 'Bootlegger side, near the Canals station. The third' },
        { k: 'Other route (video)', v: 'Canals → Waterfront shows two (one just after leaving, one nearing Waterfront), then Waterfront → Footlight shows the third on the right' },
      ] },
      { type: 'facts', label: 'Red-lit symbol windows', items: [
        { k: 'Leaving Waterfront', v: 'Right side, just past the shack on the overpass: top-right window of a square building' },
        { k: 'Leaving Footlight', v: 'Left side, after Peep Show, Rooster’s Pipe and Celeste’s' },
        { k: 'Leaving Canals', v: 'Left side, after the Devil-O Donuts and Hotel signs' },
      ] },
      { type: 'facts', label: 'Beast Mode jobs', items: [
        { k: 'Junction (Nero)', v: 'Open the box on the back of the truck, shock the middle power box, open the stairs (or grapple up through Nero’s room)' },
        { k: 'Canals (Jack)', v: 'Break the box behind the iron gate. Shock the power box behind the Beast-marked brickwork to open the grate. Open the rift doors, break the statue box, shock the box at the top of the stairs (or grapple to the Ruby Rabbit and shock the bars)' },
        { k: 'Waterfront (Floyd)', v: 'Open the door at the bottom of the station stairs. Grapple up, knock the crate off the chain, open the rift doors and the gym’s ritual doors' },
        { k: 'Footlight (Jessica)', v: 'Grapple to the Black Lace, shock the power box, grapple across, knock the box off the ledge, open the statue box on the ground, open the rift doors' },
      ] },
      // added 2026-12-07 (docs/sources/shadows-of-evil.md)
      { type: 'facts', label: 'Beast Mode basics', items: [
        { k: 'Charges', v: 'One per round; solo starts with three' },
        { k: 'Pedestal', v: 'Used once, it stays off until the round ends' },
        { k: 'Perks', v: 'Shock a machine as the Beast before you can buy from it' },
        { k: 'Perk clue', v: 'In the Junction, the broken bottle by each district door shows that district’s perk: red Jug, green Speed Cola, yellow Double Tap' },
        { k: 'Rift portals', v: 'Break the door as the Beast, then switch it on as a human' },
      ] },
      { type: 'facts', label: 'Ritual items', items: [
        { k: 'Lawyer’s Pen', v: 'Shock the meter; the crane drops the crate outside Easy Street. Altar above Easy Street' },
        { k: 'Championship Belt', v: 'Grapple up as the Beast and smack the hanging crate (Waterfront). Altar at the Anvil Gym' },
        { k: 'Badge', v: 'Break the crate in the canals, shock the hidden meter (Beast mark). Altar at the Ruby Rabbit' },
        { k: 'Toupee', v: 'Knock the crate off a ledge on the Footlight walkway. Altar at the Black Lace' },
      ] },
    ],
    // added 2026-12-07
    tips: [
      { k: 'District order', v: 'You can complete the four district rituals in any order. Their four Gateworms open the last ritual. Sword charging can overlap the rituals; its upgrade comes after.' },
      { k: 'Spawns', v: 'Every ritual spawns Keepers. The 2nd and 4th also spawn a Margwa' },
    ],
    checklist: [{ k: 'Junction — Nero', v: 'Truck crate: Summoning Key. Crane crate outside Easy Street: Lawyer’s Pen' }, { k: 'Canals — Ruby Rabbit', v: 'Expose the police badge' }, { k: 'Waterfront — Boxing Gym', v: 'Expose the championship belt' }, { k: 'Footlight — Black Lace', v: 'Take the producer’s toupee to the club altar' }],
    how: phase(RITUALS).notes,
  },
  {
    id: 'sword',
    title: 'Apothicon Sword',
    goal: 'In the Rift by the Mystery Box, shock your three train symbols in Beast Mode, then charge the egg at all four statues.',
    refs: [
      { type: 'custom', key: 'train-note', render: trainNote },
      { type: 'facts', label: 'Numbers', items: [
        { k: 'Symbol wall', v: '9 symbols by the Rift doorway (by the Mystery Box)' },
        { k: 'Egg souls', v: '12 at each statue, every player’s own egg' },
      ] },
      { type: 'chips', label: 'Statues in smashable crates', items: ['Footlight alley', 'Behind the Ruby Rabbit stairs', 'Waterfront ruined building', 'Rift, across from the egg statue'] },
      // added 2026-12-07
      { type: 'facts', label: 'At the statues', items: [
        { k: 'Footlight alley', v: 'Under the perk spawn' },
        { k: 'Waterfront', v: 'The destroyed building past the perk. Shock the stairs as the Beast, then break the box' },
        { k: 'Canals', v: 'Behind the Ruby Rabbit front stairs. Run at the barrier by the statue to pull spawns' },
        { k: 'Egg glow', v: 'White when that statue is full, blue once all four are done' },
        { k: 'Order', v: 'Any. In co-op one statue can charge all four eggs at once' },
        { k: 'Progress', v: 'Your egg’s icon on the scoreboard' },
      ] },
    ],
    checklist: ['Symbols shocked, egg taken', 'Statue — underground rift', 'Statue — Footlight', 'Statue — Waterfront', 'Statue — Canals', 'Sword from the altar'],
    how: phase(SWORD).notes,
    problems: [line(SWORD, /Beast Mode setup/), 'Wrong symbol set: locked until next round.'],
  },
  {
    id: 'pap',
    title: 'Open Pack-a-Punch',
    goal: 'Place all four Gateworms and the Summoning Key in the underground ritual room, then survive until it ends.',
    refs: [
      { type: 'sequence', label: 'Order', items: ['Four Gateworms', 'Summoning Key on the table', 'Survive ~30 s'] },
      { type: 'facts', label: 'In the ritual room', items: [
        { k: 'Sword', v: 'Not needed for this ritual' },
        { k: 'Pedestals', v: 'The 2 on the altar side make wall-run walls; the 2 far ones make a path back' },
        // added 2026-12-07
        { k: 'When it ends', v: 'The Shadowman takes the key, a Margwa spawns and Pack-a-Punch opens' },
        { k: 'Unlocks', v: 'The achievement “The Beginning of the End”' },
      ] },
    ],
    how: phase(PAP).notes,
  },
  {
    id: 'upgrade',
    title: 'Upgrade the sword',
    goal: 'Get your Arch-Ovum from your Keeper, then finish one Margwa challenge per round at all four spots.',
    critical: [line(UPGRADE, /one of these locations can be completed per round/)],
    refs: [
      { type: 'custom', key: 'keeper', render: keeperPicker },
      { type: 'facts', label: 'Your circle', items: [
        { k: 'Margwas', v: 'Up to 2 solo, up to 4 in co-op' },
        // added 2026-12-07
        { k: 'Target', v: 'The ones from your circle only chase you' },
        { k: 'Video tip', v: 'With the Pop Shocks gum, one knife kills a Margwa' },
        { k: 'Finish', v: 'Bring the egg and sword back to your Keeper for the Reborn Keeper Sword' },
        { k: 'Going down', v: 'Fails the circle. Place the egg again to restart' },
        { k: 'Death Machine', v: 'The circle won’t take the egg while you hold one' },
        { k: 'Progress', v: 'Shown on the scoreboard' },
      ] },
    ],
    checklist: ['Junction', 'Boxing Gym', 'Black Lace / Burlesque', 'Ruby Rabbit', 'Upgraded sword from your Keeper'],
    how: except(UPGRADE, /Nero’s room/, /only one of these/i),
    problems: [line(UPGRADE, /every player must finish their upgraded sword/), 'Another player’s Margwas still alive blocks your circle.'],
  },
  {
    id: 'flag',
    title: 'The flag',
    goal: 'Raise the book in Nero’s room, take the flag underground, defend it at each district’s placements, deliver it to that ritual table.',
    critical: [line(FLAG, /flag takes too much damage/)],
    refs: [
      { type: 'custom', key: 'flag-defense', render: () => React.createElement(FlagDefense) },
      { type: 'sequence', label: 'District order', items: ['Canals', 'Waterfront', 'Footlight', 'Junction'] },
      { type: 'facts', label: 'The flag', items: [
        { k: 'Route choice', v: 'The sequence above follows the walkthrough. A speed run can start at Junction and save Waterfront for last.' },
        { k: 'Each district', v: 'Defend the flag at 2 purple-lightning spots until the chime (Max Ammo each time)' },
        // added 2026-12-07
        { k: 'Book', v: 'On the floor in Nero’s room once everyone has the upgraded sword' },
        { k: 'Flag', v: 'Drops in the Rift next to Widow’s Wine. Picking it up clears the zombies and brings Insanity Elementals' },
        { k: 'Pace', v: 'One district per round' },
        { k: 'At the ritual table', v: 'The Keeper turns solid, a Margwa spawns and the round resumes' },
        { k: 'Junction spots (wiki example)', v: 'By Stamin-Up at the Footlight entrance, then the Easy Street entrance, then Nero’s table' },
        { k: 'Canals spots (video)', v: 'The Canals bridge entrance, then by the Civil Protector panel before the Ruby Rabbit bridge' },
        { k: 'Waterfront spots (video)', v: 'By the Mystery Box / GobbleGum machine, then near the Beast pedestal up the stairs' },
        { k: 'Footlight spots (video)', v: 'By the GobbleGum machine near the entrance, then out in the street' },
        { k: 'Each spot', v: 'About 30 s. The flag then sparks red and can be lifted' },
      ] },
      { type: 'facts', label: 'While you defend', items: [
        { k: 'Dark purple circles', v: 'They hurt. Stay out' },
        { k: 'Shadowman', v: 'He spawns Parasites. Shoot him' },
        { k: 'Left alone', v: 'The Shadowman can break the flag himself' },
        { k: 'Broken flag', v: 'It respawns underground and you can retry straight away' },
        { k: 'Moving', v: 'Use the Rift portals' },
        { k: 'Helps', v: 'Fearin’ Headlights gum, Civil Protector, Li’l Arnie, Apothicon Servant, an upgraded KRM or HVK, a fresh Rocket Shield' },
      ] },
    ],
    checklist: ['Canals', 'Waterfront', 'Footlight', 'Junction'],
    how: except(FLAG, /flag takes too much damage/),
    problems: ['Carrier downed, or Insanity Elementals hit the flag: redo that flag (grab it again underground).'],
  },
  {
    id: 'shadowman',
    title: 'Defeat the Shadowman',
    goal: 'Activate the Keeper(s), shoot the Shadowman over the ritual table, then trap him in the Summoning Key.',
    critical: [line(SHADOWMAN, /Death Machine, put it away/)],
    refs: [
      { type: 'facts', label: 'Keepers', items: [
        { k: 'Solo', v: 'Interact with one Keeper' },
        { k: 'Co-op', v: 'Activate all four Keepers' },
        // added 2026-12-07
        { k: 'Where', v: 'The Sacred Place, with the Keepers on the pedestals' },
        { k: 'Shield', v: 'Activating the Keepers drops it. Your Reborn sword is handed over' },
      ] },
      { type: 'facts', label: 'The fight', items: [
        { k: 'Weapons', v: 'Death Machine, or an upgraded Dingo or Ray Gun' },
        { k: 'Margwa', v: 'One spawns on every shield break' },
        { k: 'Locked in', v: 'You can’t leave the room until it’s done' },
        { k: 'Too slow', v: 'His shield returns and the Keepers turn purple' },
        { k: 'After', v: 'Swords are returned. A game with fewer than four players ends here' },
      ] },
    ],
    how: except(SHADOWMAN, /Solo: interact/, /put it away/),
    problems: ['Not trapped fast enough: the shield comes back. Re-interact with the Keepers.'],
  },
  {
    id: 'finale',
    title: 'Four-player train finale',
    goal: 'Everyone takes a post. The train caller starts the train; the centre player shocks the three Keepers after the worm vanishes.',
    refs: [
      { type: 'facts', label: 'Team setup', items: [
        { k: 'Waterfront station', v: 'One player — keep the box shocked' },
        { k: 'Canals station', v: 'One player — keep the box shocked' },
        { k: 'Footlight station', v: 'One player — keep the box shocked' },
        { k: 'Centre Gateworm', v: 'Fourth player — shock all three Keepers' },
      ] },
      { type: 'warning', text: line(FINALE, /train caller stays human/) },
      // added 2026-12-07
      { type: 'facts', label: 'During the finale', items: [
        { k: 'Giant Gateworm', v: 'Sits in the centre of the map. Purple Margwas keep spawning and the round is frozen' },
        { k: 'Beast pedestals', v: 'Off. Killing a purple Margwa relights a random one' },
        { k: 'Infected', v: 'Magenta screen edge. Walk through the white wisps to cleanse' },
        { k: 'Beast Mode', v: 'Unlimited, but the purple circles drain it' },
        { k: 'Station boxes', v: 'The cube electrical boxes high on the wall. Shocked rails turn blue' },
        { k: 'Tram (wiki)', v: 'Called at Canals. The caller gets off straight away' },
        { k: 'Keepers', v: 'Don’t shock them while the worm is still there' },
      ] },
      { type: 'facts', label: 'Rewards', items: [
        { k: 'Reward', v: '1000 XP (+6000 first time) · upgraded Civil Protector · swords back' },
        // added 2026-12-07
        { k: 'Also', v: 'The Summoning Key icon for the Revelations super Easter Egg, and a Dark Ops calling card' },
      ] },
    ],
    how: phase(FINALE).notes,
    problems: ['Needs exactly 4 players.', 'Bled-out players respawn when a train is called.', 'Too slow and the worm comes back: shock the boxes again and call the tram again.'],
  },
];

// The old tracker task lines, as a plain checklist after the step's references: lines with a hint become
// "name: hint" facts, the rest plain list lines.
const withChecklist = ({ checklist, tips, ...rest }) => {
  const step = tips ? { ...rest, refs: [...(rest.refs ?? []), { type: 'facts', label: 'Good to know', items: tips }] } : rest;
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

export default soeGuideSteps.map(withChecklist);
