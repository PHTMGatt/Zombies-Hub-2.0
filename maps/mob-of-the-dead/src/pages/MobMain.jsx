import React from 'react';
import { Link } from 'react-router-dom';
import FlatGuide from '../../../../shared/guide/FlatGuide';
import { stepLinkHref } from '../../../../shared/guide/stepLinks';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import mobGuideSteps from '../data/mobGuideSteps';
import FlightLog from '../components/FlightLog';
import '../styles/MobMainFlat.css';

const linkedSteps = mobGuideSteps.map(({ title, links, ...step }) => ({
  ...step,
  title: <Link to={stepLinkHref(links[0], step.id)} data-step-link={links[0].section}>{title}</Link>,
}));

const crossings = [
  { name: 'Escape Alcatraz', start: 0, end: 3 },
  { name: 'Return to the bridge', start: 3, end: 8 },
  { name: 'Break the cycle', start: 8, end: 12 },
];

export default function MobMain() {
  return (
    <div className="mob-main-flat">
      <FlightLog />
      <div className="mob-ledger">
        <header className="mob-ledger__head">
          <h2>Escape plan</h2>
          <span>12 steps</span>
        </header>
        <p className="mob-ledger__requirements"><strong>Original difficulty.</strong> The finale needs 2+ players. In a two- or three-player game, bring Weasel.</p>
        <div className="mob-crossings">
          {crossings.map(({ name, start, end }) => (
            <section key={name}>
              <h3>{name}</h3>
              <FlatGuide label={name} start={start + 1} steps={linkedSteps.slice(start, end)}
                footer={end === linkedSteps.length && <CompleteEasterEgg mapId="mob-of-the-dead" />} />
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
