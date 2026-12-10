import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import StepDetails from '../../../../shared/guide/StepDetails';
import { BASE } from '../components/IslandField';
import zetsStepDetails from '../data/stepDetails';

export default function ZetsStepDetails() {
  const { search } = useLocation();
  return (
    <div className="zets-step-details island-frame island-support">
      <aside className="island-step-index" aria-label="Jump to a step">
        <p className="island-label">Quest index</p>
        <ol>{zetsStepDetails.map((step, i) => <li key={step.id}><Link to={{ search, hash: `#step-${i + 1}` }}>{step.title}</Link></li>)}</ol>
      </aside>
      <StepDetails steps={zetsStepDetails} title="Step details" guidePath={BASE} />
    </div>
  );
}
