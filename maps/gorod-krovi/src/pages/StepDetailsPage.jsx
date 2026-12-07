import React from 'react';
import StepDetails from '../../../../shared/guide/StepDetails';
import { gorodPrerequisites } from '../data/gorodRun';
import gorodStepDetails from '../data/stepDetails';

// Quest titles and legacy URLs land on their numbered reference sections.
export default function GorodStepDetails() {
  return (
    <div className="gorod-step-details">
      <div className="step-details">
        <h2 className="step-details__title">Before you start</h2>
        <ul>{gorodPrerequisites.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
      <StepDetails steps={gorodStepDetails} title="Step details" />
    </div>
  );
}
