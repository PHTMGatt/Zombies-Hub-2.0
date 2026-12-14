import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import ZoomImage from '../../../../shared/ui/ZoomImage';
import QuestReferenceLink from '../../../../shared/guide/QuestReferenceLink';
import { stepLinkHref } from '../../../../shared/guide/stepLinks';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import { fragmentId, useRepeatHashLanding } from '../../../../shared/guide/useHashLanding';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import soeGuideSteps from '../data/soeGuideSteps';
import { actFor, acts } from '../data/acts';
import references from '../data/stepDetails';
import station from '../assets/station-box.webp';
import { districts } from '../data/districts';
import '../styles/MainGuideFlat.css';

// Tools that stay open inside their step, so the step's reference does not repeat them.
const stepTools = { sword: 'train-note', upgrade: 'keeper', flag: 'flag-defense' };
const stepReferences = references.map(step => ({ ...step, refs: step.refs?.filter(ref => !ref.key || ref.key !== stepTools[step.id]) }));
const stepTool = id => references.find(step => step.id === id).refs.find(ref => ref.key === stepTools[id]).render();
const stationPhoto = { src: station, alt: 'The station electrical box for the final tram sequence' };

// The playbill is the guide's switch: the act in the address (#sword, #flag...) is the one on stage.
function useAct() {
  const { hash } = useLocation();
  const wanted = actFor(fragmentId(hash));
  const [act, setAct] = useState(wanted ?? 0);
  // A link to something outside the quest leaves the current act on stage.
  if (wanted !== null && wanted !== act) setAct(wanted);
  return wanted ?? act;
}

function Playbill({ act, repeatJump }) {
  return (
    <aside className="soe-playbill">
      <div className="soe-playbill__bill">
        <h2>Apocalypse Averted</h2>
        <p>Main Easter Egg. Four players for the tram finale and Summoning Key icon.</p>
      </div>
      <nav className="soe-acts" aria-label="Quest acts" data-pinned>
        {acts.map(({ number, title, shortTitle, steps: [first] }, index) => (
          <Link to={'#' + first} key={first} aria-current={index === act ? 'step' : undefined} onClick={event => repeatJump(first, event)}>
            <i aria-hidden="true">{number}</i><span className="soe-act-title">{title}</span><span className="soe-act-short">{shortTitle}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}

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
      <h3 id="soe-flag-spots-title">Flag placements</h3>
      <dl>
        {districts.map(({ name, flagSpots, room }) => (
          <div key={name}>
            <dt>{name}<small>Altar: {room}</small></dt>
            <dd><ol>{flagSpots.map(spot => <li key={spot}>{spot}</li>)}</ol></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Step({ index, act, children }) {
  const step = soeGuideSteps[index];
  return (
    <li id={step.id} className={'flat-guide__step soe-step soe-' + step.id} hidden={!acts[act].steps.includes(step.id)}>
      <div className="soe-step-head">
        <span className="flat-guide__num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        <h2 className="flat-guide__title"><span className="flat-guide__sr soe-sr">Step {index + 1}: </span>{step.title}</h2>
      </div>
      <p className="soe-step-goal">{step.goal}</p>
      {children}
      <div className="soe-step-links">
        {step.links.map(link => (
          <QuestReferenceLink key={link.section} reference={stepReferences[index]} map="shadows-of-evil"
            photo={step.id === 'finale' ? stationPhoto : undefined}
            to={stepLinkHref(link, step.id)} data-step-link={link.section}
            aria-label={link.label + ', step ' + (index + 1) + ': ' + step.title}>
            {link.label} <FiArrowRight aria-hidden="true" />
          </QuestReferenceLink>
        ))}
      </div>
    </li>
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

export default function MainGuide() {
  useHashFocus();
  const repeatJump = useRepeatHashLanding();
  const act = useAct();
  const next = acts[act + 1];
  return (
    <div className="soe-shell soe-main">
      <Playbill act={act} repeatJump={repeatJump} />
      <div className="soe-main-route flat-guide">
        <ol className="soe-route" aria-label="Shadows of Evil">
          <Step index={0} act={act}><RitualItems /></Step>
          <Step index={1} act={act}>
            <div className="soe-tram-line">
              <p><span className="soe-sr">Symbols 1 and 2: </span>Waterfront → Footlight</p>
              <p><span className="soe-sr">Symbol 3: </span>Footlight → Canals</p>
            </div>
            {stepTool('sword')}
            <p className="soe-charge"><strong>12 souls per statue</strong> Rift · Footlight alley · Ruby Rabbit stairs · Waterfront ruined building</p>
          </Step>
          <Step index={2} act={act}>
            <p className="soe-counts"><span><strong>4</strong> Gateworms</span> <span><strong>~30 s</strong> Ritual</span></p>
          </Step>
          <Step index={3} act={act}>{stepTool('upgrade')}</Step>
          <Step index={4} act={act}>{stepTool('flag')}<FlagPlacements /></Step>
          <Step index={5} act={act}><p className="soe-counts"><span>Solo <strong>1 Keeper</strong></span> <span>Co-op <strong>4 Keepers</strong></span></p></Step>
          <Step index={6} act={act}><TramPosts /></Step>
        </ol>
        {next
          ? <Link className="soe-next-act" to={'#' + next.steps[0]}><span>Next act</span> {next.title} <FiArrowRight aria-hidden="true" /></Link>
          : <div className="soe-guide-end">
            <CompleteEasterEgg mapId="shadows-of-evil" />
            <Link to="/side-easter-eggs/soe">Side Easter Egg video <FiArrowRight aria-hidden="true" /></Link>
          </div>}
      </div>
    </div>
  );
}
