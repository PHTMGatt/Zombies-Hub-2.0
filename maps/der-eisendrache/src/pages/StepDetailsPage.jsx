import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import StepDetails, { stepAnchor } from '../../../../shared/guide/StepDetails';
import deStepDetails from '../data/stepDetails';
import FieldPhoto from '../components/FieldPhoto';
import crypt from '../assets/armory/wrath-of-the-ancients.webp';
import ritual from '../assets/armory/double-tap-bridge-keeper-location.webp';
import chest from '../assets/armory/boss-fight-damage-phase.webp';

const evidence = {
  'base-bow': { src: crypt, alt: 'The Family Crypt between Mission Control and the Undercroft' },
  'keeper-ritual': { src: ritual, alt: 'The Ghost Keeper beside the bridge at Double Tap' },
  'keeper-boss': { src: chest, alt: 'The orange damage window in the stunned Keeper’s chest', focus: [51, 43.5, 1.6] },
};

// Each quest title opens its numbered anchor here. Keep those anchors and the return paths stable.
export default function DeStepDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  const index = Math.max(0, deStepDetails.findIndex((_, i) => location.hash === '#' + stepAnchor(i)));
  const step = { ...deStepDetails[index], number: index + 1 };
  const photo = evidence[step.id];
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
      {photo && <details key={step.id} className="de-step-frame">
        <summary>Inspect the in-game {step.id === 'keeper-boss' ? 'damage window' : 'location'}</summary>
        <FieldPhoto {...photo} caption={photo.alt} />
        <a className="de-photo-credit" href="https://codzombiesguides.com/main-quests/black-ops-3/der-eisendrache" target="_blank" rel="noreferrer">Photo · COD Zombies Guides</a>
      </details>}
    </div>
  );
}
