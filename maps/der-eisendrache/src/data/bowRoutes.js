// Keys match the existing /bows/:slug routes. See docs/sources/der-eisendrache.md.
function altar(mark, bow) {
  return {
    id: 'altar',
    title: 'Charge the ' + bow + ' altar',
    instruction: 'Set the reforged arrow in the ' + mark + ' box beside the pyramid. Get 20 kills yourself on the pyramid floor or its steps.',
    success: 'When souls stop flowing in, place the base bow in the box. Take the ' + bow + ' Bow when it rises.',
  };
}

export const bowRoutes = {
  base: {
    prerequisite: 'Open the castle as you go. Feed the three dragon heads in any order, one zombie at a time.',
    stages: [
      {
        id: 'courtyard', title: 'Courtyard dragon',
        instruction: 'Above the courtyard door to the Undercroft past Double Tap, use one nearby kill to wake the dragon. Feed it one corpse at a time, waiting for each bite.',
        success: 'After seven feeds, the head crumbles.',
      },
      {
        id: 'church', title: 'Mission Control dragon',
        instruction: 'Wake the head over the church fireplace by Speed Cola. Feed it one nearby zombie at a time until the stone breaks.',
      },
      {
        id: 'pyramid', title: 'Undercroft dragon',
        instruction: 'Find the head across from the workbench beside the pyramid. Feed it between bites until it crumbles.',
      },
      {
        id: 'tomb', title: 'Claim Wrath of the Ancients',
        instruction: 'From the pyramid, climb toward the church. In the Family Crypt, take the bow behind the resting knight.',
        recovery: 'An empty tomb means a dragon still needs feeding. If you already earned the bow and lost it, collect it here again.',
      },
    ],
  },
  electric: {
    prerequisite: 'Bring Wrath of the Ancients.',
    stages: [
      {
        id: 'vane', title: 'Break the weather vane',
        instruction: 'From the Death Ray platform, shoot the vane on the small tower facing the Clock Tower. Take the broken arrow from the fallen brickwork.',
      },
      {
        id: 'bonfires', title: 'Light the three bonfires',
        instruction: 'Use charged bow shots. Each distant woodpile must visibly burn. Any order works.',
        locations: ['Outside the Clock Tower, look across to the castle turret.', 'At the outdoor KRM wall buy near Double Tap, look over the wall to the far ridge above the Rocket Test Site.', 'Exit the Rocket Test tunnel and look right, high on the cliff toward the castle.'],
      },
      {
        id: 'wall-run', title: 'Cross five wind panels',
        instruction: 'Stand on each of the four floor tiles around the pyramid until it stays blue. During low gravity, wall-run across all five long, hexagonal wind carvings without touching the floor.',
        recovery: 'Start the wall run before the room fills with zombies. Touched the floor? Start the five again during this low-gravity cycle or the next.',
      },
      {
        id: 'urns', title: 'Fill three sparking urns',
        instruction: 'Feed five souls to each urn. When it stops pulling in souls, hold an arrow at full draw beside it to charge the shot.',
        locations: ['Under the Clock Tower spiral stairs.', 'Beside the workbench above Double Tap.', 'In the Rocket Test tunnel across from the teleporter.'],
      },
      {
        id: 'electrify', title: 'Electrify the bonfires',
        instruction: 'At a full urn, draw until the arrow sparks. Hold the draw as you move to the sightline, then shoot the bonfire.',
        locations: ['Clock Tower urn → castle turret.', 'Workbench urn → far ridge.', 'Rocket tunnel urn → cliff.'],
        success: 'Lightning circles the flames after a hit.',
        recovery: 'Return to the full urn and draw a fresh charged arrow after a miss.',
      },
      {
        id: 'forge', title: 'Reforge at the vane',
        instruction: 'Return to the Death Ray. Use the blue mist below the vane, then collect the arrow after the lightning clears.',
      },
      altar('lightning-marked', 'Storm'),
    ],
  },
  fire: {
    prerequisite: 'Carry Wrath of the Ancients. Use the Undercroft teleporter for your first trip to the Rocket Test Site. Activate landing pads as you pass them.',
    stages: [
      {
        id: 'clock', title: 'Open the Clock Tower wall',
        instruction: 'Go to the top of the spiral stairs. Shoot the red mark and take the broken arrow where the clockwork is exposed.',
      },
      {
        id: 'rock', title: 'Catch the hot rock',
        instruction: 'Wait just inside the blast doors during the rocket test. When they open, run straight across the tracks, turn right and shoot the glowing orange tip of the rock above the VMP wall buy.',
        success: 'A fireball streaks toward the castle.',
        recovery: 'If the rock cools, wait for the next test.',
      },
      {
        id: 'airborne-rings', title: 'Hit three rings in flight',
        instruction: 'The arrow must hit the ring while you are airborne. Use the timing for that launch point. A successful hit leaves the ring burning.',
        locations: ['Upper Courtyard sphere → Death Ray ring.', 'Sphere above Double Tap → ring outside the Clock Tower.', 'Rocket Test or Bastion sphere → bridge ring above spawn near Double Tap.'],
        recovery: 'Practice the three launch angles before a timed run. If a sphere is inactive, switch on its destination pad first. Repeat the flight for any unlit ring.',
      },
      {
        id: 'feed-rings', title: 'Fill each ring',
        instruction: 'Stand inside a burning ring until your screen edges glow. Get about ten kills with any weapon while you stay inside. The zombies can be anywhere. Repeat at the other two rings.',
        success: 'A full ring stops drawing souls.',
      },
      {
        id: 'fireplace', title: 'Find your fireplace',
        instruction: 'Turn the exposed clockwork where you found the arrow. Its symbol identifies a hearth. Only the matching starting ring stays lit.',
        locations: ['Death Ray ring → church fireplace.', 'Clock Tower ring → Supply Room fireplace above the lower courtyard.', 'Double Tap bridge ring → bedroom hearth by Samantha’s room.'],
      },
      {
        id: 'mounds', title: 'Carry fire to the hearth',
        instruction: 'Shoot from the lit ring toward the hearth. Stand by the mound your arrow leaves until the screen edges glow, then shoot again. Land a shot inside the fireplace within four shots total.',
        success: 'Use the burning fireplace to set the arrow in it. Reach the hearth in three shots or fewer for a Max Ammo.',
        recovery: 'Out of shots? Start again next round from the same lit ring.',
      },
      {
        id: 'sun', title: 'Collect the reforged arrow',
        instruction: 'At the Death Ray, stand under the floating sun and hold Use. Pick up the arrow after it bursts.',
      },
      altar('volcanic-rock', 'Fire'),
    ],
  },
  wolf: {
    prerequisite: 'Bring Wrath of the Ancients. The paintings shuffle each game.',
    stages: [
      {
        id: 'paintings', title: 'Activate the paintings in story order',
        instruction: 'Find the four scenes in the Trophy Room, Clock Tower, church balcony and hall by Samantha’s room.',
        locations: ['Trophy Room opposite GobbleGum.', 'Clock Tower near the spiral stairs.', 'Church balcony.', 'Hallway leading to Samantha’s room.'],
        success: 'A guitar note and a lasting wolf mark confirm a correct painting.',
        recovery: 'If the marks disappear, restart with the throne.',
      },
      {
        id: 'broken-arrow', title: 'Claim the broken arrow',
        instruction: 'Go down from the Family Crypt into the Undercroft. Collect the arrow where the marked wall crumbles at the foot of the stairs.',
      },
      {
        id: 'flag', title: 'Retrieve the wolf skull',
        instruction: 'Outside the Rocket Test bunker, shoot the base of the red flagpole high above the blast doors. Pick up the glowing skull that rolls downhill.',
      },
      {
        id: 'summon', title: 'Summon the ghost wolf',
        instruction: 'Place the skull on the headless skeleton beside the wolf-marked box at the pyramid. Follow the spectral wolf.',
      },
      {
        id: 'dig-sites', title: 'Recover three sets of bones',
        instruction: 'When the wolf stops, make about ten nearby kills. Once it digs up the bones, hold Use at the mound even if no pickup prompt appears. Follow it to the next site.',
        locations: ['1. Middle of the Upper Courtyard.', '2. Slope outside spawn near Double Tap, before the Gate Trap.', '3. Undercroft beside the Pack-a-Punch location.'],
        recovery: 'Lost the wolf on the move? Return to the skeleton and use it again. If it stays dormant, try next round.',
      },
      {
        id: 'tomb-wall', title: 'Reach the king’s tomb',
        instruction: 'In low gravity, wall-run toward the twin wolf heads above the seated wolf. Shoot the lit mark while airborne. It may take more than one hit to form the ledge. Land on it, use the coffin and take the arrow from the skeleton.',
        recovery: 'For low gravity, stand on all four pyramid floor tiles until each stays blue. Keep the last zombie controlled before the anti-gravity wall shot. If the ledge vanishes, repeat the wall-run and shot.',
      },
      altar('wolf-marked', 'Wolf'),
    ],
  },
  void: {
    prerequisite: 'Carry Wrath of the Ancients. This run has its own three-word name and crest-to-glyph matches.',
    stages: [
      {
        id: 'gate', title: 'Claim the Void arrow',
        instruction: 'Between the Gate Trap doors near Double Tap, shoot the purple mark on the sloping ceiling. Take the broken arrow from the wall.',
      },
      {
        id: 'urn', title: 'Raise the urn',
        instruction: 'In the Trophy Room beneath the Clock Tower, equip the bow. Kill a zombie with the bow’s melee attack on the glowing purple tile. Use the exposed urn to raise it.',
      },
      {
        id: 'skulls', title: 'Return six skulls',
        instruction: 'Use each skull where it sits. It glows purple and returns to the Trophy Room.',
        locations: ['Mule Kick passage, at the broken wall past the L-CAR and before the perk room. Look beneath the lantern.', 'Upper Courtyard, on the windowsill up the Vesper stairs before the church.', 'Samantha’s room, inside the toy chest beside the bed.', 'Double Tap, on the broken wall to the right of the machine.', 'Teleporter room, in the sink on the right.', 'Rocket Test Site, in the truck bed left of the Trip Mines wall buy.'],
      },
      {
        id: 'crawlers', title: 'Feed six crawlers',
        instruction: 'Bring six live crawlers into the Trophy Room circle. When the skulls finish feeding, tap the three crest names as the urn speaks.',
        recovery: 'Missed a word? Equip the bow. Shoot the urn to hear the name again. Subtitles show the spoken names.',
      },
      {
        id: 'crests', title: 'Translate the name',
        instruction: 'Interact with the knight statues between power and Samantha’s room. At each named knight, tap its crest below, then the glyph it shows.',
        locations: ['The six crests are Griffin, Heart, Door, Stag, Crown and Horn.'],
      },
      {
        id: 'glyphs', title: 'Collect the three glyphs',
        instruction: 'Get your own kills anywhere and grab purple glyph drops before they vanish. Check the Trophy Room floor for the three glyphs your statues revealed.',
        recovery: 'Missing a glyph? Keep collecting drops over subsequent rounds.',
      },
      {
        id: 'name', title: 'Speak the name with the bow',
        instruction: 'Shoot the three floor glyphs in the order the urn spoke their crests. Listen for “That is my name.” Use the pillar of flame and collect the reforged arrow.',
        recovery: 'A rejected name sends the skulls after you. Leave the room until they settle, then retry the sequence.',
      },
      altar('skull-marked', 'Void'),
    ],
  },
};
