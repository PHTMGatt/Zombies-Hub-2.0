import React from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import FlatGuide from '../../../../shared/guide/FlatGuide';
import { useRepeatHashLanding } from '../../../../shared/guide/useHashLanding';
import mobGuideSteps from '../data/mobGuideSteps';
import { prisonerNumbers } from '../data/mobGuide';
import FlightChecklist from '../components/FlightChecklist';
import AudioTrail from '../components/AudioTrail';
import '../styles/MobMainFlat.css';

const oldCrossings = { 1: 'key', 2: 'retriever', 3: 'skulls', 4: 'codes' };

const landings = {
  retriever: 'Back from the first bridge trip',
  skulls: 'Back from the second bridge trip',
  codes: 'Back from the third bridge trip',
  flight: 'Co-op only · 2–4 players including Weasel',
};

function arrival(step) {
  return <>
    {landings[step.id] && <p className="mob-landing">{landings[step.id]}</p>}
    {step.id === 'codes' && <p className="mob-prisoner-numbers" aria-label={`Prisoner numbers: ${prisonerNumbers.join(', ')}`}>
      {prisonerNumbers.map((number, index) => <React.Fragment key={number}>
        {index > 0 && <i aria-hidden="true"> · </i>}<span>{number}</span>
      </React.Fragment>)}
    </p>}
  </>;
}

function runTools(step) {
  if (step.id === 'retriever') return <FlightChecklist crossing="trip-2" inline />;
  if (step.id === 'skulls') return <FlightChecklist crossing="trip-3" inline />;
  if (step.id === 'audio') return <AudioTrail compact />;
  return null;
}

export default function MobMain() {
  const { pathname, search, hash } = useLocation();
  const repeatJump = useRepeatHashLanding();
  const params = new URLSearchParams(search);
  if (params.has('crossing')) {
    const step = oldCrossings[params.get('crossing')];
    params.delete('crossing');
    return <Navigate replace to={{ pathname, search: params.toString(), hash: hash || (typeof step === 'string' ? '#' + step : '') }} />;
  }

  return (
    <section className="mob-main-quest" aria-labelledby="mob-quest-title">
      <header className="mob-quest-intro">
        <h2 id="mob-quest-title">Pop Goes the Weasel</h2>
        <p className="mob-quest-setup"><strong>Original difficulty.</strong> Three bridge trips. Solo through the recordings. Finish with 2–4 players, including Weasel.</p>
        <Link className="mob-resume" to="#skulls" onClick={event => repeatJump('skulls', event)}>Back from trip two? <strong>Skulls &amp; spoon ↓</strong></Link>
      </header>
      <FlatGuide label="Pop Goes the Weasel, full quest in order" steps={mobGuideSteps} renderStepLead={arrival} renderStepTools={runTools}
        footer={<CompleteEasterEgg mapId="mob-of-the-dead" />} />
    </section>
  );
}
