import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import StepLine from '../components/StepLine';
import steps from '../data/deLeanSteps';
import useQuestRun from '../data/questRun';
import h0 from '../assets/images/DE-Header0.jpg';
import h1 from '../assets/images/DE-Header1.webp';
import h2 from '../assets/images/DE-Header2.jpg';
import h3 from '../assets/images/DE-Header3.webp';
import h4 from '../assets/images/DE-Header4.jpg';

import ravine from '../assets/images/castle-ravine.webp';
import '../styles/pages/Stage.css';

// Stand-in scenes until Astra's step paintings arrive (job CX-41): assets/stage/<step id>.webp wins when it exists.
const paintings = import.meta.glob('../assets/stage/*.webp', { eager: true, import: 'default' });
const stand = [h1, h3, ravine, h0, h2, h4];
const scenes = steps.map(({ id }, i) => paintings[`../assets/stage/${id}.webp`] ?? stand[i % stand.length]);

export default function LeanGuide() {
  useHashFocus();
  const { hash, search } = useLocation();
  const navigate = useNavigate();
  const { run, markVisit } = useQuestRun();
  // No step in the address: pick up the run where it was left (Resume).
  const entry = useRef(run.bookmark ?? run.last);
  const id = hash.slice(1) || entry.current;
  const index = Math.max(0, steps.findIndex(step => step.id === id));
  const step = steps[index];
  const stop = i => ({ to: { search, hash: '#' + steps[i].id }, replace: true, state: { inPlaceSelection: true } });
  const [shown, setShown] = useState(() => new Set([index]));
  if (!shown.has(index)) setShown(new Set([...shown, index]));
  useEffect(() => { markVisit?.(step.id); }, [step.id]);

  useEffect(() => {
    const keys = event => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || document.querySelector('dialog[open]') || event.target.closest?.('input, select, textarea')) return;
      const next = event.key === 'ArrowRight' ? index + 1 : event.key === 'ArrowLeft' ? index - 1 : -1;
      if (!steps[next]) return;
      const { to, ...options } = stop(next);
      navigate(to, options);
    };
    window.addEventListener('keydown', keys);
    return () => window.removeEventListener('keydown', keys);
  });

  return (
    <div className="des-stage" data-step={step.id}>
      <div className="des-stage__scenes" aria-hidden="true">
        {scenes.map((src, i) => (shown.has(i) || i === index + 1) && <img key={steps[i].id} src={src} alt="" data-at={i === index ? 'here' : i < index ? 'past' : 'ahead'} />)}
      </div>
      <section key={step.id} id={step.id} className="des-stage__step" aria-label={'Step ' + (index + 1) + ': ' + step.title}>
        <div className="des-stage__text">
          <p className="des-stage__count" aria-hidden="true">Step {index + 1} of {steps.length}</p>
          <h2><span className="visually-hidden">Step {index + 1}: </span>{step.title}</h2>
          <p className="des-step-goal">{step.goal}</p>
          {step.list && <dl className="des-places">{step.list.map(([place, what]) => <div key={place}><dt>{place}</dt><dd>{what}</dd></div>)}</dl>}
          {step.id === 'ending' && <div className="des-guide-end"><CompleteEasterEgg mapId="der-eisendrache" /></div>}
        </div>
      </section>
      <div className="des-stage__go">
        {index > 0 && <Link {...stop(index - 1)} aria-description={'Back to ' + steps[index - 1].title}><FiArrowLeft aria-hidden="true" /> <span>Back</span></Link>}
        {steps[index + 1] && <Link className="des-stage__next" {...stop(index + 1)} aria-description={'Next: ' + steps[index + 1].title}><span>Next: {steps[index + 1].label}</span> <FiArrowRight aria-hidden="true" /></Link>}
      </div>
      <StepLine steps={steps} index={index} stop={stop} />
    </div>
  );
}
