import { challengeDirectory } from '../../maps/gorod-krovi/src/data/challengeDirectory.js';
/*
 * Player-language search: "ice staff code", "gorod valves", "mob plane parts", "de wisps".
 *
 * Each entry points at the fastest useful place: an in-guide reference opens that step of the map's guide
 * (`/maps/<map>#<stepId>`), a tool or reference page opens directly.
 * Keywords are the words players actually type. Step ids are checked against each map's step data by
 * scripts/search-index.test.mjs, so a renamed step fails the tests instead of silently breaking search.
 */
const ref = (map, stepId) => `/maps/${map}#${stepId}`;
function bowEntry(slug, title, keywords, stage) {
  const from = slug === 'base' ? 'base-bow' : 'upgrade-bow';
  return {
    map: 'der-eisendrache', kind: stage ? 'tool' : 'page', title, keywords,
    to: `/maps/der-eisendrache/bows/${slug}?from=${from}${stage ? '&lookup=1#bow-' + stage : ''}`,
  };
}

export const MAP_ALIASES = {
  origins: ['origins', 'ori', 'staffs', 'little lost girl'],
  'mob-of-the-dead': ['mob', 'motd', 'mob of the dead', 'alcatraz', 'pop goes the weasel'],
  'shadows-of-evil': ['shadows', 'soe', 'shadows of evil', 'morg', 'morg city'],
  'der-eisendrache': ['de', 'der eisendrache', 'eisendrache', 'castle', 'my brothers keeper'],
  'zetsubou-no-shima': ['zetsubou', 'zets', 'zns', 'zetsubou no shima', 'island', 'seeds of doubt'],
  'gorod-krovi': ['gorod', 'gk', 'gorod krovi', 'stalingrad', 'love and war'],
  revelations: ['revelations', 'rev', 'for the good of all'],
  kino: ['kino', 'kino der toten'],
  nacht: ['nacht', 'nacht der untoten'],
  five: ['five', 'pentagon'],
  'dead-ops-arcade': ['dead ops arcade', 'doa', 'arcade'],
  ascension: ['ascension'],
  'call-of-the-dead': ['call of the dead', 'cotd', 'cod'],
  'shangri-la': ['shangri la', 'shangri-la', 'shang'],
  moon: ['moon'],
  verruckt: ['verruckt', 'asylum'],
  'shi-no-numa': ['shi no numa', 'snn', 'swamp'],
  'der-riese': ['der riese', 'riese'],
  'the-giant': ['the giant', 'giant'],
  tranzit: ['tranzit', 'transit', 'green run'],
  'nuketown-zombies': ['nuketown', 'nuketown zombies'],
  'die-rise': ['die rise', 'skyscraper'],
  buried: ['buried'],
  'dead-ops-arcade-ii': ['dead ops arcade 2', 'dead ops arcade ii', 'doa2'],
};

export const MAP_NAMES = {
  origins: 'Origins',
  'mob-of-the-dead': 'Mob of the Dead',
  'shadows-of-evil': 'Shadows of Evil',
  'der-eisendrache': 'Der Eisendrache',
  'zetsubou-no-shima': 'Zetsubou No Shima',
  'gorod-krovi': 'Gorod Krovi',
  revelations: 'Revelations',
  kino: 'Kino der Toten',
  nacht: 'Nacht der Untoten',
  five: 'Five',
  'dead-ops-arcade': 'Dead Ops Arcade',
  ascension: 'Ascension',
  'call-of-the-dead': 'Call of the Dead',
  'shangri-la': 'Shangri-La',
  moon: 'Moon',
  verruckt: 'Verrückt',
  'shi-no-numa': 'Shi No Numa',
  'der-riese': 'Der Riese',
  'the-giant': 'The Giant',
  tranzit: 'TranZit',
  'nuketown-zombies': 'Nuketown Zombies',
  'die-rise': 'Die Rise',
  buried: 'Buried',
  'dead-ops-arcade-ii': 'Dead Ops Arcade II',
};

