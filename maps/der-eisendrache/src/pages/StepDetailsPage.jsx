import React from 'react';
import StepDetails from '../../../../shared/guide/StepDetails';
import deStepDetails from '../data/stepDetails';

// Each quest title opens its numbered anchor here. Keep those anchors and the return paths stable.
export default function DeStepDetails() {
  return (
    <div className="de-step-details">
      <div className="step-details">
        <h2 className="step-details__title">Before you start</h2>
        <p>Ranked/online: one upgraded bow per player. Local/offline or unranked: all four bows.</p>
        <p>Build the Shield / Ragnarok pieces as they become available, and finish your lobby’s bow requirement before the Keeper ritual.</p>
      </div>
      <StepDetails steps={deStepDetails} title="Quest instructions" guidePath="/maps/der-eisendrache" />
    </div>
  );
}
