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

export default function MobMain() {
  return (
    <div className="mob-main-flat">
      <div className="mob-ledger">
        <header className="mob-ledger__head">
          <h2>Escape plan</h2>
          <span>12 steps</span>
        </header>
        <p className="mob-ledger__requirements"><strong>Original difficulty.</strong> The finale needs 2+ players. In a two- or three-player game, bring Weasel.</p>
        <FlatGuide label="Pop Goes the Weasel" steps={linkedSteps} footer={<CompleteEasterEgg mapId="mob-of-the-dead" />} />
      </div>
      <FlightLog />
    </div>
  );
}