// kind: guide (whole tracked run) · ref (in-guide reference) · tool (interactive) · page (reference page)
export const SEARCH_ENTRIES = [
  // Origins
  { map: 'origins', kind: 'guide', title: 'Little Lost Girl — BO3 Main Guide', to: '/maps/origins', keywords: ['main easter egg', 'main quest', 'ee', 'walkthrough', 'steps', 'origins step details'] },
  // Staff codes, parts and upgrades live on the staff pages; the Main Guide steps only say "build" / "upgrade all four".
  { map: 'origins', kind: 'ref', title: 'Build the Staffs', stepId: 'build-staffs', to: ref('origins', 'build-staffs'), keywords: ['build staffs', 'build the staffs', 'elemental staffs'] },
  { map: 'origins', kind: 'ref', title: 'Secure the Keys (upgrade the staffs)', stepId: 'upgrade-staffs', to: ref('origins', 'upgrade-staffs'), keywords: ['secure the keys', 'upgrade staffs', 'staff upgrades'] },
  { map: 'origins', kind: 'tool', title: 'Lightning switch board + Electrical Panel', to: '/maps/origins/lightning-staff#switches', keywords: ['switches', 'switch board', 'electrical panel', 'dials'] },
  { map: 'origins', kind: 'tool', title: 'Lightning Staff piano chords', to: '/maps/origins/lightning-staff?from=upgrade-staffs#puzzle', keywords: ['lightning code', 'piano', 'piano code', 'chords', 'keyboard'] },
  { map: 'origins', kind: 'page', title: 'Ice Staff', to: '/maps/origins/ice-staff', keywords: ['ice staff', 'ice staff code', 'ice code', 'ice puzzle', 'ice upgrade', 'gravestones', 'blue record', 'tablets', 'freya'] },
  { map: 'origins', kind: 'page', title: 'Fire Staff', to: '/maps/origins/fire-staff', keywords: ['fire staff', 'fire staff code', 'fire code', 'fire upgrade', 'cauldrons', 'red record', 'torches', 'mound'] },
  { map: 'origins', kind: 'page', title: 'Wind Staff', to: '/maps/origins/wind-staff', keywords: ['wind staff', 'wind staff code', 'wind code', 'wind upgrade', 'chimneys', 'yellow record', 'smoke', 'odin'] },
  { map: 'origins', kind: 'page', title: 'Lightning Staff', to: '/maps/origins/lightning-staff', keywords: ['lightning staff', 'lightning staff code', 'lightning upgrade', 'purple record', 'thor'] },
  { map: 'origins', kind: 'page', title: 'Speedrun route', to: '/maps/origins/speed-run', keywords: ['speedrun', 'speed run', 'fast', 'route'] },

  // Mob of the Dead
  { map: 'mob-of-the-dead', kind: 'guide', title: 'Pop Goes the Weasel — tracked guide', to: '/maps/mob-of-the-dead', keywords: ['bo2', 'main easter egg', 'main quest', 'ee', 'walkthrough', 'steps'] },
  { map: 'mob-of-the-dead', kind: 'ref', title: 'Plane parts', to: '/maps/mob-of-the-dead/plane?from=plane#plane', keywords: ['plane parts', 'plane', 'icarus', 'parts', 'build plane', 'uniforms', 'rigging', 'tanks', 'engine', 'control valve'] },
  { map: 'mob-of-the-dead', kind: 'tool', title: 'Fuel for trip two', to: '/maps/mob-of-the-dead/plane?from=trip-2#trip-2', keywords: ['gas cans', 'fuel locations', 'trip 2 fuel', 'second flight fuel'] },
  { map: 'mob-of-the-dead', kind: 'tool', title: 'Fuel for trip three', to: '/maps/mob-of-the-dead/plane?from=trip-3#trip-3', keywords: ['gas cans', 'fuel locations', 'trip 3 fuel', 'third flight fuel'] },
  { map: 'mob-of-the-dead', kind: 'ref', title: 'Cerberus heads + Hell’s Retriever', stepId: 'retriever', to: ref('mob-of-the-dead', 'retriever'), keywords: ['dogs', 'dog heads', 'hellhounds', 'cerberus', 'retriever', 'tomahawk', 'feed'] },
  { map: 'mob-of-the-dead', kind: 'ref', title: 'Five blue skulls', stepId: 'skulls', to: ref('mob-of-the-dead', 'skulls'), keywords: ['skulls', 'blue skulls', 'blundergat', 'free blundergat'] },
  { map: 'mob-of-the-dead', kind: 'ref', title: 'Spoon', stepId: 'spoon', to: ref('mob-of-the-dead', 'spoon'), keywords: ['spoon', 'spork', 'cafeteria'] },
  { map: 'mob-of-the-dead', kind: 'ref', title: 'Afterlife codes 101 · 386 · 872 · 481', stepId: 'codes', to: ref('mob-of-the-dead', 'codes'), keywords: ['codes', 'numbers', 'prisoner numbers', 'afterlife codes', '101', '386', '872', '481', 'keypad'] },
  { map: 'mob-of-the-dead', kind: 'ref', title: 'Headphones (audio trail)', stepId: 'audio', to: ref('mob-of-the-dead', 'audio'), keywords: ['headphones', 'audio', 'audio trail', 'recordings'] },

  // Shadows of Evil
  { map: 'shadows-of-evil', kind: 'page', title: 'Shadows of Evil Speed Run', to: '/maps/shadows-of-evil/speed-run', keywords: ['speedrun', 'speed run', 'solo', 'four player', 'route', 'megas', 'classics'] },
  { map: 'shadows-of-evil', kind: 'guide', title: 'Shadows of Evil — tracked guide', to: '/maps/shadows-of-evil', keywords: ['bo3', 'main easter egg', 'main quest', 'ee', 'walkthrough', 'steps'] },
  { map: 'shadows-of-evil', kind: 'tool', title: 'Train symbol notepad', stepId: 'sword', to: ref('shadows-of-evil', 'sword'), keywords: ['train symbols', 'symbols', 'train', 'tram symbols'] },
  { map: 'shadows-of-evil', kind: 'ref', title: 'Four district rituals', stepId: 'rituals', to: ref('shadows-of-evil', 'rituals'), keywords: ['rituals', 'gateworms', 'beast mode', 'ritual items'] },
  { map: 'shadows-of-evil', kind: 'ref', title: 'Apothicon Sword egg + statues', stepId: 'sword', to: ref('shadows-of-evil', 'sword'), keywords: ['sword', 'apothicon sword', 'egg', 'statues', 'sword egg'] },
  { map: 'shadows-of-evil', kind: 'tool', title: 'Your Keeper + Margwa challenges', stepId: 'upgrade', to: ref('shadows-of-evil', 'upgrade'), keywords: ['keeper', 'arch ovum', 'archovum', 'margwa', 'upgrade sword', 'character', 'nero', 'jackie', 'floyd', 'jessica'] },
  { map: 'shadows-of-evil', kind: 'ref', title: 'Flag step', stepId: 'flag', to: ref('shadows-of-evil', 'flag'), keywords: ['flag', 'flag step', 'book'] },
  { map: 'shadows-of-evil', kind: 'ref', title: 'Four-player train finale', stepId: 'finale', to: ref('shadows-of-evil', 'finale'), keywords: ['finale', 'four player', '4 player', 'team setup', 'train', 'ending'] },

  // Der Eisendrache
  { map: 'der-eisendrache', kind: 'guide', title: 'My Brother’s Keeper — tracked guide', to: '/maps/der-eisendrache', keywords: ['bo3', 'main easter egg', 'main quest', 'ee', 'walkthrough', 'steps'] },
  { map: 'der-eisendrache', kind: 'ref', title: 'Bow upgrades', stepId: 'upgrade-bow', to: ref('der-eisendrache', 'upgrade-bow'), keywords: ['bows', 'bow', 'upgrade bow', 'elemental bows'] },
  { map: 'der-eisendrache', kind: 'ref', title: 'Feed the three dragons', stepId: 'base-bow', to: ref('der-eisendrache', 'base-bow'), keywords: ['dragons', 'feed dragons'] },
  bowEntry('base', 'Base Bow', ['wrath of the ancients']),
  bowEntry('electric', 'Storm Bow', ['lightning bow', 'electric bow']),
  bowEntry('fire', 'Fire Bow', []),
  bowEntry('wolf', 'Wolf Bow', []),
  bowEntry('void', 'Void Bow', []),
  bowEntry('electric', 'Storm Bow bonfire sightlines', ['storm bonfires', 'lightning bow bonfires'], 'bonfires'),
  bowEntry('fire', 'Fire Bow fireplace', ['fire fireplace', 'fire bow hearth'], 'fireplace'),
  bowEntry('fire', 'Fire Bow air shots', ['fire bow rings', 'circle shots', 'wundersphere lineups'], 'airborne-rings'),
  bowEntry('electric', 'Storm Bow charged shots', ['charged bonfires', 'urn shots', 'electrify fires'], 'electrify'),
  bowEntry('wolf', 'Wolf Bow dig sites', ['wolf bones', 'wolf digs'], 'dig-sites'),
  bowEntry('void', 'Void Bow knight symbols', ['knight crests', 'knight statues', 'void symbols'], 'crests'),
  bowEntry('wolf', 'Wolf Bow paintings', ['wolf paintings', 'painting order'], 'paintings'),
  bowEntry('void', 'Void Bow skull locations', ['void skulls', 'void bow skulls'], 'skulls'),
  bowEntry('void', 'Void Bow name sequence', ['void name', 'keeper name', 'void glyph order'], 'name'),
  { map: 'der-eisendrache', kind: 'ref', title: 'Wisps', stepId: 'first-wisps', to: ref('der-eisendrache', 'first-wisps'), keywords: ['wisps', 'wisp', 'wisp cycle'] },
  { map: 'der-eisendrache', kind: 'tool', title: 'Record the safe code', stepId: 'past-lab-1', to: ref('der-eisendrache', 'past-lab-1'), keywords: ['safe code', 'safe symbols', 'past', 'lab symbols', 'safe code notepad'] },
  { map: 'der-eisendrache', kind: 'ref', title: 'Open the safe at the Death Ray', stepId: 'death-ray-safe', to: ref('der-eisendrache', 'death-ray-safe'), keywords: ['open safe', 'enter safe code', 'death ray', 'clock tower'] },
  { map: 'der-eisendrache', kind: 'tool', title: 'Simon Says terminal screens', stepId: 'simon-vril', to: ref('der-eisendrache', 'simon-vril'), keywords: ['simon says', 'samantha says', 'memory game', 'terminal symbols', 'lower screens', 'rocket platform terminal', 'vril generator'] },
  { map: 'der-eisendrache', kind: 'ref', title: 'Shield + Ragnarok parts', stepId: 'gear', to: ref('der-eisendrache', 'gear'), keywords: ['shield', 'shield parts', 'ragnarok', 'ragnaroks', 'dg4', 'gear'] },
  { map: 'der-eisendrache', kind: 'ref', title: 'Keeper ritual', stepId: 'keeper-ritual', to: ref('der-eisendrache', 'keeper-ritual'), keywords: ['keeper', 'ritual', 'ghost keeper'] },
  { map: 'der-eisendrache', kind: 'page', title: 'Boss fight', to: '/maps/der-eisendrache/boss', keywords: ['boss', 'boss fight', 'keeper boss'] },

  // Zetsubou No Shima
  { map: 'zetsubou-no-shima', kind: 'tool', title: 'Plant cycles', to: '/maps/zetsubou-no-shima#plant-cycles', keywords: ['plant cycles', 'water tracker', 'watering rounds'] },
  { map: 'zetsubou-no-shima', kind: 'tool', title: 'Flak shell plant', to: '/maps/zetsubou-no-shima/cogs/2?from=cog-2#plant-cycles', keywords: ['shell plant', 'blue water plant', 'flak shell recipe'] },
  { map: 'zetsubou-no-shima', kind: 'tool', title: 'Rainbow water planter', to: '/maps/zetsubou-no-shima/buildables?from=masamune#plant-cycles', keywords: ['rainbow water plant', 'underwater planter', 'rainbow plant recipe'] },
  { map: 'zetsubou-no-shima', kind: 'guide', title: 'Seeds of Doubt — tracked guide', to: '/maps/zetsubou-no-shima', keywords: ['bo3', 'main easter egg', 'main quest', 'ee', 'walkthrough', 'steps'] },
  { map: 'zetsubou-no-shima', kind: 'ref', title: 'Bunker + Pack-a-Punch', stepId: 'bunker', to: ref('zetsubou-no-shima', 'bunker'), keywords: ['bunker', 'pack a punch', 'pap'] },
  { map: 'zetsubou-no-shima', kind: 'ref', title: 'Zombie Shield parts', to: '/maps/zetsubou-no-shima/buildables#shield', keywords: ['shield', 'shield parts', 'zombie shield'] },
  { map: 'zetsubou-no-shima', kind: 'ref', title: 'Gas Mask parts', to: '/maps/zetsubou-no-shima/buildables#gas-mask', keywords: ['gas mask', 'gas mask parts', 'respirator', 'mask'] },
  { map: 'zetsubou-no-shima', kind: 'ref', title: 'KT-4 parts', to: '/maps/zetsubou-no-shima/buildables#kt4', keywords: ['kt4', 'kt-4', 'wonder weapon', 'spider', 'venom', 'vial'] },
  { map: 'zetsubou-no-shima', kind: 'ref', title: 'Masamune ingredients', to: '/maps/zetsubou-no-shima/buildables#masamune', keywords: ['masamune', 'upgrade kt4', 'fang', 'rainbow water', 'divinium'] },
  { map: 'zetsubou-no-shima', kind: 'ref', title: 'Four skulls', stepId: 'skulls', to: ref('zetsubou-no-shima', 'skulls'), keywords: ['skulls', 'skull', 'pedestals', 'skull of nan sapwe'] },
  { map: 'zetsubou-no-shima', kind: 'ref', title: 'Cog 2 — AA cannon plant cycle', stepId: 'cog-2', to: ref('zetsubou-no-shima', 'cog-2'), keywords: ['cogs', 'cog', 'plane', 'aa cannon', 'artillery shell', 'plant', 'blue water'] },
  { map: 'zetsubou-no-shima', kind: 'ref', title: 'Cog 3 — zipline', stepId: 'cog-3', to: ref('zetsubou-no-shima', 'cog-3'), keywords: ['cogs', 'cog', 'zipline', 'trials'] },
  { map: 'zetsubou-no-shima', kind: 'ref', title: 'Three Trials', stepId: 'trials', to: ref('zetsubou-no-shima', 'trials'), keywords: ['trials', 'challenges', 'tablets'] },

  // Gorod Krovi
  { map: 'gorod-krovi', kind: 'guide', title: 'Love and War — tracked guide', to: '/maps/gorod-krovi', keywords: ['bo3', 'main easter egg', 'main quest', 'ee', 'walkthrough', 'steps'] },
  { map: 'gorod-krovi', kind: 'tool', title: 'Valve Solver', to: '/maps/gorod-krovi/valves?from=valves#valve-network', keywords: ['valves', 'valve', 'valve solver', 'pipes', 'green light', 'cylinder', 'master code cylinder'] },
  { map: 'gorod-krovi', kind: 'ref', title: 'Six trophies', stepId: 'trophies', to: ref('gorod-krovi', 'trophies'), keywords: ['trophies', 'trophy', 'trophy locations', 'silver trophies'] },
  { map: 'gorod-krovi', kind: 'ref', title: 'S.O.P.H.I.A. challenges', stepId: 'challenges', to: ref('gorod-krovi', 'challenges'), keywords: ['challenges', 'sophia', 'sophia challenges'] },
  ...challengeDirectory.map(({ id, title, keywords }) => ({
    map: 'gorod-krovi', kind: 'ref', title, keywords,
    to: '/maps/gorod-krovi/trophies?challenge=' + id + '#challenge-list',
  })),
  { map: 'gorod-krovi', kind: 'ref', title: 'Code cylinders + Dragon Network', stepId: 'dragon-network', to: ref('gorod-krovi', 'dragon-network'), keywords: ['cylinders', 'code cylinders', 'groph', 'dragon network', 'power'] },
  { map: 'gorod-krovi', kind: 'ref', title: 'Dragon Shield parts', stepId: 'shield', to: ref('gorod-krovi', 'shield'), keywords: ['shield', 'shield parts', 'guard of fafnir', 'dragon shield'] },
  { map: 'gorod-krovi', kind: 'ref', title: 'Dragon egg → Gauntlet', stepId: 'egg', to: ref('gorod-krovi', 'egg'), keywords: ['egg', 'dragon egg', 'gauntlet', 'whelp', 'siegfried'] },
  { map: 'gorod-krovi', kind: 'ref', title: 'KRONOS', stepId: 'kronos', to: ref('gorod-krovi', 'kronos'), keywords: ['kronos', 'letters', 'letter wheels'] },

  // Revelations
  { map: 'revelations', kind: 'tool', title: 'Rune locations by region', to: '/maps/revelations/sound-step?from=runes#rune-spots', keywords: ['runes', 'rune locations', 'sound step', 'runes of creation', 'gateworm beeps'] },
  { map: 'revelations', kind: 'page', title: 'Hats and helmets', to: '/maps/revelations/helmets', keywords: ['mask', 'masks', 'helmets', 'hats', 'siegfried', 'dire wolf', 'margwa', 'fury', 'keeper skull', 'king', 'apothicon mask', 'god mask', 'al’s hat'] },
  { map: 'revelations', kind: 'guide', title: 'For The Good Of All — Main Guide', to: '/maps/revelations', keywords: ['bo3', 'main easter egg', 'main quest', 'ee', 'walkthrough', 'steps', 'step details', 'warnings', 'how to', 'tips', 'troubleshooting', 'not working'] },
  { map: 'revelations', kind: 'ref', title: 'Apothicon Servant blue rocks', stepId: 'servant', to: ref('revelations', 'servant'), keywords: ['servant', 'apothicon servant', 'rocks', 'blue rocks', 'upgrade servant', 'wonder weapon'] },
  { map: 'revelations', kind: 'ref', title: 'Six bones', stepId: 'reel-3', to: ref('revelations', 'reel-3'), keywords: ['bones', 'bone', 'reel 3'] },
  { map: 'revelations', kind: 'tool', title: 'Kronorium symbol order notepad', stepId: 'symbols', to: ref('revelations', 'symbols'), keywords: ['symbols', 'kronorium', 'symbol room', 'arena'] },
  { map: 'revelations', kind: 'ref', title: 'Summoning Key targets', stepId: 'throws', to: ref('revelations', 'throws'), keywords: ['summoning key', 'key', 'key throws', 'targets'] },
  { map: 'revelations', kind: 'ref', title: 'Tombstones + Corruption Engines', stepId: 'engines', to: ref('revelations', 'engines'), keywords: ['tombstones', 'corruption engines', 'engines', 'pack a punch', 'pap'] },
  { map: 'revelations', kind: 'ref', title: 'Kronorium + four eggs', stepId: 'eggs', to: ref('revelations', 'eggs'), keywords: ['eggs', 'gateworms', 'nests'] },
  { map: 'revelations', kind: 'page', title: 'Egg locations', to: '/maps/revelations/egg-locations', keywords: ['eggs', 'egg locations'] },

  // Side Easter Eggs
  { map: 'kino', kind: 'guide', title: 'Film reels + radios', to: '/side-easter-eggs/kino', keywords: ['reels', 'film reels', 'radios', 'rocket', 'side easter egg', 'side ee'] },
  { map: 'der-eisendrache', kind: 'page', title: 'Side Easter Egg video', to: '/side-easter-eggs/de', keywords: ['side easter egg', 'side ee', 'video'] },
  { map: 'gorod-krovi', kind: 'page', title: 'Side Easter Egg video', to: '/side-easter-eggs/gk', keywords: ['side easter egg', 'side ee', 'video'] },
  { map: 'shadows-of-evil', kind: 'page', title: 'Side Easter Egg video', to: '/side-easter-eggs/soe', keywords: ['side easter egg', 'side ee', 'video'] },
  { map: 'shadows-of-evil', kind: 'guide', title: 'Apothicon Servant parts + side eggs', to: '/side-easter-eggs/soe', keywords: ['apothicon servant', 'servant', 'xenomatter', 'margwa heart', 'tentacle', 'noir', 'black and white', 'meatballs', 'insanity elementals', 'round skip', 'snakeskin boots', 'song'] },
  { map: 'gorod-krovi', kind: 'guide', title: 'Wings, helmets, Dragon Strike upgrade + side eggs', to: '/side-easter-eggs/gk', keywords: ['dragon wings', 'wings', 'mangler helmet', 'valkyrie helmet', 'helmet', 'upgraded dragon strike', 'dragon strike upgrade', 'iron cross', 'flags', 'tiamats maw', 'tiamat', 'shield upgrade', 'trials', 'free perk', 'dead ended', 'vodka', 'song'] },
  { map: 'mob-of-the-dead', kind: 'guide', title: 'Acid Gat, Golden Spork + side eggs', to: '/side-easter-eggs/mob', keywords: ['side easter egg', 'side ee', 'acid gat', 'acid gat kit', 'golden spork', 'spork', 'rusty cage', 'where are we going', 'whisky bottles', 'song', 'jump scare', 'instant ending'] },
  { map: 'zetsubou-no-shima', kind: 'guide', title: 'Perk fruit, Imprint plant + side eggs', to: '/side-easter-eggs/zns', keywords: ['side easter egg', 'side ee', 'perk fruit', 'free perk', 'fruit', 'imprint', 'imprint plant', 'self revive', 'friendly thrasher', 'thrasher', 'dead flowers', 'monkeys', 'song', 'water', 'seed'] },
  { map: 'revelations', kind: 'guide', title: 'Free perk, melee time trials + side eggs', to: '/side-easter-eggs/rev', keywords: ['side easter egg', 'side ee', 'free perk', 'wall run', 'melee', 'time trial', 'nunchucks', 'skull splitter', 'buzz cut', 'nightbreaker', 'katana', 'takeo', 'hats', 'radio', 'old songs', 'the gift', 'teddy bears', 'song'] },
  { map: 'der-eisendrache', kind: 'guide', title: 'Ragnarok, Panzer helmet, Plunger + side eggs', to: '/side-easter-eggs/de', keywords: ['ragnarok', 'ragnarok dg-4', 'panzer helmet', 'claw helmet', 'death machine', 'brm', 'second gondola', 'gondola', 'plunger', 'mega gobblegum', 'plant', 'dead again', 'teddy bears', 'song'] },

  // Step details tab of every dedicated map: warnings, how-to lines and tips, one section per step
  { map: 'origins', kind: 'page', title: 'Origins — original BO2 guide', to: '/maps/origins/og', keywords: ['original', 'classic', 'bo2', 'master'] },
  { map: 'mob-of-the-dead', kind: 'page', title: 'Step details — Pop Goes the Weasel', to: '/maps/mob-of-the-dead/step-details', keywords: ['step details', 'details', 'warnings', 'how to', 'tips', 'troubleshooting', 'not working'] },
  { map: 'shadows-of-evil', kind: 'page', title: 'Step details — Shadows of Evil', to: '/maps/shadows-of-evil/step-details', keywords: ['step details', 'details', 'warnings', 'how to', 'tips', 'troubleshooting', 'not working'] },
  { map: 'der-eisendrache', kind: 'page', title: 'Step details — My Brother’s Keeper', to: '/maps/der-eisendrache/step-details', keywords: ['step details', 'details', 'warnings', 'how to', 'tips', 'troubleshooting', 'not working'] },
  { map: 'zetsubou-no-shima', kind: 'page', title: 'Step details — Seeds of Doubt', to: '/maps/zetsubou-no-shima/step-details', keywords: ['step details', 'details', 'warnings', 'how to', 'tips', 'troubleshooting', 'not working'] },
  { map: 'gorod-krovi', kind: 'page', title: 'Step details — Love and War', to: '/maps/gorod-krovi/step-details', keywords: ['step details', 'details', 'warnings', 'how to', 'tips', 'troubleshooting', 'not working'] },

  // Maps without a dedicated step guide: video guide, small card, Coming Soon page or info page (one entry per game)
  { map: 'kino', kind: 'page', title: 'Kino der Toten · Black Ops 1', to: '/info/kino-der-toten?game=Black%20Ops%201', keywords: ['bo1', 'theater'] },
  { map: 'kino', kind: 'page', title: 'Kino der Toten · Black Ops 3 (Zombies Chronicles)', to: '/info/kino-der-toten-chronicles', keywords: ['bo3', 'chronicles', 'theater'] },
  { map: 'ascension', kind: 'page', title: 'Ascension · Black Ops 1 — video guide', to: '/easter-eggs/ascension', keywords: ['video guide', 'bo1', 'first strike', 'casimir', 'space monkey', 'lunar lander'] },
  { map: 'ascension', kind: 'page', title: 'Ascension · Black Ops 3 (Zombies Chronicles) — video guide', to: '/easter-eggs/ascension?game=Black%20Ops%203', keywords: ['bo3', 'chronicles', 'video guide'] },
  { map: 'call-of-the-dead', kind: 'page', title: 'Call of the Dead · Black Ops 1 — video guide', to: '/easter-eggs/call-of-the-dead', keywords: ['video guide', 'bo1', 'escalation', 'golden rod', 'george romero', 'ensemble cast'] },
  { map: 'moon', kind: 'page', title: 'Moon · Black Ops 1 — video guide', to: '/easter-eggs/moon', keywords: ['video guide', 'bo1', 'rezurrection', 'vril device', 'maxis', 'rocket'] },
  { map: 'moon', kind: 'page', title: 'Moon · Black Ops 3 (Zombies Chronicles)', to: '/info/moon-chronicles', keywords: ['bo3', 'chronicles', 'zombies chronicles'] },
  { map: 'shangri-la', kind: 'page', title: 'Shangri-La · Black Ops 1 — guide coming soon', to: '/easter-eggs/shangri-la', keywords: ['bo1', 'annihilation', 'coming soon', 'eclipse mode', 'focusing stone'] },
  { map: 'shangri-la', kind: 'page', title: 'Shangri-La · Black Ops 3 (Zombies Chronicles) — video guide', to: '/easter-eggs/shangri-la-chronicles', keywords: ['bo3', 'chronicles', 'zombies chronicles', 'video guide'] },
  { map: 'tranzit', kind: 'page', title: 'TranZit — video guide', to: '/easter-eggs/tranzit', keywords: ['bo2', 'tower of babble', 'bus', 'green run', 'denizens', 'jet gun'] },
  { map: 'die-rise', kind: 'page', title: 'Die Rise — video guide', to: '/easter-eggs/die-rise', keywords: ['bo2', 'revolution', 'high maintenance', 'sliquifier', 'trample steam', 'elevators'] },
  { map: 'buried', kind: 'page', title: 'Buried — video guide', to: '/easter-eggs/buried', keywords: ['bo2', 'vengeance', 'resolution 1295', 'paralyzer', 'arthur', 'haunted mansion'] },
  { map: 'the-giant', kind: 'page', title: 'The Giant · Black Ops 3 — video guide', to: '/easter-eggs/the-giant', keywords: ['bo3', 'giant', 'remake', 'annihilator', 'wunderwaffe dg-2', 'primis'] },
  { map: 'der-riese', kind: 'page', title: 'Der Riese · Black Ops 1', to: '/info/der-riese?game=Black%20Ops%201', keywords: ['bo1', 'rezurrection', 'original', 'the giant'] },
  { map: 'der-riese', kind: 'page', title: 'Der Riese · World at War', to: '/info/der-riese?game=World%20at%20War', keywords: ['world at war', 'waw', 'map pack 3', 'original'] },
  { map: 'nacht', kind: 'page', title: 'Nacht der Untoten · World at War', to: '/info/nacht-der-untoten?game=World%20at%20War', keywords: ['world at war', 'waw', 'original', 'bunker'] },
  { map: 'nacht', kind: 'page', title: 'Nacht der Untoten · Black Ops 1', to: '/info/nacht-der-untoten?game=Black%20Ops%201', keywords: ['bo1', 'rezurrection', 'bunker'] },
  { map: 'nacht', kind: 'page', title: 'Nacht der Untoten · Black Ops 3 (Zombies Chronicles)', to: '/info/nacht-der-untoten-chronicles', keywords: ['bo3', 'chronicles', 'bunker'] },
  { map: 'verruckt', kind: 'page', title: 'Verrückt · World at War', to: '/info/verr%C3%BCckt?game=World%20at%20War', keywords: ['world at war', 'waw', 'map pack 1', 'asylum'] },
  { map: 'verruckt', kind: 'page', title: 'Verrückt · Black Ops 1', to: '/info/verr%C3%BCckt?game=Black%20Ops%201', keywords: ['bo1', 'rezurrection', 'asylum'] },
  { map: 'verruckt', kind: 'page', title: 'Verrückt · Black Ops 3 (Zombies Chronicles)', to: '/info/verr%C3%BCckt-chronicles', keywords: ['bo3', 'chronicles', 'asylum'] },
  { map: 'shi-no-numa', kind: 'page', title: 'Shi No Numa · World at War', to: '/info/shi-no-numa?game=World%20at%20War', keywords: ['world at war', 'waw', 'map pack 2', 'swamp'] },
  { map: 'shi-no-numa', kind: 'page', title: 'Shi No Numa · Black Ops 1', to: '/info/shi-no-numa?game=Black%20Ops%201', keywords: ['bo1', 'rezurrection', 'swamp'] },
  { map: 'shi-no-numa', kind: 'page', title: 'Shi No Numa · Black Ops 3 (Zombies Chronicles)', to: '/info/shi-no-numa-chronicles', keywords: ['bo3', 'chronicles', 'swamp'] },
  { map: 'five', kind: 'page', title: 'Five', to: '/info/five', keywords: ['bo1', 'pentagon', 'kennedy', 'nixon', 'mcnamara', 'castro'] },
  { map: 'dead-ops-arcade', kind: 'page', title: 'Dead Ops Arcade', to: '/info/dead-ops-arcade', keywords: ['bo1', 'arcade', 'top down shooter'] },
  { map: 'dead-ops-arcade-ii', kind: 'page', title: 'Dead Ops Arcade II', to: '/info/dead-ops-arcade-ii', keywords: ['bo3', 'arcade', 'top down shooter'] },
  { map: 'nuketown-zombies', kind: 'page', title: 'Nuketown Zombies', to: '/info/nuketown-zombies', keywords: ['bo2', 'nuketown', 'survival'] },

  // Hub
  { map: null, kind: 'page', title: 'Achievements', to: '/achievements', keywords: ['achievements', 'trophies earned', 'completed', 'medals', 'reset', 'sound'] },
  { map: null, kind: 'page', title: 'All maps', to: '/allmaps', keywords: ['maps', 'all maps', 'map list'] },
  { map: null, kind: 'page', title: 'Main Easter Eggs', to: '/easter-eggs', keywords: ['easter eggs', 'main ee', 'quests'] },
  { map: null, kind: 'page', title: 'Side Easter Eggs', to: '/side-easter-eggs', keywords: ['side easter eggs', 'side ee'] },
];

