import React from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import FlatGuide from '../../../../shared/guide/FlatGuide';
import { useRepeatHashLanding } from '../../../../shared/guide/useHashLanding';
import mobGuideSteps from '../data/mobGuideSteps';
import PrisonerCodes from '../components/PrisonerCodes';
import { stepLinkHref } from '../../../../shared/guide/stepLinks';
import '../styles/MobSections.css';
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

  </>;
}

function CitadelPanel() {
  const lookup = (page, section) => stepLinkHref({ to: '/maps/mob-of-the-dead/' + page, section }, 'codes');
  return <div className="mob-citadel">
    <section aria-label="Dark panel">
      <h3>Still dark?</h3>
      <ul>
        <li>Return by chair after all three flights.</li>
        <li>Collect the <Link to={lookup('retriever-skulls', 'skulls')}>free Blundergat</Link> from the Warden’s desk.</li>
        <li>Take the <Link to={lookup('retriever-skulls', 'spoon')}>Cafeteria spoon</Link>.</li>
      </ul>
    </section>
    <section aria-label="Cycling panel">
      <h3>Numbers cycling?</h3>
      <PrisonerCodes />
      <p>A grey screen starts Ferguson’s recording.</p>
    </section>
  </div>;
}

function runTools(step) {
  if (step.id === 'retriever') return <FlightChecklist crossing="trip-2" inline />;
  if (step.id === 'skulls') return <FlightChecklist crossing="trip-3" inline />;
  if (step.id === 'codes') return <CitadelPanel />;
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
        <nav className="mob-bridge-returns" aria-label="Resume after a bridge trip">
          <span>Back from the bridge?</span>
          {[
            ['one', 'retriever', 'Retriever'],
            ['two', 'skulls', 'Skulls & spoon'],
            ['three', 'codes', 'Citadel codes'],
          ].map(([trip, id, label], index) => (
            <Link key={id} to={'#' + id} onClick={event => repeatJump(id, event)}
              aria-label={'Back from trip ' + trip + ': ' + label}>
              <small>Trip {index + 1}</small>{label}
            </Link>
          ))}
        </nav>
      </header>
      <FlatGuide label="Pop Goes the Weasel, full quest in order" steps={mobGuideSteps} renderStepLead={arrival} renderStepTools={runTools}
        footer={<CompleteEasterEgg mapId="mob-of-the-dead" />} />
    </section>
  );
}
