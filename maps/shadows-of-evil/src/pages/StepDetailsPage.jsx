import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import StepDetails from '../../../../shared/guide/StepDetails';
import soeStepDetails from '../data/stepDetails';
import { returnToRun } from '../data/speedRun';
import '../styles/MainGuideFlat.css';

export default function SoeStepDetails() {
  const { search } = useLocation();
  const resume = returnToRun(search);
  return (
    <div className="soe-shell soe-step-details">
      <aside className="soe-playbill">
        <h2>Step details</h2>
        <p>Solo can defeat the Shadowman. The final train sequence and full ending require four players.</p>
        <nav className="soe-detail-index" aria-label="Jump to a quest reference">
          <Link to={{ search, hash: '#step-1' }}>Rituals &amp; symbols</Link>
          <Link to={{ search, hash: '#step-4' }}>Character Keeper</Link>
          <Link to={{ search, hash: '#step-5' }}>Flag placements</Link>
          <Link to={{ search, hash: '#step-7' }}>Tram assignments</Link>
        </nav>
      </aside>
      <StepDetails steps={soeStepDetails} returnLink={resume} title={null} guidePath="/maps/shadows-of-evil" />
    </div>
  );
}
