import React from 'react';
import CogGuidePage from '../CogGuidePage';

const CogTwo = () => (
  <CogGuidePage
    number="2"
    title="AA Cannon Plane"
    description="Grow the artillery-shell plant with the full three-round Blue Water + KT-4/Masamune cycle, load the AA cannon, shoot down the cargo plane, and watch where the cog lands."
    note={{
      label: 'Shell plant',
      body: 'The shell is a chance drop. Grow three plants at once to give yourself more chances. A missed cannon shot uses the shell.',
    }}
    steps={[
      {
        title: 'Grow the artillery-shell plant',
        summary: 'Plant a seed, water it with Blue Water and shoot it once with the KT-4 or Masamune each round for three rounds. Open the finished pod and collect the artillery shell if it spawned.',
      },
      {
        title: 'Load the AA cannon',
        summary: 'Load the shell into the rear of the bunker’s AA cannon. Listen for the click. The plane starts flying once the elevator wall has been Mesmerized.',
      },
      {
        title: 'Shoot down the cargo plane',
        summary: 'The barrel stays fixed. Fire when the cargo plane crosses its line, then follow the smoke.',
        details: [
          'Big tree outside the bunker.',
          'Meteor behind Lab B on the Green Water side.',
          'Back stairs to the Lab A zipline on the Blue Water side.',
        ],
      },
      {
        title: 'Recover the cog',
        summary: 'Go to the landing area you saw and pick up the cog before moving on to the elevator.',
      },
    ]}
  />
);

export default CogTwo;
