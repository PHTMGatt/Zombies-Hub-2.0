import React from 'react';
import { Link } from 'react-router-dom';
import StepDetails from '../../../../shared/guide/StepDetails';
import { BASE } from '../components/IslandField';
import zetsStepDetails from '../data/stepDetails';

export default function ZetsStepDetails() {
  return (
    <div className="zets-step-details island-frame island-support">
      <aside className="island-step-index" aria-label="Jump to a step">
        <p className="island-label">Quest index</p>
        <ol>{zetsStepDetails.map((step, i) => <li key={step.id}><Link to={`#step-${i + 1}`}>{step.title}</Link></li>)}</ol>
      </aside>
      <StepDetails steps={zetsStepDetails} title="Step details" guidePath={BASE} />
    </div>
  );
}
