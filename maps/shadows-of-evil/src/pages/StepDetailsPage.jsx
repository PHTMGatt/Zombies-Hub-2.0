import React from 'react';
import { Link } from 'react-router-dom';
import StepDetails from '../../../../shared/guide/StepDetails';
import soeStepDetails from '../data/stepDetails';

const DETAILS = '/maps/shadows-of-evil/step-details';

export default function SoeStepDetails() {
  return (
    <div className="soe-shell soe-step-details">
      <p>Solo can defeat the Shadowman. The final train sequence and full ending require four players.</p>
      <nav className="soe-detail-index" aria-label="Jump to a quest reference">
        <Link to={DETAILS + '#step-1'}>Rituals &amp; symbols</Link>
        <Link to={DETAILS + '#step-4'}>Character Keeper</Link>
        <Link to={DETAILS + '#step-5'}>Flag placements</Link>
        <Link to={DETAILS + '#step-7'}>Tram assignments</Link>
      </nav>
      <StepDetails steps={soeStepDetails} title="Step details" guidePath="/maps/shadows-of-evil" />
    </div>
  );
}
