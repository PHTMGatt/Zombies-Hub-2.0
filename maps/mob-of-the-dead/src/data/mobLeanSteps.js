/*
 * Mob of the Dead main guide, lean layout (Bryen, 2026-12-14, approved on Shadows): one scene and a few words per step, for
 * people who have played the map. Ids match mobGuideSteps (Step details, Nav, search, old #step and ?crossing links).
 * Every line is shortened from mobGuide.js; nothing new. label is the short name on the step line.
 */
const mobLeanSteps = [
  {
    id: 'key',
    title: 'Warden’s Key',
    label: 'Key',
    goal: 'Original difficulty. Find the key at either spot, then shock the generator in Afterlife to drop it.',
    list: [
      ['Cafeteria', 'Above the entrance'],
      ['Warden’s Office', 'Outside, near the Citadel entrance'],
    ],
  },
  {
    id: 'plane',
    title: 'Build the Plane',
    label: 'Plane',
    goal: 'Unlock five Icarus parts with the key. Fit them on the Infirmary roof.',
    list: [
      ['Showers', 'Uniforms'],
      ['Citadel Tunnels', 'Rigging'],
      ['Docks', 'Tanks'],
      ['Warden’s Office', 'Engine'],
      ['Infirmary', 'Control Valve'],
    ],
  },
  {
    id: 'trip-1',
    title: 'First bridge trip',
    label: 'Trip 1',
    goal: 'Return by electric chair. Fuel appears next round.',
  },
  {
    id: 'retriever',
    title: 'Refuel + Hell’s Retriever',
    label: 'Retriever',
    goal: 'Five fuel cans to the roof. Six zombies per head, one at a time. Take the Retriever in the Citadel Tunnels.',
    list: [
      ['Broadway Cell Block', 'Upstairs from spawn, by the B23R'],
      ['Infirmary', 'By the Afterlife box'],
      ['Lower Docks', 'Beside the workbench'],
    ],
  },
  {
    id: 'trip-2',
    title: 'Second bridge trip',
    label: 'Trip 2',
    goal: 'Fly to the bridge and return by chair. Five more fuel cans next round.',
  },
  {
    id: 'skulls',
    title: 'Five blue skulls',
    label: 'Skulls',
    goal: 'Throw the Retriever through all five while alive for the free Blundergat on the Warden’s desk. The spoon can come first.',
    list: [
      ['Cell Block', 'Open cell toilet'],
      ['Docks', 'Third wooden pier pillar'],
      ['Juggernog', 'Lamp post outside'],
      ['Rooftop', 'Far edge behind the plane'],
      ['Warden’s Office', 'Power-line pole outside'],
    ],
  },
  {
    id: 'spoon',
    title: 'The spoon',
    label: 'Spoon',
    goal: 'After a bridge trip with the Retriever, hit the Warden’s poster with it. Shock the spoon in Afterlife. Retrieve the Cafeteria spoon alive.',
  },
  {
    id: 'trip-3',
    title: 'Third bridge trip',
    label: 'Trip 3',
    goal: 'Refuel, fly and return by chair. The Citadel panel cycles after three round-trips, the free Blundergat and the Cafeteria spoon.',
  },
  {
    id: 'codes',
    title: 'Afterlife codes',
    label: 'Codes',
    goal: 'In Afterlife, enter 101, 386, 872 and 481 at the Citadel Tunnels panel in any order. Let Ferguson finish speaking.',
  },
  {
    id: 'audio',
    title: 'Audio trail',
    label: 'Audio',
    goal: 'Let each tape finish before the next headset. Citadel stairs → Double Tap → Cell Block walkway → Infirmary → roof stairs.',
  },
  {
    id: 'flight',
    title: 'Final Afterlife flight',
    label: 'Flight',
    goal: 'Co-op with Weasel. Everyone boards in Afterlife.',
    list: [
      ['Rooftop plane', 'One player presses Use. No fuel or prompt.'],
      ['Bridge', 'Revive in the electric chairs.'],
    ],
  },
  {
    id: 'showdown',
    title: 'Break or continue the cycle',
    label: 'Showdown',
    goal: 'Weasel kills the other mobsters to break the cycle. They kill Weasel to continue it. Either ending completes the quest.',
  },
];

export default mobLeanSteps;
