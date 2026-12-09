import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import StepDetails, { stepAnchor } from '../../../../shared/guide/StepDetails';
import deStepDetails from '../data/stepDetails';

// Each quest title opens its numbered anchor here. Keep those anchors and the return paths stable.
export default function DeStepDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  const index = Math.max(0, deStepDetails.findIndex((_, i) => location.hash === '#' + stepAnchor(i)));
  const step = { ...deStepDetails[index], number: index + 1 };
  function choose(event) {
    navigate({ pathname: location.pathname, search: location.search, hash: event.target.value },
      { state: { ...location.state, inPlaceSelection: true }, preventScrollReset: true });
  }
  return (
    <div className="de-step-details">
      <div className="step-details">
        <h2 className="step-details__title">Before you start</h2>
        <p>Ranked/online: one upgraded bow per player. Local/offline or unranked: all four bows.</p>
        <p>Build the Shield / Ragnarok pieces as they become available, and finish your lobby’s bow requirement before the Keeper ritual.</p>
      </div>
      <label className="de-reference-picker">Quest step
        <select value={stepAnchor(index)} onChange={choose}>
          {deStepDetails.map((item, i) => <option value={stepAnchor(i)} key={item.id}>{i + 1}. {item.title}</option>)}
        </select>
      </label>
      <StepDetails steps={[step]} title="Quest instructions" guidePath="/maps/der-eisendrache" />
    </div>
  );
}
