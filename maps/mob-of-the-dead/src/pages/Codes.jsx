import React from 'react';
import MobSectionPage from '../components/MobSectionPage';
import { codeSteps } from '../data/mobGuide';

export default function Codes() {
  return (
    <MobSectionPage
      title="Afterlife Codes + Audio Trail"
      description="At the bottom of the Citadel spiral, the dials cycle once you’ve returned from three bridge trips, taken the free Blundergat and collected the Cafeteria spoon."
      chips={['Any code order', '5 audio pickups']}
      note={{
        label: 'Code rule',
        body: 'All four numbers must be accepted, but they do not have to be entered in a specific order or in one Afterlife session.',
      }}
      steps={codeSteps}
    />
  );
}
