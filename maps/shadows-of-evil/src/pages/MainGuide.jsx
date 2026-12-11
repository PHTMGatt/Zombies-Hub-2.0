import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import ZoomImage from '../../../../shared/ui/ZoomImage';
import QuestReferenceLink from '../../../../shared/guide/QuestReferenceLink';
import { stepLinkHref } from '../../../../shared/guide/stepLinks';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import { useRepeatHashLanding } from '../../../../shared/guide/useHashLanding';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import soeGuideSteps from '../data/soeGuideSteps';
import references from '../data/stepDetails';
import station from '../assets/station-box.webp';
import { districts } from '../data/districts';
import FlagDefense, { currentRun as readFlagRun } from '../components/FlagDefense';
import '../styles/MainGuideFlat.css';

const acts = [
  ['I', 'District rituals', 'Rituals', 'rituals'],
  ['II', 'Sword & Rift', 'Sword & Rift', 'sword'],
  ['III', 'Flag & Shadowman', 'Flag & boss', 'flag'],
  ['IV', 'Tram finale', 'Tram finale', 'finale'],
];
const stationPhoto = { src: station, alt: 'The station electrical box for the final tram sequence' };

function Playbill({ repeatJump }) {
  return (
    <aside className="soe-playbill">
      <p className="soe-eyebrow">Main Easter Egg</p>
      <h2>Apocalypse Averted</h2>
      <p>Four players for the tram finale and Summoning Key icon.</p>
      <nav aria-label="Jump to a quest phase">
        {acts.map(([number, title, shortTitle, id]) => (
          <Link to={'#' + id} key={id} onClick={event => repeatJump(id, event)}><i aria-hidden="true">{number}</i><span className="soe-phase-title">{title}</span><span className="soe-phase-short">{shortTitle}</span><FiArrowRight aria-hidden="true" /></Link>
        ))}
      </nav>
    </aside>
  );
}

function DistrictReference() {
  const { hash } = useLocation();
  const lookupFlags = hash === '#district-flags';
  return <DistrictPanel key={lookupFlags ? 'flag' : 'ritual'} lookupFlags={lookupFlags} />;
}

function DistrictPanel({ lookupFlags }) {
  const [selected, setSelected] = useState(() => {
    if (lookupFlags) return districts.findIndex(d => d.name === readFlagRun().district);
    try { return Math.max(0, districts.findIndex(d => d.name === sessionStorage.getItem('soe-last-district'))); }
    catch { return 0; }
  });
  function selectDistrict(index) {
    setSelected(index);
    if (lookupFlags) return;
    try { sessionStorage.setItem('soe-last-district', districts[index].name); } catch { /* The lookup also works offline without storage. */ }
  }
  const [view, setView] = useState('item');
  const district = districts[selected];
  const itemView = view === 'item';
  const flagRoute = district.flagSpots.join(' → ') + ' → ' + district.room;
  return (
    <section className="soe-district" id="districts" aria-labelledby="soe-districts-title">
      <div id="district-flags" className="soe-reference-head">
        <h3 id="soe-districts-title">{lookupFlags ? 'District flag placements' : 'District reference'}</h3>
        {lookupFlags && <Link className="soe-inline-jump" to="#flag">Return to flag defense ↓</Link>}
      </div>
      <div className="soe-district-picker" aria-label="Choose a district" role="group">
        {districts.map(({ name, character }, index) => (
          <button key={name} onClick={() => selectDistrict(index)} type="button" aria-label={name} aria-pressed={selected === index}>
            {name}<small>{character}</small>
          </button>
        ))}
      </div>
      {lookupFlags && <p className="soe-flag-address"><strong>{district.name}</strong>{flagRoute}</p>}
      {!lookupFlags && <div className="soe-district-scene" aria-live="polite">
        <div className="soe-district-evidence">
          <ZoomImage className="soe-landmark" src={itemView ? district.itemPhoto : district.photo}
            width={itemView ? 850 : 960} height={itemView ? 491 : district.photoHeight}
            alt={itemView ? district.item + ' pickup in ' + district.name : district.name + ' Arch-Ovum circle.'} />
          <div className="soe-photo-picker" role="group" aria-label="Reference photograph">
            <button type="button" aria-pressed={itemView} onClick={() => setView('item')}>Ritual item</button>
            <button type="button" aria-pressed={!itemView} onClick={() => setView('circle')}>Arch-Ovum circle</button>
          </div>
        </div>
        <div className="soe-district-note">
          <p className="soe-keeper">{district.character}’s Keeper</p>
          <h4>{district.room}</h4>
          <dl className="soe-fields">
            <div><dt>{district.item}</dt><dd>{district.pickup}</dd></div>
            <div><dt>Arch-Ovum circle</dt><dd>{district.circle}</dd></div>
            {!lookupFlags && <div><dt>Flag placements</dt><dd>{flagRoute}</dd></div>}
          </dl>
        </div>
      </div>}
    </section>
  );
}

