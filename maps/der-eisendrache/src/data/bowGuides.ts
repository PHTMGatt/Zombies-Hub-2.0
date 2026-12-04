/*
 * The four bow upgrade quests, one tab each (Bryen 2026-11-17: the egg shapes the guide, max 5 tabs; 2026-12-03 Guide
 * Writing Standard: the action, the quantity, the weapon if it matters).
 *
 * Each bow: its code colour (the in-game Keeper-circle tint: blue Storm, teal Wolf, orange Fire, purple Void) and its
 * own sigil, so Storm and Wolf never read the same; the steps (bold name + one short line); the reference lists the
 * steps point to; a tip or two; one video.
 * Quantities from the decompiled game script zm_castle_weap_quest_upgrade.gsc (t7-source, read 2026-12-03): every
 * Pyramid altar takes 20 souls; Storm urns 5 kills each, wall run over 5 symbols; Fire circles 9 kills each, the
 * fireplace route fails at 4 shots and retries next round; Wolf paintings are a use trigger that needs the base bow in
 * hand (wolf_howl_paintings), a wrong painting resets the order, dig sites 10 kills each; Void seal is a melee kill,
 * 6 crawlers, a wrong rune order starts a 30-second horde.
 * circleKills is the Keeper ritual (zm_castle_ee.gsc), shown on the main guide's circle tint key, not on the bow tab.
 */
export type BowId = 'storm' | 'fire' | 'wolf' | 'void';

export type BowStep = { title: string; detail?: string };
export type BowRef = { label: string; kind: 'list' | 'order' | 'pairs'; items: readonly (string | readonly [string, string])[] };

export type BowFact = { k: string; v: string };

export type BowGuide = {
  id: BowId;
  path: string;
  label: string;
  shortName: string;
  name: string;
  tone: string;
  tint: string;
  difficulty: string;
  start: string;
  circleKills: number;
  steps: readonly BowStep[];
  refs: readonly BowRef[];
  facts?: readonly BowFact[];
  tips: readonly string[];
  video: { id: string; start: number; author: string; link: string };
};

// The game's own bow colours, used as codes only (tabs, the circle tint key, the bow pages).
export const BOW_TONES: Record<BowId, string> = {
  storm: '#4aa3ff',
  wolf: '#3fd0b6',
  fire: '#ff6b3d',
  void: '#a77bff',
};

