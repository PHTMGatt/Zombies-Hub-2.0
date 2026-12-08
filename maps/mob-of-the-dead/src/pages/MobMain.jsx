import React, { useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import QuestReferenceLink from '../../../../shared/guide/QuestReferenceLink';
import references from '../data/stepDetails';
import keyPhoto from '../assets/images/motd-warden-s-key-cafeteria-spawn.webp';
import chairs from '../assets/images/motd-electric-chairs.webp';
import panel from '../assets/images/motd-num-pad-locked-behind-cage.webp';
import FlatGuide from '../../../../shared/guide/FlatGuide';
import { stepLinkHref } from '../../../../shared/guide/stepLinks';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import mobGuideSteps from '../data/mobGuideSteps';
import FlightLog, { crossings } from '../components/FlightLog';
import '../styles/MobMainFlat.css';

const photos = {
  key: { src: keyPhoto, alt: 'The key hanging above the Cafeteria entrance' },
  'trip-1': { src: chairs, alt: 'The electric chairs on the Golden Gate Bridge' },
  codes: { src: panel, alt: 'The Citadel number panel behind its gate' },
};

const linkedSteps = mobGuideSteps.map(({ title, links, ...step }) => ({
  ...step,
  title: <QuestReferenceLink map="mob-of-the-dead" reference={references.find(ref => ref.id === step.id)}
    photo={photos[step.id]} to={stepLinkHref(links[0], step.id)} data-step-link={links[0].section}>{title}</QuestReferenceLink>,
}));

const retrieverStep = mobGuideSteps.find(step => step.id === 'retriever');
const retrieverUrl = stepLinkHref(retrieverStep.links[0], retrieverStep.id);

function crossingForLocation(hash, search) {
  const params = new URLSearchParams(search);
  let stepId = params.get('ref');
  if (hash.length > 1) {
    try { stepId = decodeURIComponent(hash.slice(1)); } catch { /* Ignore malformed bookmarks. */ }
  }
  const step = linkedSteps.findIndex(item => item.id === stepId);
  if (step >= 0) return crossings.findIndex(flight => step >= flight.start && step < flight.end);
  const index = Number(params.get('crossing')) - 1;
  return crossings[index] ? index : 0;
}

export default function MobMain() {
  const { hash, pathname, search } = useLocation();
  const navigate = useNavigate();
  const selected = crossingForLocation(hash, search);
  const tabs = useRef([]);

  function select(index) {
    if (selected === index) return;
    const params = new URLSearchParams(search);
    params.delete('ref');
    params.set('crossing', String(index + 1));
    navigate({ pathname, search: params.toString() }, { replace: true, state: { inPlaceSelection: true } });
  }

  function selectByKey(event, index) {
    const last = crossings.length - 1;
    const next = {
      ArrowRight: (index + 1) % crossings.length,
      ArrowLeft: (index + last) % crossings.length,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    tabs.current[next].focus({ preventScroll: true });
  }

  return (
    <section className="mob-main-flat" aria-labelledby="mob-flight-title">
      <header className="mob-crossing-switch">
        <h2 id="mob-flight-title">Icarus flight log</h2>
        <div className="mob-flight-picker" role="tablist" aria-label="Bridge crossing">
          {crossings.map((flight, index) => (
            <button key={flight.step} type="button" role="tab" id={`mob-crossing-${index}`}
              aria-controls={`mob-flight-${index}`} aria-selected={selected === index}
              aria-label={`${flight.name}, ${flight.tab}`} tabIndex={selected === index ? 0 : -1}
              onClick={() => select(index)} onKeyDown={(event) => selectByKey(event, index)}
              ref={(element) => { tabs.current[index] = element; }}>
              <span>{flight.numeral}</span> {flight.tab}
            </button>
          ))}
        </div>
      </header>
      <div className="mob-crossing-pages">
        {crossings.map((flight, index) => (
          <div key={flight.step} data-crossing={flight.step} role="tabpanel" id={`mob-flight-${index}`} aria-labelledby={`mob-crossing-${index}`}
            inert={selected !== index} aria-hidden={selected !== index} className="mob-crossing-page">
            <section className="mob-ledger" aria-labelledby={`mob-plan-${index}`}>
              <div className="mob-ledger__copy">
                <header className="mob-ledger__head">
                  <p>Pop Goes the Weasel <span aria-hidden="true">/</span> {flight.name}</p>
                  <h2 id={`mob-plan-${index}`}>{flight.title}</h2>
                  <div className="mob-ledger__range">Escape plan <span aria-hidden="true">·</span> Steps {flight.start + 1}–{flight.end} of {linkedSteps.length}</div>
                </header>
                <FlatGuide label={flight.name + ' escape plan'} start={flight.start + 1}
                  steps={linkedSteps.slice(flight.start, flight.end)}
                  footer={flight.end === linkedSteps.length && <CompleteEasterEgg mapId="mob-of-the-dead" />} />
              </div>
              {index < 2 && <Link className="mob-art-link" to={retrieverUrl}>
                Hell’s Retriever <span aria-hidden="true">↗</span>
              </Link>}
            </section>
            <FlightLog flight={flight} />
            <p className="mob-ledger__requirements"><strong>Original difficulty.</strong> The finale needs 2+ players. In a two- or three-player game, bring Weasel.</p>
          </div>
        ))}
      </div>
    </section>
  );
}
