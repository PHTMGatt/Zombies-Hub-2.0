import React from 'react';
import { Link } from 'react-router-dom';
import { stepLinkHref } from '../../../../shared/guide/stepLinks';
import schematic from '../../../../apps/hub/src/assets/images/BO2/Mob_Of_The_Dead.webp';
import steps from '../data/mobGuideSteps';
import { prisonerNumbers } from '../data/mobGuide';

const flights = [
  ['trip-1', 'I', 'First crossing', 'Completed plane', 'Fly Icarus'],
  ['trip-2', 'II', 'Second crossing', 'Five fuel cans', 'Refuel'],
  ['trip-3', 'III', 'Third crossing', 'Unlock the Citadel panel', 'Unlock codes'],
  ['flight', 'IV', 'Afterlife flight', 'No fuel required', 'Afterlife'],
];

function reference(id) {
  const step = steps.find((item) => item.id === id);
  return stepLinkHref(step.links[0], id);
}

export default function FlightLog() {
  return (
    <aside className="mob-flight-log" aria-label="Icarus quick reference">
      <header className="mob-log__head">
        <Link to={reference('plane')} aria-label="Open the Icarus plane parts guide"><img src={schematic} alt="Weasel’s hand-drawn Icarus escape plan" /></Link>
        <h2>Icarus flight log</h2>
      </header>
      <ol className="mob-log__flights">
        {flights.map(([id, numeral, title, requirement, shortTitle]) => (
          <li key={id}>
            <Link to={reference(id)} aria-label={`${title} — ${shortTitle}. ${requirement}`}>
              <span className="mob-log__numeral" aria-hidden="true">{numeral}</span>
              <span className="mob-log__route">
                <strong className="mob-log__full">{title}</strong>
                <strong className="mob-log__short">{shortTitle}</strong>
                <small>{requirement}</small>
              </span>
              <span className="mob-log__arrow" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ol>
      <Link className="mob-log__codes" to={reference('codes')}>
        <span>Prisoner numbers <i className="mob-log__arrow" aria-hidden="true" /></span>
        <strong>{prisonerNumbers.join(' · ')}</strong>
      </Link>
    </aside>
  );
}
