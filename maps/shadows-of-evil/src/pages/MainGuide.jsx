import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import ZoomImage from '../../../../shared/ui/ZoomImage';
import QuestReferenceLink from '../../../../shared/guide/QuestReferenceLink';
import { stepLinkHref } from '../../../../shared/guide/stepLinks';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import SymbolPicker from '../components/SymbolPicker';
import TramLine, { SHORT } from '../components/TramLine';
import steps from '../data/soeGuideSteps';
import references from '../data/stepDetails';
import station from '../assets/station-box.webp';
import city from '../assets/morg-city.webp';
import street from '../assets/morg-street.webp';
import { districts } from '../data/districts';
import '../styles/Sword.css';
import '../styles/Stage.css';

// Tools that stay open inside their step, so the step's reference does not repeat them.
const stepTools = { flag: 'flag-defense' };
const stepReferences = references.map(step => ({ ...step, refs: step.refs?.filter(ref => !ref.key || ref.key !== stepTools[step.id]) }));
const stepTool = id => references.find(step => step.id === id).refs.find(ref => ref.key === stepTools[id]).render();
const stationPhoto = { src: station, alt: 'The station electrical box for the final tram sequence' };

const paintings = import.meta.glob('../assets/stage/*.webp', { eager: true, import: 'default' });
const scenes = steps.map(({ id }) => id === 'rituals' ? city : paintings[`../assets/stage/${id}.webp`] ?? street);
// Older links point at a tool inside a step.
const inside = { districts: 0, 'district-flags': 4, 'flag-defense': 4 };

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

function FlagPlacements() {
  return (
    <section className="soe-flag-spots" id="district-flags" aria-labelledby="soe-flag-spots-title">
      <h3 id="soe-flag-spots-title" className="soe-sr">Flag placements</h3>
      <dl>
        {districts.map(({ name, flagSpots, room }) => (
          <div key={name}>
            <dt>{name} <small>Altar: {room}</small></dt>
            <dd><ol>{flagSpots.map(spot => <li key={spot}>{spot}</li>)}</ol></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

const tramPosts = [
  ['Canals', 'Human caller', 'Call the tram', 'Step off, turn Beast and shock the station box.'],
  ['Waterfront', 'Beast', 'Hold the rail blue', 'Shock the station box as the tram moves.'],
  ['Footlight', 'Beast', 'Hold the rail blue', 'Shock the station box as the tram moves.'],
  ['Junction', 'Fourth player in Beast', 'Wait for the Gateworm to disappear.', 'Shock all three Keepers.'],
];

function TramPosts() {
  return (
    <div className="soe-tram">
      <ZoomImage className="soe-landmark" src={station} alt={stationPhoto.alt} width={960} height={475} />
      <ul>
        {tramPosts.map(([stop, player, task, how]) => (
          <li key={stop}><div><h3>{stop}</h3><span>{player}</span></div><p><strong>{task}</strong> {how}</p></li>
        ))}
      </ul>
    </div>
  );
}

const sides = {
  rituals: <RitualItems />,
  flag: <FlagPlacements />,
  finale: <TramPosts />,
};
const extras = {
  pap: <p className="soe-counts"><span><strong>4</strong> Gateworms</span> <span><strong>~30 s</strong> Ritual</span></p>,
  shadowman: <p className="soe-counts"><span>Solo <strong>1 Keeper</strong></span> <span>Co-op <strong>4 Keepers</strong></span></p>,
};

function StepText({ index }) {
  const step = steps[index];
  return (
    <>
      <p className="soe-stage__count">Step {index + 1} of {steps.length}</p>
      <h2>{step.title}</h2>
      <p className="soe-step-goal">{step.goal}</p>
      {extras[step.id]}
      {step.id === 'flag' && stepTool('flag')}
      <div className="soe-step-links">
        {step.id === 'upgrade' && <Link to="/maps/shadows-of-evil/sword#upgrade">All four circles <FiArrowRight aria-hidden="true" /></Link>}
        {step.links.map(link => (
          <QuestReferenceLink key={link.section} reference={stepReferences[index]} map="shadows-of-evil"
            photo={step.id === 'finale' ? stationPhoto : undefined}
            to={stepLinkHref(link, step.id)} data-step-link={link.section}
            aria-label={link.label + ', step ' + (index + 1) + ': ' + step.title}>
            {link.label} <FiArrowRight aria-hidden="true" />
          </QuestReferenceLink>
        ))}
      </div>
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
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || document.querySelector('dialog[open]') || event.target.closest?.('input, select, textarea, iframe')) return;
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
    <div className="soe-stage" ref={stage} data-step={step.id}>
      <div className="soe-stage__scenes" aria-hidden="true">
        {scenes.map((src, i) => (shown.has(i) || i === index + 1) && <img key={steps[i].id} src={src} alt="" data-at={i === index ? 'here' : i < index ? 'past' : 'ahead'} />)}
      </div>
      <section key={step.id} id={step.id} className="soe-stage__step" aria-label={'Step ' + (index + 1) + ': ' + step.title}>
        {step.id === 'sword'
          ? <SymbolPicker>
            <StepText index={index} />
            <Link className="soe-to-sword" to="/maps/shadows-of-evil/sword#find">Where to find each symbol <FiArrowRight aria-hidden="true" /></Link>
          </SymbolPicker>
          : <><div className="soe-stage__text"><StepText index={index} />
            {step.id === 'finale' && <div className="soe-guide-end"><CompleteEasterEgg mapId="shadows-of-evil" /><Link to="/side-easter-eggs/soe">Side Easter Egg video <FiArrowRight aria-hidden="true" /></Link></div>}
          </div>{sides[step.id] && <div className={step.id === 'rituals' ? 'soe-stage__side' : 'soe-stage__strip'}>{sides[step.id]}</div>}</>}
      </section>
      <div className="soe-stage__go">
        {index > 0 && <Link {...stop(index - 1)} aria-label={'Back to ' + steps[index - 1].title}><FiArrowLeft aria-hidden="true" /> <span>Back</span></Link>}
        {steps[index + 1] && <Link className="soe-stage__next" {...stop(index + 1)} aria-label={'Next: ' + steps[index + 1].title}><span>Next: {SHORT[steps[index + 1].id]}</span> <FiArrowRight aria-hidden="true" /></Link>}
      </div>
      <TramLine steps={steps} index={index} stop={stop} />
    </div>
  );
}
