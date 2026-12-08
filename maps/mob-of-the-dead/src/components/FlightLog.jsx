import React from 'react';
import { Link } from 'react-router-dom';
import ZoomImage from '../../../../shared/ui/ZoomImage';
import { stepLinkHref } from '../../../../shared/guide/stepLinks';
import schematic from '../../../../apps/hub/src/assets/images/BO2/Mob_Of_The_Dead.webp';
import docks from '../../../../apps/hub/src/assets/images/Featured/Alcatraz-docks.webp';
import chairs from '../assets/images/motd-electric-chairs.webp';
import panel from '../assets/images/motd-num-pad-locked-behind-cage.webp';
import steps from '../data/mobGuideSteps';
import FlightChecklist from './FlightChecklist';
import PrisonerCodes from './PrisonerCodes';
import { prisonerNumbers } from '../data/mobGuide';

export const crossings = [
  {
    start: 0, end: 3,
    tab: 'Icarus', numeral: 'I', name: 'First crossing', title: 'Build Icarus',
    photo: schematic, caption: 'Weasel’s escape plan',
    alt: 'Drawings and handwritten instructions for assembling Icarus',
    note: 'Fit all five parts on the Infirmary roof. Fly to the bridge, then take an electric chair back.',
    guide: 'Plane parts', step: 'plane',
  },
  {
    start: 3, end: 5,
    tab: 'Refuel', numeral: 'II', name: 'Second crossing', title: 'Refuel the plane',
    photo: docks, caption: 'Alcatraz docks',
    alt: 'The docks below the Alcatraz cellblocks',
    note: 'On the next round, collect fuel from the five part locations. Fly to the bridge and back.',
    guide: 'Second bridge trip', step: 'trip-2',
  },
  {
    start: 5, end: 8,
    tab: 'Citadel', numeral: 'III', name: 'Third crossing', title: 'Unlock the panel',
    photo: panel, caption: 'Citadel number panel',
    alt: 'The Citadel number panel seen through its locked gate',
    note: 'Refuel and return from the bridge a third time. The Citadel panel begins cycling through numbers.',
    guide: 'Third bridge trip', step: 'trip-3',
  },
  {
    start: 8, end: 12,
    tab: 'Afterlife', numeral: 'IV', name: 'Fourth crossing', title: 'Fly in Afterlife',
    photo: chairs, caption: 'Bridge electric chairs',
    alt: 'The electric chairs waiting on the Golden Gate Bridge',
    note: 'After the five recordings, board Icarus in Afterlife. This final flight needs no fuel.',
    guide: 'Final flight', step: 'flight',
  },
];

function reference(id) {
  const step = steps.find((item) => item.id === id);
  return stepLinkHref(step.links[0], id);
}

export default function FlightLog({ flight }) {
  return (
    <aside className={'mob-flight-log' + (flight.step === 'flight' ? ' is-afterlife' : '')} aria-label={flight.name + ' flight notes'}>
      <ZoomImage src={flight.photo} alt={flight.alt} caption={flight.caption} />
      <div className="mob-flight-log__notes">
        <small>{flight.name}</small>
        <h3>{flight.title}</h3>
        <p>{flight.note}</p>
        <Link to={reference(flight.step)}>{flight.guide} <span aria-hidden="true">→</span></Link>
      </div>
      {flight.step === 'flight' ? <PrisonerCodes compact /> : <FlightChecklist crossing={flight.step} />}
      <Link className="mob-flight-log__codes" to={reference('codes')}>
        <span>Prisoner numbers <i aria-hidden="true">→</i></span>
        <strong>{prisonerNumbers.join(' · ')}</strong>
      </Link>
    </aside>
  );
}
