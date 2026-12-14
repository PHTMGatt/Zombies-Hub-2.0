import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import ZoomImage from '../../../../shared/ui/ZoomImage';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import SymbolPicker from '../components/SymbolPicker';
import { Circles, pages, ThingPage } from '../components/ThingPages';
import TramLine, { SHORT } from '../components/TramLine';
import steps from '../data/soeGuideSteps';
import references from '../data/stepDetails';
import city from '../assets/morg-city.webp';
import street from '../assets/morg-street.webp';
import { districts } from '../data/districts';
import '../styles/Sword.css';
import '../styles/Stage.css';

// Tools that stay open inside their step.
const stepTools = { flag: 'flag-defense' };
const stepTool = id => references.find(step => step.id === id).refs.find(ref => ref.key === stepTools[id]).render();

const paintings = import.meta.glob('../assets/stage/*.webp', { eager: true, import: 'default' });
const scenes = steps.map(({ id }) => id === 'rituals' ? city : paintings[`../assets/stage/${id}.webp`] ?? street);
// Older links point at a tool inside a step.
const inside = { districts: 0, 'flag-defense': 4 };
const moved = { 'district-flags': 'flag', 'flag-spots': 'flag', circles: 'upgrade' };
const sides = { rituals: RitualItems, upgrade: Circles };

function RitualItems() {
  const [selected, setSelected] = useState(() => {
    try { return Math.max(0, districts.findIndex(d => d.name === sessionStorage.getItem('soe-last-district'))); }
    catch { return 0; }
  });
  function selectDistrict(index) {
    setSelected(index);
    try { sessionStorage.setItem('soe-last-district', districts[index].name); } catch { /* The lookup also works offline without storage. */ }
  }
  const district = districts[selected];
  return (
    <section className="soe-district" id="districts" aria-label="District ritual items">
      <div className="soe-district-picker" aria-label="Choose a district" role="group">
        {districts.map(({ name }, index) => (
          <button key={name} onClick={() => selectDistrict(index)} type="button" aria-pressed={selected === index}>{name}</button>
        ))}
      </div>
      <div className="soe-district-scene" aria-live="polite">
        <ZoomImage className="soe-landmark" src={district.itemPhoto} width={850} height={491} alt={district.item + ' pickup in ' + district.name} />
        <div className="soe-district-note">
          <h3>{district.item}</h3>
          <p>{district.pickup}</p>
          <p className="soe-altar">Altar: <strong>{district.room}</strong>, {district.character}’s Keeper</p>
        </div>
      </div>
    </section>
  );
}

const extras = {
  pap: <p className="soe-counts"><span><strong>4</strong> Gateworms</span> <span><strong>~30 s</strong> Ritual</span></p>,
  shadowman: <p className="soe-counts"><span>Solo <strong>1 Keeper</strong></span> <span>Co-op <strong>4 Keepers</strong></span></p>,
};

function StepText({ index }) {
  const { search } = useLocation();
  const step = steps[index];
  return (
    <>
      <p className="soe-stage__count">Step {index + 1} of {steps.length}</p>
      <h2>{step.title}</h2>
      <p className="soe-step-goal">{step.goal}</p>
      {extras[step.id]}
      {step.id === 'flag' && stepTool('flag')}
      {step.links.length > 0 && <div className="soe-step-links">
        {step.links.map(({ section, label }) => (
          <Link key={section} to={{ search, hash: '#' + section }} data-step-link={section}>{label} <FiArrowRight aria-hidden="true" /></Link>
        ))}
      </div>}
    </>
  );
}

export default function MainGuide() {
  useHashFocus();
  const { hash, search } = useLocation();
  const navigate = useNavigate();
  const stage = useRef(null);
  const id = moved[hash.slice(1)] ?? hash.slice(1);
  const thing = Object.hasOwn(pages, id) ? pages[id] : null;
  const index = Math.max(0, inside[id] ?? steps.findIndex(step => step.id === (thing?.step ?? id)));
  const step = steps[index];
  const Side = sides[step.id];
  // A step changes in place: the address follows, the page does not jump.
  const stop = i => ({ to: { search, hash: '#' + steps[i].id }, replace: true, state: { inPlaceSelection: true } });
  // Keep every scene already shown, so going back is instant, and have the next one ready.
  const [shown, setShown] = useState(() => new Set([index]));
  if (!shown.has(index)) setShown(new Set([...shown, index]));

  useEffect(() => {
    const keys = event => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || document.querySelector('dialog[open]') || event.target.closest?.('input, select, textarea, iframe')) return;
      if (thing && event.key === 'Escape') { const { to, ...options } = stop(index); navigate(to, options); return; }
      if (thing) return;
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
    <div className="soe-stage" ref={stage} data-step={step.id} data-thing={thing ? id : undefined}>
      <div className="soe-stage__scenes" aria-hidden="true">
        {scenes.map((src, i) => (shown.has(i) || i === index + 1) && <img key={steps[i].id} src={src} alt="" data-at={i === index ? 'here' : i < index ? 'past' : 'ahead'} />)}
      </div>
      {thing ? <ThingPage key={id} id={id} /> : <section key={step.id} id={step.id} className="soe-stage__step" aria-label={'Step ' + (index + 1) + ': ' + step.title}>
        {step.id === 'sword'
          ? <SymbolPicker>
            <StepText index={index} />
          </SymbolPicker>
          : <><div className="soe-stage__text"><StepText index={index} />
            {step.id === 'finale' && <div className="soe-guide-end"><CompleteEasterEgg mapId="shadows-of-evil" /><Link to="/side-easter-eggs/soe">Side Easter Egg video <FiArrowRight aria-hidden="true" /></Link></div>}
          </div>{Side && <div className="soe-stage__side"><Side /></div>}</>}
      </section>}
      <div className="soe-stage__go">
        {thing && <Link className="soe-stage__back" {...stop(index)}><FiArrowLeft aria-hidden="true" /> <span>Back to step {index + 1}: {SHORT[step.id]}</span></Link>}
        {!thing && index > 0 && <Link {...stop(index - 1)} aria-label={'Back to ' + steps[index - 1].title}><FiArrowLeft aria-hidden="true" /> <span>Back</span></Link>}
        {!thing && steps[index + 1] && <Link className="soe-stage__next" {...stop(index + 1)} aria-label={'Next: ' + steps[index + 1].title}><span>Next: {SHORT[steps[index + 1].id]}</span> <FiArrowRight aria-hidden="true" /></Link>}
      </div>
      <TramLine steps={steps} index={index} stop={stop} />
    </div>
  );
}
