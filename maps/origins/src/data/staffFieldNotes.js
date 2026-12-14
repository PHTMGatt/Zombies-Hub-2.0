// Display copy for the BO3 field guide. The full source notes and citations live in originsStaffPages and staffPuzzleFacts.
export const staffFieldNotes = {
  ice: {
    chart: 'Pillar cipher',
    assignment: 'Read the blue dots on the pillar. Shoot the matching ceiling stone with the Ice Staff.',
    caution: 'The order changes each game. A wrong stone resets the sequence.',
    partsTitle: 'Snow dig sites', parts: ['Starting trenches', 'Middle / Excavation', 'Church grounds'],
    partsNote: 'Dig one part in each zone while it snows.',
    record: 'Tank Station, Generator 2', tunnel: 'Church, Generator 6',
    ritual: 'Freeze all three tombstones in any order, then break each with a bullet weapon. The Ray Gun and upgraded Mauser won’t break them.',
  },
  fire: {
    chart: 'Church torch cipher',
    assignment: 'Read the four lit symbols upstairs in the Church. Quickly shoot the matching torches downstairs with the Fire Staff.',
    caution: 'The bloodstain marks 4. It is always one of the four torches.',
    partsTitle: 'Three part drops', parts: ['Power Generator 6. Open its reward chest.', 'Kill the first Panzer, usually on round 8.', 'Open the Church path. Shoot the orange plane and pick up the part at the mound.'],
    record: 'Church / Generator 6', tunnel: 'Near spawn, toward Generator 3',
    before: 'Kill about 30 zombies on the metal grates with the Fire Staff until all four cauldrons light. Leaving early resets them.',
  },
  wind: {
    chart: 'Ceiling ring alignment',
    assignment: 'At the Wind altar in the Crazy Place, shoot the four ceiling rings until their symbols match the chart.',
    partsTitle: 'Robot heads', parts: ['Thor · spawn trenches', 'Odin · middle / Excavation', 'Freya · Church'],
    partsNote: 'Shoot the lit foot and enter each head for one part.',
    record: 'Generator 5, by Stamin-Up or the Lightning Tunnel', tunnel: 'Generator 4',
    ritual: 'Shoot the three smoking stone balls with the Wind Staff. Point every plume toward the Excavation.',
    targets: ['Generator 4 · Wind Tunnel', 'Generator 5 · Behind Stamin-Up', 'Tank return path · Left of Church'],
  },
  lightning: {
    chart: 'Piano code chart',
    assignment: 'Number the lower keys 1–7 from the left. Play each chord in order, letting the sparks fade between chords.',
    partsTitle: 'Tank jumps', parts: ['Church to Gen 2 · Jump right onto the broken stairs.', 'Gen 2 to Church · Jump left onto the Excavation scaffolding.', 'Before the Church · Jump right for the last part.'],
    record: 'Generator 4, near Jug / Wind Tunnel', tunnel: 'Generator 5',
  },
};