export const bowGuides: Record<BowId, BowGuide> = {
  storm: {
    id: 'storm',
    path: 'electric',
    label: 'Storm',
    shortName: 'Storm Bow',
    name: 'Kreema’ahm la Ahmahm',
    tone: BOW_TONES.storm,
    tint: 'Blue',
    difficulty: 'Easy / Fast',
    start: 'Weather vane at the Bastion / Death Ray',
    circleKills: 20,
    video: { id: 'NhDv6R5YPEs', start: 48, author: 'CodenamePizza', link: 'https://youtube.com/@codenamepizza' },
    steps: [
      { title: 'Take the broken arrow', detail: 'Shoot the weather vane by the Death Ray with the base bow.' },
      { title: 'Ignite three distant bonfires', detail: 'One fully charged shot each.' },
      { title: 'Run all five wall symbols', detail: 'In Undercroft low gravity, wall-run across all five glowing wind symbols without dropping to the floor.' },
      { title: 'Charge the three urns', detail: '5 kills at each urn while you stand beside it.' },
      { title: 'Electrify and re-shoot the bonfires', detail: 'Charge a shot beside a full urn, then hit a bonfire with it. One urn powers one shot.' },
      { title: 'Forge the arrow', detail: 'Interact with the weather vane / electrical cloud and take the reforged Storm arrow.' },
      { title: 'Finish at the Pyramid', detail: 'Arrow into the Storm altar, 20 kills, then insert the base bow and take the Storm Bow.' },
    ],
    refs: [
      { label: 'Bonfires (charged shots)', kind: 'list', items: ['Overlooking village / spawn', 'Outside the Clock Tower', 'Mountain near Rocket Test'] },
      { label: 'Urns (souls)', kind: 'list', items: ['Under the Clock Tower stairs', 'Above Double Tap by the workbench', 'Rocket tunnel'] },
    ],
    tips: ['Do the low-gravity wall run before the room gets crowded.', 'A missed bonfire shot normally means recharging from the matching urn.'],
  },
  fire: {
    id: 'fire',
    path: 'fire',
    label: 'Fire',
    shortName: 'Fire Bow',
    name: 'Kreeaho’ahm nal Ahmhogaroc',
    tone: BOW_TONES.fire,
    tint: 'Orange',
    difficulty: 'Hard',
    start: 'Red symbol at the top of the Clock Tower spiral stairs',
    circleKills: 16,
    video: { id: '2lA6-UH6Qjo', start: 0, author: 'SBZ vSylent', link: 'https://youtube.com/@sbzvsylent' },
    steps: [
      { title: 'Start the quest', detail: 'Shoot the red symbol at the top of the Clock Tower spiral stairs with the base bow and take the broken arrow.' },
      { title: 'Shoot the heated rock', detail: 'Right after a Rocket Test, shoot the glowing rock on the Rocket Platform building (it can be hit from spawn). The ritual circles appear.' },
      { title: 'Hit three circles while airborne', detail: 'Launch from a Wundersphere and shoot each faded circle mid-air.' },
      { title: 'Charge every ritual circle', detail: '9 kills inside each lit circle.' },
      { title: 'Read the fireplace symbol', detail: 'Spin the wheel at the broken Clock Tower clockwork. The matching circle lights up.' },
      { title: 'Route the flame to the fireplace', detail: 'From that circle you have four total shots: the first spawns the magma rock, each next one fires from where it lands, the last goes into the fireplace. Interact with the fireplace when it lights. Out of shots: try again next round.' },
      { title: 'Collect the reforged arrow', detail: 'Interact with the small sun at the Death Ray and take the arrow after the blast.' },
      { title: 'Finish at the Pyramid', detail: 'Arrow into the Fire altar, 20 kills, then insert the base bow and take the Fire Bow.' },
    ],
    refs: [
      { label: 'Circle → Wundersphere to use', kind: 'pairs', items: [['Death Ray circle', 'Courtyard sphere'], ['Clock Tower circle', 'Double Tap sphere'], ['Double Tap circle', 'Rocket Test sphere']] },
      { label: 'Lit circle → fireplace', kind: 'pairs', items: [['Death Ray circle', 'Church fireplace'], ['Clock Tower circle', 'Near Wonderfizz, outside Samantha’s room'], ['Double Tap circle', 'Inside Samantha’s room']] },
    ],
    tips: ['Practice the Wundersphere circle shots before attempting a speed run.'],
  },
  wolf: {
    id: 'wolf',
    path: 'wolf',
    label: 'Wolf',
    shortName: 'Wolf Bow',
    name: 'Kreeholo lu Kreemasaleet',
    tone: BOW_TONES.wolf,
    tint: 'Teal',
    difficulty: 'Medium',
    start: 'Four story paintings around the castle',
    circleKills: 18,
    video: { id: '9xBsUQrpDag', start: 127, author: 'MrTLexify', link: 'https://www.youtube.com/@MrTLexify' },
    steps: [
      { title: 'Activate the paintings in story order', detail: 'Interact with the four paintings in story order while holding the base bow. A wrong painting resets the order.' },
      { title: 'Take the broken arrow', detail: 'The wall in the Undercroft opens; the broken Wolf arrow is inside.' },
      { title: 'Drop the wolf skull', detail: 'At the Rocket Test site, shoot the red flag high on the mountain.' },
      { title: 'Summon the ghost wolf', detail: 'Put the skull on the wolf skeleton by the Pyramid, then follow the ghost wolf.' },
      { title: 'Complete all three dig sites', detail: '10 kills inside each dig site, then dig up the bones. Keep the wolf in sight or it resets.' },
      { title: 'Shoot the wall symbol', detail: 'At the last Undercroft stop, wall-run in low gravity and shoot the glowing wolf symbol mid-air.' },
      { title: 'Take the reforged arrow', detail: 'Jump onto the platform that appears and interact with the skeleton.' },
      { title: 'Finish at the Pyramid', detail: 'Arrow into the Wolf altar, 20 kills, then insert the base bow and take the Wolf Bow.' },
    ],
    refs: [
      { label: 'Painting order (positions vary, order doesn’t)', kind: 'order', items: ['King on throne with wolves', 'King on horseback with flag', 'Castle struck by lightning', 'Slain king, servant mourning'] },
    ],
    tips: ['Keep the last zombie controlled before the anti-gravity wall shot.'],
  },
  void: {
    id: 'void',
    path: 'void',
    label: 'Void',
    shortName: 'Void Bow',
    name: 'Kreegakaleet lu Gosata’ahm',
    tone: BOW_TONES.void,
    tint: 'Purple',
    difficulty: 'Medium / Memory',
    start: 'Purple glyph above the Gate Trap / Double Tap side',
    circleKills: 17,
    video: { id: '9xBsUQrpDag', start: 221, author: 'MrTLexify', link: 'https://www.youtube.com/@MrTLexify' },
    steps: [
      { title: 'Start the Void quest', detail: 'Shoot the purple glyph above the Gate Trap / Double Tap side with the base bow and take the broken arrow.' },
      { title: 'Open the ritual tile', detail: 'Holding the bow, get a melee kill on the glowing purple tile in the Trophy Room tunnel, then activate the urn that opens.' },
      { title: 'Collect all six skulls' },
      { title: 'Feed six crawlers', detail: 'Lead 6 crawlers into the urn. The Keeper then speaks its three-word name.' },
      { title: 'Translate the Keeper name', detail: 'Match each word to its symbol on the knight statues and note the three translated symbols.' },
      { title: 'Collect the matching runes', detail: 'Kill zombies until those three runes drop.' },
      { title: 'Shoot the rune order', detail: 'Shoot the three floor runes in the translated order. Wrong order: a 30-second horde, then try again.' },
      { title: 'Finish at the Pyramid', detail: 'Take the reforged arrow from the urn, put it in the Void altar, 20 kills, then insert the base bow and take the Void Bow.' },
    ],
    refs: [
      { label: '6 skulls', kind: 'list', items: ['Mule Kick side', 'Double Tap side', 'Samantha’s room', 'Upper Trophy / field window', 'Teleporter-room sink', 'Truck bed at Rocket Test'] },
    ],
    facts: [{ k: 'Success cue', v: '“That is my name.”' }],
    tips: ['Write the Keeper’s three-word name down immediately.'],
  },
};

// Tab order, as in the game's Keeper-circle key.
export const BOW_ORDER: readonly BowId[] = ['storm', 'fire', 'wolf', 'void'];
export const bowList = BOW_ORDER.map((id) => bowGuides[id]);
