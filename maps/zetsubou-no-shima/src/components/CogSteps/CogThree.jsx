import React from 'react';
import CogGuidePage from '../CogGuidePage';
import { ziplineDrop } from '../../data/zetsRun';

const CogThree = () => (
  <CogGuidePage
    number="3"
    title="Electrified Zipline Drop"
    description="The cog sits on the little wooden pier beneath the Docks zipline. The release depends on who is riding."
    note={{
      label: 'Drop timing',
      body: 'You fall straight down. An early release drops the rider into the water and can kill them.',
    }}
    steps={[
      {
        title: 'Charge the shield',
        summary: 'Every player must finish all three Trials. At the altar, hold the shield out when the lightning strikes.',
      },
      {
        title: 'Start at the Docks',
        summary: ziplineDrop.approach,
      },
      {
        title: 'Drop onto the hidden dock',
        details: [
          'Solo: ' + ziplineDrop.solo,
          'Co-op: ' + ziplineDrop.team,
        ],
      },
      {
        title: 'Pick up the cog',
        summary: 'Collect the cog from the hidden dock and return to the main map with the final elevator component.',
      },
    ]}
  />
);

export default CogThree;
