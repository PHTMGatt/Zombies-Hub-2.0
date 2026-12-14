import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import StepDetails from '../../../../shared/guide/StepDetails';
import { gorodPrerequisites } from '../data/gorodRun';
import steps from '../data/stepDetails';

export default function GorodStepDetails() {
  const { search } = useLocation();
  return <div className="gorod-step-details">
    <header className="gk-sheet-head"><p className="gk-label">Love and War · Field manual</p><h2>Before you start</h2></header>
    <ul className="gk-prereqs">{gorodPrerequisites.map(item => <li key={item}>{item}</li>)}</ul>
    <div className="gk-step-layout">
      <StepDetails steps={steps} title="Step details" guidePath="/maps/gorod-krovi" />
      <nav className="gk-step-index" aria-label="Jump to detailed instructions">
        <h3 className="gk-label">Jump to step</h3>
        {steps.map((step,i) => <Link key={step.id} to={{search, hash: 'step-' + (i+1)}}>{String(i+1).padStart(2,'0')} · {step.title}</Link>)}
      </nav>
    </div>
  </div>;
}
