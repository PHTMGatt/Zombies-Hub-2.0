import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import ZoomImage from '../../../../shared/ui/ZoomImage';
import QuestReferenceLink from '../../../../shared/guide/QuestReferenceLink';
import { stepLinkHref } from '../../../../shared/guide/stepLinks';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import { savedSymbols, symbolOf } from '../components/SymbolPicker';
import SymbolMark from '../components/SymbolMark';
import soeGuideSteps from '../data/soeGuideSteps';
import references from '../data/stepDetails';
import station from '../assets/station-box.webp';
import { districts } from '../data/districts';
import '../styles/MainGuideFlat.css';
import '../styles/Sword.css';

// Tools that stay open inside their step, so the step's reference does not repeat them.
const stepTools = { flag: 'flag-defense' };
const stepReferences = references.map(step => ({ ...step, refs: step.refs?.filter(ref => !ref.key || ref.key !== stepTools[step.id]) }));
const stepTool = id => references.find(step => step.id === id).refs.find(ref => ref.key === stepTools[id]).render();
// The sword has its own tab; its two steps here only point to it.
const swordParts = { sword: { hash: '', label: 'Pick your symbols and get the sword' }, upgrade: { hash: '#upgrade', label: 'Red circles and your Keeper' } };
const stationPhoto = { src: station, alt: 'The station electrical box for the final tram sequence' };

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

// The sword step shows this game's symbols, so the list answers "which three?" without leaving the page.
function YourSymbols() {
  const [picked] = useState(savedSymbols);
  return (
    <Link className="soe-step-art soe-step-art--symbols" to="/maps/shadows-of-evil/sword" aria-label="Your three symbols, pick or change them">
      {['Canals', 'Footlight', 'Waterfront'].map((name, index) => (
        <span key={name}>{picked[index] ? <SymbolMark symbol={symbolOf(picked[index])} /> : <em aria-hidden="true">?</em>}{name}</span>
      ))}
    </Link>
  );
}

function RedCircle() {
  const { photo, photoHeight } = districts.find(({ name }) => name === 'Waterfront');
  return <div className="soe-step-art"><ZoomImage className="soe-landmark" src={photo} width={960} height={photoHeight} alt="The Arch-Ovum circle in front of the Anvil Boxing Gym" /></div>;
}

const stepArt = { sword: <YourSymbols />, upgrade: <RedCircle /> };

function Step({ index, children }) {
  const step = soeGuideSteps[index];
  return (
    <li id={step.id} className={'flat-guide__step soe-step soe-' + step.id + (stepArt[step.id] ? ' soe-step--art' : '')}>
      <div className="soe-step-head">
        <span className="flat-guide__num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        <h2 className="flat-guide__title"><span className="flat-guide__sr soe-sr">Step {index + 1}: </span>{step.title}</h2>
      </div>
      <p className="soe-step-goal">{step.goal}</p>
      {children}
      {swordParts[step.id] ? <Link className="soe-to-sword" to={'/maps/shadows-of-evil/sword' + swordParts[step.id].hash}>{swordParts[step.id].label} <FiArrowRight aria-hidden="true" /></Link>
      : <div className="soe-step-links">
        {step.links.map(link => (
          <QuestReferenceLink key={link.section} reference={stepReferences[index]} map="shadows-of-evil"
            photo={step.id === 'finale' ? stationPhoto : undefined}
            to={stepLinkHref(link, step.id)} data-step-link={link.section}
            aria-label={link.label + ', step ' + (index + 1) + ': ' + step.title}>
            {link.label} <FiArrowRight aria-hidden="true" />
          </QuestReferenceLink>
        ))}
      </div>}
      {stepArt[step.id]}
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
  return (
    <div className="soe-shell soe-main soe-main--flat">
      <div className="soe-quest-title"><h2>Apocalypse Averted</h2><p>Solo through step six. The tram finale needs four players.</p></div>
      <div className="soe-main-route flat-guide">
        <ol className="soe-route" aria-label="Shadows of Evil">
          <Step index={0}><RitualItems /></Step>
          <Step index={1} />
          <Step index={2}>
            <p className="soe-counts"><span><strong>4</strong> Gateworms</span> <span><strong>~30 s</strong> Ritual</span></p>
          </Step>
          <Step index={3} />
          <Step index={4}>{stepTool('flag')}<FlagPlacements /></Step>
          <Step index={5}><p className="soe-counts"><span>Solo <strong>1 Keeper</strong></span> <span>Co-op <strong>4 Keepers</strong></span></p></Step>
          <Step index={6}><TramPosts /></Step>
        </ol>
        <div className="soe-guide-end">
          <CompleteEasterEgg mapId="shadows-of-evil" />
          <Link to="/side-easter-eggs/soe">Side Easter Egg video <FiArrowRight aria-hidden="true" /></Link>
        </div>
      </div>
    </div>
  );
}
