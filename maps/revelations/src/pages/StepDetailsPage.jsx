import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import StepDetails, { stepAnchor } from '../../../../shared/guide/StepDetails';
import revStepDetails from '../data/stepDetails';
import '../styles/MainGuide.css';

export default function RevStepDetails() {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const goTo = (anchor) => ({ pathname, search, hash: '#' + anchor });

  return <div className="rev-page rev-main-guide">
    <div className="rev-detail-layout">
      <aside className="rev-step-index">
        <nav aria-label="Quest step index">
          {revStepDetails.map((step, i) => <Link key={step.id} to={goTo(stepAnchor(i))}
            aria-current={hash === '#' + stepAnchor(i) ? 'location' : undefined}>
            <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>{step.title}
          </Link>)}
        </nav>
        <select aria-label="Jump to a quest step" value={hash.slice(1)} onChange={event => navigate(goTo(event.target.value))}>
          <option value="" disabled>Jump to a step</option>
          {revStepDetails.map((step, i) => <option key={step.id} value={stepAnchor(i)}>{i + 1}. {step.title}</option>)}
        </select>
      </aside>
      <StepDetails steps={revStepDetails} title="Step details" />
    </div>
  </div>;
}
