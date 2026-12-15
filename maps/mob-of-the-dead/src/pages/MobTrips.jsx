import React from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import { useRepeatHashLanding } from '../../../../shared/guide/useHashLanding';
import steps from '../data/mobLeanSteps';
import '../styles/MobMainFlat.css';
import '../styles/MobTrips.css';

const art = import.meta.glob('../assets/stage/*.webp', { eager: true, import: 'default' });
const pic = id => art['../assets/stage/' + id + '.webp'];
const oldCrossings = { 1: 'key', 2: 'retriever', 3: 'skulls', 4: 'codes' };
const parts = [
  { label: 'Trip 1', title: 'Key and plane', art: 'plane', ids: ['key', 'plane', 'trip-1'] },
  { label: 'Trip 2', title: 'Fuel and the Retriever', art: 'retriever', ids: ['retriever', 'trip-2'] },
  { label: 'Trip 3', title: 'Skulls and the spoon', art: 'skulls', ids: ['skulls', 'spoon', 'trip-3'] },
  { label: 'Finale', title: 'Codes and the bridge', art: 'showdown', ids: ['codes', 'audio', 'flight', 'showdown'] },
];
const number = Object.fromEntries(steps.map((s, i) => [s.id, i + 1]));
const byId = Object.fromEntries(steps.map(s => [s.id, s]));

// Tab 1, option 1: the old hero, then the quest in its bridge trips, each beside one painting.
export default function MobTrips() {
  useHashFocus();
  const { pathname, search, hash } = useLocation();
  const repeatJump = useRepeatHashLanding();
  const params = new URLSearchParams(search);
  if (params.has('crossing')) {
    const step = oldCrossings[params.get('crossing')];
    params.delete('crossing');
    return <Navigate replace to={{ pathname, search: params.toString(), hash: hash || (step ? '#' + step : '') }} />;
  }
  return <div className="mobt">
    <section className="mob-main-quest mobt__hero-wrap" aria-labelledby="mob-quest-title">
      <header className="mob-quest-intro">
        <h2 id="mob-quest-title">Pop Goes the Weasel</h2>
        <p className="mob-quest-setup"><strong>Original difficulty.</strong> Three bridge trips. Solo through the recordings. Finish with 2–4 players, including Weasel.</p>
        <nav className="mob-bridge-returns" aria-label="Resume after a bridge trip">
          <span>Back from the bridge?</span>
          {[['one', 'retriever', 'Retriever'], ['two', 'skulls', 'Skulls & spoon'], ['three', 'codes', 'Citadel codes']].map(([trip, id, label], index) =>
            <Link key={id} to={'#' + id} onClick={event => repeatJump(id, event)} aria-label={'Back from trip ' + trip + ': ' + label}>
              <small>Trip {index + 1}</small>{label}
            </Link>)}
        </nav>
      </header>
    </section>
    {parts.map((part, p) => <section key={part.label} className="mobt__part" aria-labelledby={'mobt-part-' + p}>
      <div className="mobt__art" aria-hidden="true"><img src={pic(part.art)} alt="" loading={p ? 'lazy' : 'eager'} /></div>
      <div className="mobt__steps">
        <p className="mobt__kicker">{part.label}</p>
        <h3 id={'mobt-part-' + p}>{part.title}</h3>
        <ol start={number[part.ids[0]]}>
          {part.ids.map(id => { const step = byId[id]; return <li id={id} key={id}>
            <span className="mobt__n" aria-hidden="true">{String(number[id]).padStart(2, '0')}</span>
            <div>
              <h4 aria-label={`Step ${number[id]}: ${step.title}`}>{step.title}</h4>
              <p>{step.goal}</p>
              {step.list && <dl>{step.list.map(([place, what]) => <div key={place}><dt>{place}</dt><dd>{what}</dd></div>)}</dl>}
            </div>
          </li>; })}
        </ol>
        {p === parts.length - 1 && <CompleteEasterEgg mapId="mob-of-the-dead" />}
      </div>
    </section>)}
  </div>;
}
