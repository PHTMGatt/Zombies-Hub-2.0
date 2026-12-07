/* The twelve main-guide steps point straight to the relevant page of the escape dossier. */
const BASE = '/maps/mob-of-the-dead';

const mobGuideSteps = [
  {
    id: 'key',
    title: 'Warden’s Key',
    goal: 'Find the key for your spawn, then shock the nearby generator in Afterlife to drop it.',
    links: [{ to: `${BASE}/plane`, section: 'key', label: 'Warden’s Key' }],
  },
  {
    id: 'plane',
    title: 'Build the Plane',
    goal: 'Collect the five Icarus parts and place each one on the rooftop plane.',
    links: [{ to: `${BASE}/plane`, section: 'plane', label: 'Build the Plane' }],
  },
  {
    id: 'trip-1',
    title: 'First bridge trip',
    goal: 'Fly to the Golden Gate Bridge, Pack-a-Punch if needed, then ride the electric chairs back.',
    links: [{ to: `${BASE}/plane`, section: 'trip-1', label: 'First bridge trip' }],
  },
  {
    id: 'retriever',
    title: 'Refuel + Hell’s Retriever',
    goal: 'Bring five fuel cans to the plane and feed each Cerberus head six souls, then take Hell’s Retriever.',
    links: [{ to: `${BASE}/retriever-skulls`, section: 'retriever', label: 'Refuel + Hell’s Retriever' }],
  },
  {
    id: 'trip-2',
    title: 'Second bridge trip',
    goal: 'Fly to the bridge and back, then advance a round so the fuel cans respawn.',
    links: [{ to: `${BASE}/plane`, section: 'trip-2', label: 'Second bridge trip' }],
  },
  {
    id: 'skulls',
    title: 'Five blue skulls',
    goal: 'Throw Hell’s Retriever through all five skulls to spawn a free Blundergat in the Warden’s Office.',
    links: [{ to: `${BASE}/retriever-skulls`, section: 'skulls', label: 'Five blue skulls' }],
  },
  {
    id: 'spoon',
    title: 'The spoon',
    goal: 'Reveal and shock the hidden spoon in Afterlife, then grab the cafeteria spoon with Hell’s Retriever.',
    links: [{ to: `${BASE}/retriever-skulls`, section: 'spoon', label: 'The spoon' }],
  },
  {
    id: 'trip-3',
    title: 'Third bridge trip',
    goal: 'Refuel and make the third round-trip. The Citadel number panel starts cycling afterwards.',
    links: [{ to: `${BASE}/plane`, section: 'trip-3', label: 'Third bridge trip' }],
  },
  {
    id: 'codes',
    title: 'Afterlife codes',
    goal: 'In Afterlife, enter all four prisoner numbers. Any order; you can split them across Afterlife visits.',
    links: [{ to: `${BASE}/codes`, section: 'codes', label: 'Afterlife codes' }],
  },
  {
    id: 'audio',
    title: 'Audio trail',
    goal: 'Collect the five headphones in order, listening to each recording before the next appears.',
    links: [{ to: `${BASE}/codes`, section: 'audio', label: 'Audio trail' }],
  },
  {
    id: 'flight',
    title: 'Final Afterlife flight',
    goal: 'In Afterlife, interact with the rooftop plane. No fuel needed — it takes the team to the bridge.',
    links: [{ to: `${BASE}/final-step`, section: 'flight', label: 'Final Afterlife flight' }],
  },
  {
    id: 'showdown',
    title: 'Break or continue the cycle',
    goal: 'Weasel against the other mobsters. Either result completes Pop Goes the Weasel.',
    links: [{ to: `${BASE}/final-step`, section: 'showdown', label: 'Break or continue the cycle' }],
  },
];

export default mobGuideSteps;