function Step({ index, children }) {
  const step = soeGuideSteps[index];
  return (
    <li id={step.id} className={'flat-guide__step soe-step soe-' + step.id}>
      <div className="soe-step-head">
        <span className="flat-guide__num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        <h2 className="flat-guide__title"><span className="flat-guide__sr soe-sr">Step {index + 1}: </span>{step.title}</h2>
      </div>
      <p className="soe-step-goal">{step.goal}</p>
      {children}
      <div className="soe-step-links">
        {step.links.map(link => (
          <QuestReferenceLink key={link.section} reference={references[index]} map="shadows-of-evil"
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

function TramPosts() {
  return (
    <div className="soe-tram">
      <div className="soe-tram-stations">
        <div><span>Canals · Human caller</span><strong>Call the tram</strong><p>Step off, turn Beast and shock the station box.</p></div>
        <div><span>Waterfront · Beast</span><strong>Hold the rail blue</strong><p>Shock the station box as the tram moves.</p></div>
        <div><span>Footlight · Beast</span><strong>Hold the rail blue</strong><p>Shock the station box as the tram moves.</p></div>
      </div>
      <div className="soe-tram-signal">
        <ZoomImage className="soe-landmark" src={station} alt={stationPhoto.alt} width={960} height={475} />
        <div className="soe-junction-cue"><span>Junction · Fourth player in Beast</span><p><strong>Wait for the Gateworm to disappear.</strong> Shock all three Keepers.</p></div>
      </div>
    </div>
  );
}

export default function MainGuide() {
  useHashFocus();
  const repeatJump = useRepeatHashLanding();
  return (
    <div className="soe-shell soe-main">
      <Playbill repeatJump={repeatJump} />
      <div className="soe-main-route flat-guide">
        <ol className="soe-route" aria-label="Shadows of Evil">
          <Step index={0}><DistrictReference /></Step>
          <Step index={1}>
            <div className="soe-symbol-strip">
              <div><span>Tram symbols 1–2</span><strong>Waterfront → Footlight</strong></div>
              <div><span>Tram symbol 3</span><strong>Footlight → Canals</strong></div>
            </div>
            {references[1].refs.find(ref => ref.key === 'train-note').render()}
            <div className="soe-charge"><strong>12 souls per statue</strong><p>Rift · Footlight alley · Ruby Rabbit stairs · Waterfront ruined building</p></div>
          </Step>
          <Step index={2}>
            <div className="soe-gate-count"><strong>4</strong><span>Gateworms</span><strong>~30 s</strong><span>Ritual</span></div>
          </Step>
          <Step index={3}>{references[3].refs.find(ref => ref.key === 'keeper').render()}</Step>
          <Step index={4}><FlagDefense /><Link className="soe-inline-jump" to="#district-flags" onClick={event => repeatJump('district-flags', event)}>Look up district flag placements ↑</Link></Step>
          <Step index={5}><div className="soe-boss-players"><span>Solo <b>1 Keeper</b></span><span>Co-op <b>4 Keepers</b></span></div></Step>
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
