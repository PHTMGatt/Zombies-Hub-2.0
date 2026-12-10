import { bowLobbyRule } from '../data/bowReferences';
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import StepDetails, { stepAnchor } from '../../../../shared/guide/StepDetails';
import deStepDetails from '../data/stepDetails';
import FieldPhoto from '../components/FieldPhoto';
import TerminalMemory from '../components/TerminalMemory';
import useQuestRun from '../data/questRun';
import crypt from '../assets/armory/wrath-of-the-ancients.webp';
import ritual from '../assets/armory/double-tap-bridge-keeper-location.webp';
import panzer from '../assets/armory/panzer-ragnarok-part.webp';
import phone from '../assets/armory/quick-revive-phone-wisp.webp';
import tire from '../assets/armory/double-tap-car-wisp.webp';
import chest from '../assets/armory/boss-fight-damage-phase.webp';

const evidence = {
  'base-bow': { src: crypt, alt: 'The Family Crypt between Mission Control and the Undercroft' },
  gear: { src: panzer, alt: 'Encounter reference · a downed Panzersoldat in the snow' },
  'first-wisps': { src: phone, alt: 'Possible wisp object · phone on the table beside Quick Revive' },
  'second-wisps': { src: tire, alt: 'Possible wisp object · rear tire beside the Double Tap stairs' },
  'keeper-ritual': { src: ritual, alt: 'The Keeper beside the Double Tap bridge · Theatre location reference' },
  'keeper-boss': { src: chest, alt: 'The orange damage window in the stunned Keeper’s chest', focus: [51, 43.5, 1.6] },
};

function TerminalReference() {
  const { run, selectTerminal, changeLayout } = useQuestRun();
  return <TerminalMemory {...{run, selectTerminal, changeLayout}} />;
}

// Each quest title opens its numbered anchor here. Keep those anchors and the return paths stable.
export default function DeStepDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  const index = Math.max(0, deStepDetails.findIndex((_, i) => location.hash === '#' + stepAnchor(i)));
  const step = { ...deStepDetails[index], number: index + 1 };
  if (step.id === 'simon-vril') {
    step.refs = [{ type: 'custom', key: 'terminal-layout', render: () => <TerminalReference /> }, ...step.refs];
  }
  const photo = evidence[step.id];
  function choose(event) {
    navigate({ pathname: location.pathname, search: location.search, hash: event.target.value },
      { state: { ...location.state, inPlaceSelection: true }, preventScrollReset: true });
  }
  return (
    <div className="de-step-details">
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
      <nav className="de-detail-turn" aria-label="Adjacent quest steps">
        {[-1, 1].map(offset => {
          const next = index + offset;
          if (!deStepDetails[next]) return null;
          return <Link key={offset} to={{ pathname: location.pathname, search: location.search, hash: stepAnchor(next) }}
            state={{ ...location.state, inPlaceSelection: false }}>
            <small>{offset < 0 ? 'Previous step' : 'Next step'}</small>{deStepDetails[next].title}
          </Link>;
        })}
      </nav>
      <details className="de-lobby-setup">
        <summary>Before you start</summary>
        <p>{bowLobbyRule}</p>
        <p>Build the Shield / Ragnarok pieces as they become available, and finish your lobby’s bow requirement before the Keeper ritual.</p>
      </details>
    </div>
  );
}
