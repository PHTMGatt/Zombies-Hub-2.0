import React from 'react';
import MobSectionPage from '../components/MobSectionPage';
import { mobRun } from '../data/mobGuide';

export default function Plane() {
  return (
    <MobSectionPage
      title="Plane + Bridge Trips"
      description="Fit five parts for the first flight. Trips two and three each need five fuel cans. The final Afterlife flight needs no fuel."
      chips={["5 plane parts", '3 bridge trips', 'Afterlife setup']}
      note={{
        label: 'Carrying parts in co-op',
        body: 'In co-op, each player can carry only one plane part at a time. Place parts on the rooftop plane as you collect them.',
      }}
      steps={[mobRun[0], mobRun[1], mobRun[2], mobRun[4], mobRun[7]]}
    />
  );
}
