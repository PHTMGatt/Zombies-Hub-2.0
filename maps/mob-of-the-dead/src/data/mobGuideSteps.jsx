const BASE = '/maps/mob-of-the-dead';

const mobGuideSteps = [
  {
    id: 'key',
    title: 'Warden’s Key',
    goal: 'Cafeteria entrance or outside the Warden’s Office. Shock the generator in Afterlife, then collect the key.',
    links: [{ to: BASE + '/plane', section: 'key', label: 'Cafeteria key photo' }],
  },
  {
    id: 'plane',
    title: 'Build the Plane',
    goal: 'Unlock the five Icarus parts with the key. Fit them to the plane on the Infirmary roof.',
    links: [{ to: BASE + '/plane', section: 'plane', label: 'Five part locations' }],
  },
  {
    id: 'trip-1',
    title: 'First bridge trip',
    goal: 'Return by electric chair. Fuel appears next round.',
  },
  {
    id: 'retriever',
    title: 'Refuel + Hell’s Retriever',
    goal: 'Take five fuel cans to the roof. Feed each of the three heads six zombies, one at a time. Claim the Retriever in the Citadel Tunnels.',
    links: [{ to: BASE + '/retriever-skulls', section: 'retriever', label: 'Hound locations' }],
  },
  {
    id: 'trip-2',
    title: 'Second bridge trip',
    goal: 'Fly back to the bridge and return by chair. Advance the round for the next five fuel cans.',
    links: [{ to: BASE + '/plane', section: 'trip-2', label: 'Fuel for trip two' }],
  },
  {
    id: 'skulls',
    title: 'Five blue skulls',
    goal: 'Throw the Retriever through all five skulls while alive. Take the free Blundergat from the Warden’s desk. You can get the spoon first.',
    links: [{ to: BASE + '/retriever-skulls', section: 'skulls', label: 'Skull locations' }],
  },
  {
    id: 'spoon',
    title: 'The spoon',
    goal: 'After a bridge trip with the Retriever, hit the Warden’s poster with it. Shock the spoon in Afterlife. Retrieve the Cafeteria spoon alive.',
    links: [{ to: BASE + '/retriever-skulls', section: 'spoon', label: 'Spoon pickups' }],
  },
  {
    id: 'trip-3',
    title: 'Third bridge trip',
    goal: 'Refuel, fly and return by chair. With three round-trips, the free Blundergat and the spoon complete, the Citadel number panel will cycle.',
    links: [{ to: BASE + '/plane', section: 'trip-3', label: 'Fuel for trip three' }],
  },
  {
    id: 'codes',
    title: 'Afterlife codes',
    goal: 'Enter all four in Afterlife, in any order. Use multiple visits if needed. A grey screen starts Ferguson’s recording.',
    links: [{ to: BASE + '/codes', section: 'codes', label: 'Code tracker' }],
  },
  {
    id: 'audio',
    title: 'Audio trail',
    goal: 'Take each headset after the last tape ends: Citadel stairs → Double Tap → Cell Block walkway → Infirmary → roof stairs.',
    links: [{ to: BASE + '/codes', section: 'audio', label: 'Five headphone locations' }],
  },
  {
    id: 'flight',
    title: 'Final Afterlife flight',
    goal: 'In Afterlife, one player presses Use on the rooftop plane. No fuel or prompt. Everyone boards. Revive yourselves in the bridge chairs.',
    links: [{ to: BASE + '/final-step', section: 'flight', label: 'Boarding without a prompt' }],
  },
  {
    id: 'showdown',
    title: 'Break or continue the cycle',
    goal: 'Weasel kills the other mobsters to break the cycle. The mobsters kill Weasel to continue it. Either ending completes the quest.',
    links: [{ to: BASE + '/final-step', section: 'showdown', label: 'Bridge showdown' }],
  },
];

export default mobGuideSteps;