/* ---- Matching ---- */

export const normalize = (text) => text
  .toLowerCase()
  .normalize('NFD')
  .replace(/[̀-ͯ]/g, '')
  .replace(/[’'.]/g, '')
  .replace(/[^a-z0-9]+/g, ' ')
  .trim();

export const normalizeQuery = (text) => normalize(text).replace(/\b(?:black ops|bo)\s*(iii|ii|i|[123])\b/g, (_, edition) =>
  'bo' + ({ i: 1, ii: 2, iii: 3 }[edition] ?? edition));

const words = (text) => normalize(text).split(' ').filter(Boolean);
const STOP = new Set(['the', 'a', 'an', 'of', 'on', 'in', 'for', 'to', 'where', 'how', 'do', 'i', 'is', 'are', 'what', 'find', 'get', 'locations', 'location']);

// Pull map aliases out of the query first ("gorod valves" → map gorod-krovi + "valves").
function splitQuery(query) {
  let rest = ` ${normalizeQuery(query)} `;
  const maps = new Set();
  const aliases = Object.entries(MAP_ALIASES)
    .flatMap(([map, list]) => list.map((alias) => [map, normalize(alias)]))
    .sort((a, b) => b[1].length - a[1].length);
  for (const [map, alias] of aliases) {
    if (rest.includes(` ${alias} `)) {
      maps.add(map);
      rest = rest.replace(` ${alias} `, ' ');
    }
  }
  return { maps, terms: rest.split(' ').filter((word) => word && !STOP.has(word)) };
}

const entryText = (entry) => [entry.title, ...entry.keywords].map(normalize);

function termScore(term, phrases, tokens) {
  if (tokens.has(term)) return 3;
  // Plurals and partial typing: "valve" ↔ "valves", "trop" → "trophies".
  for (const token of tokens) {
    if (term.length >= 3 && token.length >= 3 && (token.startsWith(term) || term.startsWith(token))) return 2;
  }
  return phrases.some((phrase) => phrase.includes(term)) && term.length >= 3 ? 1 : 0;
}

export function search(query, entries = SEARCH_ENTRIES) {
  const { maps, terms } = splitQuery(query);
  if (!maps.size && !terms.length) return [];
  const scored = entries.map((entry) => {
    const phrases = entryText(entry);
    const tokens = new Set(phrases.flatMap((phrase) => phrase.split(' ')));
    const queryText = normalize(query);
    let score = 0;
    let matched = 0;
    for (const term of terms) {
      const s = termScore(term, phrases, tokens);
      if (s > 0) matched += 1;
      score += s;
    }
    // A keyword phrase typed in full ("ice staff code") is the strongest signal.
    if (phrases.some((phrase) => phrase.length > 3 && queryText.includes(phrase))) score += 4;
    if (maps.size) {
      if (maps.has(entry.map)) score += terms.length ? 3 : 2;
      else score -= 6;
    }
    const allTerms = matched === terms.length;
    return { entry, score: allTerms ? score + 2 : score, matched };
  });
  return scored
    .filter(({ score, matched }) => score > 0 && (matched > 0 || !terms.length))
    // A bare map name ("gorod") leads with that map's guide; a specific query leads with the reference.
    .sort((a, b) => b.score - a.score || (terms.length ? 1 : -1) * ((a.entry.kind === 'guide') - (b.entry.kind === 'guide')))
    .map(({ entry }) => entry);
}
