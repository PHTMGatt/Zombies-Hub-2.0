import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import MobSectionPage from '../components/MobSectionPage';
import { mobRun } from '../data/mobGuide';

export default function Plane() {
  const { search } = useLocation();
  return (
    <MobSectionPage
      title="Plane + Bridge Trips"
      description={<>Fit five parts on the rooftop. In co-op, each player can carry one at a time. For trips two and three, deliver five fuel cans per flight. The <Link to={{ pathname: '/maps/mob-of-the-dead/final-step', search, hash: '#flight' }}>final Afterlife flight</Link> needs co-op and no fuel.</>}
      chips={["5 plane parts", '3 bridge trips', 'Afterlife setup']}
      steps={[mobRun[0], mobRun[1], mobRun[2], mobRun[4], mobRun[7]]}
    />
  );
}
