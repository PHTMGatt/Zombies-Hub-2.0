import React, { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import { fragmentId } from '../../../../shared/guide/useHashLanding';
import TramLine from '../components/TramLine';
import steps from '../data/mobLeanSteps';
import '../styles/Stage.css';

const paintings = import.meta.glob('../assets/stage/*.webp', { eager: true, import: 'default' });
const scenes = steps.map(({ id }) => paintings[`../assets/stage/${id}.webp`]);
const oldCrossings = { 1: 'key', 2: 'retriever', 3: 'skulls', 4: 'codes' };

export default function MobMain() {
  const { pathname, search, hash } = useLocation();
  const params = new URLSearchParams(search);
  // The hub rewrites ?ref= to a hash. Select the same scene even on the first render.
  const id = params.get('ref') || fragmentId(hash);
  // Old ?crossing=N and ?ref=<id> links become #<id> through the router, so the step's focus follows them too.
  if (params.has('crossing') || params.has('ref')) {
    const crossing = params.get('crossing');
    params.delete('crossing');
    params.delete('ref');
    const target = id || (Object.hasOwn(oldCrossings, crossing) && oldCrossings[crossing]);
    return <Navigate replace to={{ pathname, search: params.toString(), hash: target ? '#' + target : '' }} />;
  }
  const index = Math.max(0, steps.findIndex(step => step.id === id));
  return <MainGuide index={index} search={search} />;
}

function MainGuide({ index, search }) {
  useHashFocus();
  const navigate = useNavigate();
  const stage = useRef(null);
  const step = steps[index];
  const stop = i => ({ to: { search, hash: '#' + steps[i].id }, replace: true, state: { inPlaceSelection: true } });

  // Keep visited paintings mounted for Back and preload the next one.
  const [shown, setShown] = useState(() => new Set([index]));
  if (!shown.has(index)) setShown(new Set([...shown, index]));

  useEffect(() => {
    const keys = event => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
          event.target.isContentEditable || event.target.closest?.('input, select, textarea') || document.querySelector('dialog[open]')) return;
      const next = event.key === 'ArrowRight' ? index + 1 : event.key === 'ArrowLeft' ? index - 1 : -1;
      if (!steps[next]) return;
      event.preventDefault();
      const { to, ...options } = stop(next);
      navigate(to, options);
    };
    window.addEventListener('keydown', keys);
    return () => window.removeEventListener('keydown', keys);
  });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const node = stage.current;
    const drift = event => {
      if (event.pointerType === 'mouse') node.style.setProperty('--mx', (event.clientX / window.innerWidth * 2 - 1).toFixed(3));
    };
    node.addEventListener('pointermove', drift);
    return () => node.removeEventListener('pointermove', drift);
  }, []);

  return (
    <section className="mob-stage" ref={stage} data-step={step.id} aria-labelledby="mob-quest-title">
      <div className="mob-stage__scenes" aria-hidden="true">
        {scenes.map((src, i) => src && (shown.has(i) || i === index + 1) && (
          <img key={steps[i].id} src={src} alt="" data-at={i === index ? 'here' : i < index ? 'past' : 'ahead'} />
        ))}
      </div>
      <h2 id="mob-quest-title">Pop Goes the Weasel</h2>
      <section key={step.id} id={step.id} className="mob-stage__step" aria-labelledby="mob-step-title">
        <div className="mob-stage__text">
          <p className="mob-stage__count" aria-hidden="true">Step {index + 1} of {steps.length}</p>
          <h3 id="mob-step-title"><span className="visually-hidden">Step {index + 1}: </span>{step.title}</h3>
          <p className="mob-step-goal">{step.goal}</p>
          {step.id === 'showdown' && <CompleteEasterEgg mapId="mob-of-the-dead" />}
        </div>
        {step.list && <dl className="mob-places">
          {step.list.map(([place, what]) => <div key={place}><dt>{place}</dt><dd>{what}</dd></div>)}
        </dl>}
      </section>
      <div className="mob-stage__go">
        {index > 0 && <Link {...stop(index - 1)} aria-description={'Back to ' + steps[index - 1].title}>
          <FiArrowLeft aria-hidden="true" /> Back
        </Link>}
        {steps[index + 1] && <Link className="mob-stage__next" {...stop(index + 1)} aria-description={'Next: ' + steps[index + 1].title}>
          <span>Next: {steps[index + 1].label}</span> <FiArrowRight aria-hidden="true" />
        </Link>}
      </div>
      <TramLine steps={steps} index={index} stop={stop} />
    </section>
  );
}
