import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import SymbolPicker from '../components/SymbolPicker';
import TramLine, { SHORT } from '../components/TramLine';
import steps from '../data/soeGuideSteps';
import city from '../assets/morg-city.webp';
import street from '../assets/morg-street.webp';
import '../styles/Sword.css';
import '../styles/Stage.css';

const paintings = import.meta.glob('../assets/stage/*.webp', { eager: true, import: 'default' });
const scenes = steps.map(({ id }) => id === 'rituals' ? city : paintings[`../assets/stage/${id}.webp`] ?? street);
// Older links point at a tool inside a step.
const inside = { districts: 0, 'district-flags': 4, 'flag-defense': 4 };

function StepText({ index }) {
  const step = steps[index];
  return (
    <>
      <p className="soe-stage__count" aria-hidden="true">Step {index + 1} of {steps.length}</p>
      <h2><span className="visually-hidden">Step {index + 1}: </span>{step.title}</h2>
      <p className="soe-step-goal">{step.goal}</p>
      {step.list && <dl className="soe-places">{step.list.map(([place, what]) => <div key={place}><dt>{place}</dt><dd>{what}</dd></div>)}</dl>}
    </>
  );
}

export default function MainGuide() {
  useHashFocus();
  const { hash, search } = useLocation();
  const navigate = useNavigate();
  const stage = useRef(null);
  const id = hash.slice(1);
  const index = Math.max(0, inside[id] ?? steps.findIndex(step => step.id === id));
  const step = steps[index];
  // A step changes in place: the address follows, the page does not jump.
  const stop = i => ({ to: { search, hash: '#' + steps[i].id }, replace: true, state: { inPlaceSelection: true } });
  // Keep every scene already shown, so going back is instant, and have the next one ready.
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

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const node = stage.current;
    const drift = event => { if (event.pointerType === 'mouse') node.style.setProperty('--mx', (event.clientX / window.innerWidth * 2 - 1).toFixed(3)); };
    node.addEventListener('pointermove', drift);
    return () => node.removeEventListener('pointermove', drift);
  }, []);

  return (
    <div className="soe-stage" ref={stage} data-step={step.id} data-own-arrows>
      <div className="soe-stage__scenes" aria-hidden="true">
        {scenes.map((src, i) => (shown.has(i) || i === index + 1) && <img key={steps[i].id} src={src} alt="" data-at={i === index ? 'here' : i < index ? 'past' : 'ahead'} />)}
      </div>
      <section key={step.id} id={step.id} className="soe-stage__step" aria-label={'Step ' + (index + 1) + ': ' + step.title}>
        {step.id === 'sword'
          ? <SymbolPicker><StepText index={index} /></SymbolPicker>
          : <div className="soe-stage__text"><StepText index={index} />
            {step.id === 'finale' && <div className="soe-guide-end"><CompleteEasterEgg mapId="shadows-of-evil" /></div>}
          </div>}
      </section>
      <div className="soe-stage__go">
        {index > 0 && <Link {...stop(index - 1)} aria-description={'Back to ' + steps[index - 1].title}><FiArrowLeft aria-hidden="true" /> <span>Back</span></Link>}
        {steps[index + 1] && <Link className="soe-stage__next" {...stop(index + 1)} aria-description={'Next: ' + steps[index + 1].title}><span>Next: {SHORT[steps[index + 1].id]}</span> <FiArrowRight aria-hidden="true" /></Link>}
      </div>
      <TramLine steps={steps} index={index} stop={stop} />
    </div>
  );
}
