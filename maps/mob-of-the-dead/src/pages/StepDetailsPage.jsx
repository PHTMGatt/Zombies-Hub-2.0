import React from 'react';
import StepDetails from '../../../../shared/guide/StepDetails';
import BackToStep from '../../../../shared/guide/BackToStep';
import mainSteps from '../data/mobGuideSteps';
import { mobPrerequisites } from '../data/mobGuide';
import mobStepDetails from '../data/stepDetails';

// Preserve the complete quest reference and its original #step-N bookmarks.
export default function MobStepDetails() {
  return (
    <>
      <BackToStep guidePath="/maps/mob-of-the-dead" steps={mainSteps} />
      <div className="mob-step-details">
        <div className="step-details">
          <h2 className="step-details__title">Before you start</h2>
          <p>Original difficulty only. Solo can go as far as the final flight; the finale needs two or more players.</p>
          <ul>{mobPrerequisites.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
        <StepDetails steps={mobStepDetails} title="Step details" />
      </div>
    </>
  );
}
