// Compact player-facing copy of the verified ApothiconSteps.js route. Stable IDs also serve saved links and search.
const BASE = '/maps/revelations';

const revGuideSteps = [
  {
    id: 'engines',
    title: 'Tombstones + engines',
    goal: 'Shoot the four tombstones at Spawn in this order.',
    actions: [
      'Activate the Corruption Engines at Spawn, Der Eisendrache, Verrückt and Mob of the Dead.',
      'Use the Nacht console as the Giant Apothicon passes. Inside, shoot the three yellow sacs to drop Pack-a-Punch.',
    ],
  },
  {
    id: 'keeper',
    title: 'Keeper parts + weapons',
    goal: 'Collect the gemstone, Keeper head and flag to build the Keeper Protector altar.',
    actions: [
      'Build at Verrückt, Kino, Der Eisendrache or Origins. Summoning the Keeper costs 5,000 points when the ritual is ready.',
      'Get Li’l Arnies for the wall holes and the Apothicon Servant for the bones. Keep a strong Pack-a-Punched bullet weapon for the bones and boss.',
    ],
  },
  {
    id: 'servant',
    title: 'Upgrade the Servant',
    goal: 'Shoot all five blue sky rocks with the Apothicon Servant.',
    actions: ['Check Spawn, the Der Eisendrache / Shangri-La stairs, Verrückt, Mob of the Dead and Nacht.', 'Upgrade the Servant for 5,000 points at Pack-a-Punch inside the Giant Apothicon.'],
    cue: 'A Thunder Gun is optional and helps with the later Margwas.',
    links: [{ to: BASE + '/apothicon-upgrade', section: 'servant-rocks', label: 'Servant rocks and videos' }],
  },
  {
    id: 'reel-1',
    title: 'Reel 1 — Keeper ritual',
    goal: 'Find the triangle rock on a jump pad at Shangri-La, Mob of the Dead or Verrückt. Summon the Keeper.',
    actions: ['At the back of the inactive pad, crouch on the rock until the Keeper chants. Step off before the pad reactivates. It may take a few tries.', 'Protect the Keeper for three minutes. Put the dropped reel in the Nacht radio.'],
    cue: 'Aim to finish before the first Margwa on rounds 11–13. A Margwa reaching the Keeper ends the attempt.',
  },
  {
    id: 'reel-2',
    title: 'Reel 2 — Arnie holes',
    goal: 'Inside the Apothicon, throw Li’l Arnies into nine different wall holes.',
    actions: ['After each set of three holes, kill all three Margwas before leaving. Leaving early or going down in solo resets that set.', 'After all nine Margwas, collect the reel on the bridge and play it in the Kino stage radio.'],
    cue: 'Use Max Ammo or GobbleGums to replenish Arnies between throws.',
  },
  {
    id: 'reel-3',
    title: 'Reel 3 — Six bones',
    goal: 'Reveal each bone with a Pack-a-Punched bullet weapon, then absorb it with the upgraded Servant.',
    actions: ['Find one bone each at Spawn, Shangri-La, Origins, Verrückt, Der Eisendrache and Nacht.', 'Upstairs at Nacht, shoot the assembled bones and then the body with the upgraded Servant. Play the reel at the top of the Origins mound.'],
    links: [{ to: BASE + '/egg-locations', section: 'bone-spots', label: 'Bone spots' }],
  },
  {
    id: 'sophia',
    title: 'Materialize S.O.P.H.I.A.',
    goal: 'At each Corruption Engine, face the Nacht portal and sweep the laser turret across the left of the two blue rocks.',
    actions: ['Hold the beam until the turret kicks you off. Repeat at Spawn, Der Eisendrache, Verrückt and Mob of the Dead (8,000 points total).', 'After the fourth hit, activate S.O.P.H.I.A. upstairs at Nacht.'],
    links: [{ to: BASE + '/egg-locations', section: 'turret-shot', label: 'Turret shot' }],
  },
  {
    id: 'eggs',
    title: 'Kronorium + four eggs',
    goal: 'Follow S.O.P.H.I.A. through the Kino teleporter. Take the Kronorium from Samantha’s bed to the Kino stage podium.',
    actions: ['Collect one egg from each of the four map regions.', 'Place each egg in a yellow nest inside the Apothicon. Kill about 10 zombies near it and take the Gateworm. Hatch all four.'],
    links: [{ to: BASE + '/egg-locations', label: 'Egg locations' }],
  },
  {
    id: 'runes',
    title: 'Runes of Creation',
    goal: 'Use each Gateworm to find its hidden rune. Follow the beeping as it gets faster. Press Use at the spot to reveal the rune.',
    actions: ['Each major region has three possible spots. Collect all four runes.', 'Head to the purple rift in the Kino projector room.'],
    links: [{ to: BASE + '/sound-step', label: 'Rune / sound reference' }],
  },
  {
    id: 'symbols',
    title: 'Symbol room',
    goal: 'Gather every player on the purple rift in the Kino projector room. Read the Kronorium’s four symbols. The order changes every game.',
    actions: ['Use your inventory symbols as a reference. Enter this game’s order at the back of the room, then drop into the center.', 'Survive four waves of two Margwas (one more per wave in co-op) to claim the Key. Two Max Ammos drop before the waves and stay until collected.'],
    cue: 'A wrong or late input sends you back out until the next round with a new order. Idle Eyes blocks symbol entry and the final Kronorium press.',
  },
  {
    id: 'throws',
    title: 'Seven key throws',
    goal: 'Return to the map and throw the Summoning Key at all seven targets. The red barrel at Nacht is seventh in CodeNamePizza’s route.',
    actions: ['Kino chandelier · DE clocktower face near the engine · Shangri-La Focusing Stone on the staff atop the stairs.', 'Origins mound tombstone · poster in the open Mob cell · MG42 on the Verrückt fountain · Nacht red barrel.'],
    cue: 'Melee during the teleport to Nacht to avoid losing the Key.',
    links: [{ to: BASE + '/summoning-key', label: 'Throw videos' }],
  },
  {
    id: 'boss',
    title: 'Final boss — Shadowman',
    goal: 'Return through the Kino teleporter. Place the Key on one of the four altars and charge it with roughly 10 zombie kills.',
    actions: ['Pick up the charged Key and throw it through ghost S.O.P.H.I.A.', 'Shoot the Shadowman into the Apothicon’s mouth, then interact with the book to finish.'],
    cue: 'Use a powerful bullet weapon or a Death Machine for the damage phase.',
  },
];

export default revGuideSteps;
