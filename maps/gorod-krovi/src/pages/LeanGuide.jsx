import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import StepLine from '../components/StepLine';
import steps from '../data/gorodLeanSteps';
import city from '../assets/GK_BG.webp';
import duel from '../assets/GK_Banner.webp';
import '../styles/Stage.css';

// Stand-in scenes until Astra's step paintings arrive: assets/stage/<step id>.webp wins when it exists.
const paintings = import.meta.glob('../assets/stage/*.webp', { eager: true, import: 'default' });
const stand = [duel, city]; // The header already shows GK_BG, so step 1 opens on the painting.
const scenes = steps.map(({ id }, i) => paintings[`../assets/stage/${id}.webp`] ?? stand[i % stand.length]);

// Gorod keeps no run store of its own, so with no step in the address the guide opens on step 1.
export default function LeanGuide() {
  useHashFocus();
  const { hash, search } = useLocation();
  const navigate = useNavigate();
  const index = Math.max(0, steps.findIndex(step => step.id === hash.slice(1)));
  const step = steps[index];
  const stop = i => ({ to: { search, hash: '#' + steps[i].id }, replace: true, state: { inPlaceSelection: true } });
  const [shown, setShown] = useState(() => new Set([index]));
  if (!shown.has(index)) setShown(new Set([...shown, index]));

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
    <div className="gks-stage" data-step={step.id}>
      <div className="gks-stage__scenes" aria-hidden="true">
        {scenes.map((src, i) => (shown.has(i) || i === index + 1) && <img key={steps[i].id} src={src} alt="" data-at={i === index ? 'here' : i < index ? 'past' : 'ahead'} />)}
      </div>
      <section key={step.id} id={step.id} className="gks-stage__step" aria-label={'Step ' + (index + 1) + ': ' + step.title}>
        <div className="gks-stage__text">
          <p className="gks-stage__count" aria-hidden="true">Step {index + 1} of {steps.length}</p>
          <h2><span className="visually-hidden">Step {index + 1}: </span>{step.title}</h2>
          <p className="gks-step-goal">{step.goal}</p>
          {step.list && <dl className="gks-places">{step.list.map(([place, what]) => <div key={place}><dt>{place}</dt><dd>{what}</dd></div>)}</dl>}
          {step.id === 'nikolai' && <div className="gks-guide-end"><CompleteEasterEgg mapId="gorod-krovi" /></div>}
        </div>
      </section>
      <div className="gks-stage__go">
        {index > 0 && <Link {...stop(index - 1)} aria-description={'Back to ' + steps[index - 1].title}><FiArrowLeft aria-hidden="true" /> <span>Back</span></Link>}
        {steps[index + 1] && <Link className="gks-stage__next" {...stop(index + 1)} aria-description={'Next: ' + steps[index + 1].title}><span>Next: {steps[index + 1].label}</span> <FiArrowRight aria-hidden="true" /></Link>}
      </div>
      <StepLine steps={steps} index={index} stop={stop} />
    </div>
  );
}
