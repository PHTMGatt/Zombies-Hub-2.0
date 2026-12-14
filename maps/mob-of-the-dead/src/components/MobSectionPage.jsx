import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import BackToStep from '../../../../shared/guide/BackToStep';
import { stepOrigin } from '../../../../shared/guide/stepLinks';
import { useRepeatHashLanding } from '../../../../shared/guide/useHashLanding';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import detailedSteps from '../data/stepDetails';
import { mobRun, roofAccess, blueSkulls, skullThrowRule } from '../data/mobGuide';
import mainSteps from '../data/mobGuideSteps';
import useMobChecklist from './useMobChecklist';
import FlightChecklist from './FlightChecklist';
import PrisonerCodes from './PrisonerCodes';
import AudioTrail from './AudioTrail';
import MobPhoto from './MobPhoto';
import keySpawn from '../assets/images/motd-warden-s-key-cafeteria-spawn.webp';
import schematic from '../../../../apps/hub/src/assets/images/BO2/Mob_Of_The_Dead.webp';
import cerberus from '../assets/images/alcatraz-cerberus-cellblock.webp';
import chairs from '../assets/images/motd-electric-chairs.webp';
import panel from '../assets/images/motd-num-pad-locked-behind-cage.webp';
import '../styles/MobSections.css';

const sectionPhotos = {
  key: { src: schematic, alt: 'Weasel’s hand-drawn plan for Icarus' },
  retriever: { src: cerberus, alt: 'Illustration of the flaming Cerberus head in an Alcatraz cellblock' },
  codes: { src: panel, alt: 'The three-digit Citadel number panel behind its cage' },
  flight: { src: chairs, alt: 'The electric chairs on the Golden Gate Bridge' },
};

const fieldNotes = {
  key: 'Afterlife basics',
  plane: 'Part tips',
  'trip-1': 'Fuel cans faster',
  skulls: 'Throw tips',
};

// Lead with the location when the source line begins with one.
function LocationLine({ text }) {
  const divider = text.indexOf(': ');
  if (divider < 0) return text;
  return <><strong>{text.slice(0, divider + 1)}</strong>{text.slice(divider + 1)}</>;
}

function SkullChecklist() {
  const { checked, save, clear } = useMobChecklist('zh-mob-blue-skulls', blueSkulls);
  return <>
    <p>{skullThrowRule}</p>
    <fieldset className="mob-flight-check">
      <legend>Blue skulls collected</legend>
      <div className="mob-flight-check__count" aria-live="polite">{checked.size} / {blueSkulls.length}</div>
      {blueSkulls.map(({ name, detail, aim }) => (
        <label key={name}>
          <input type="checkbox" checked={checked.has(name)} onChange={event => save(name, event.target.checked)} />
          <span><strong>{name}:</strong> {detail}{aim && ' ' + aim}</span>
        </label>
      ))}
      {checked.size > 0 && <button type="button" onClick={clear}>Clear skulls</button>}
    </fieldset>
  </>;
}

const earlierAnchors = { plane: 'parts', 'trip-1': 'trips', retriever: 'heads' };

function Entry({ step, back, showKeyPhoto }) {
  const index = mobRun.findIndex(({ id }) => id === step.id);
  const reference = detailedSteps.find(({ id }) => id === step.id);
  const name = fieldNotes[step.id];
  const extra = name && reference.refs?.find((item) => item.label === name || item.items?.some((line) => line.k === name));
  const notes = ['spoon', 'skulls', 'codes'].includes(step.id)
    ? reference.problems?.filter((line) => !step.details.includes(line)) : [];
  const titleId = earlierAnchors[step.id] || `mob-entry-${step.id}`;

  return (
    <section className="mob-sheet-step" id={step.id} aria-labelledby={titleId}>
      <header className="mob-sheet-step__heading">
        <span>{String(index + 1).padStart(2, '0')}</span>
        <h3 id={titleId}>{step.title}</h3>
      </header>
      {back}
      {showKeyPhoto && <MobPhoto src={keySpawn} width={850} height={426}
        alt="The hanging key circled above the Cafeteria entrance" />}
      {step.id === 'codes' ? <PrisonerCodes /> : <p>{step.summary}</p>}
      {step.id === 'plane' ? <>
        <FlightChecklist crossing="plane" />
        <p><LocationLine text={roofAccess} /></p>
      </> : step.id === 'skulls' ? <SkullChecklist /> : step.id === 'audio' ? <AudioTrail /> : <ul className="mob-sheet-step__lines">
        {step.details.map((detail) => <li key={detail}><LocationLine text={detail} /></li>)}
      </ul>}
      {(step.id === 'trip-2' || step.id === 'trip-3') && <FlightChecklist crossing={step.id} />}
      {(extra || notes?.length > 0) && (
        <details className="mob-notes">
          <summary>{extra?.label || name || 'Troubleshooting'}</summary>
          <ul>
            {extra?.items.map(({ k, v }) => <li key={k}><strong>{k}.</strong> {v}</li>)}
            {notes?.map((line) => <li key={line}>{line}</li>)}
          </ul>
        </details>
      )}
    </section>
  );
}

export default function MobSectionPage({ title, description, chips = [], stepLinks, note, steps }) {
  useHashFocus();
  const repeatJump = useRepeatHashLanding();
  const { pathname, search, hash } = useLocation();
  const origin = stepOrigin(search, mainSteps)?.step.id;
  const photo = sectionPhotos[steps[0].id];
  const back = origin && <BackToStep guidePath="/maps/mob-of-the-dead" steps={mainSteps} />;
  return (
    <>
      {origin && !steps.some((step) => step.id === origin) && back}
      <div className="mob-section-page">
        <header className="mob-sheet-header">
          {photo && <MobPhoto className="mob-sheet-photo" {...photo} />}
          <div className="mob-sheet-intro">
            <h2>{title}</h2>
            {stepLinks ? <nav className="mob-sheet-jumps" aria-label="Jump to a pickup">
              {steps.map(({ id }, i) => <Link key={id} to={{ pathname, search, hash: '#' + id }} onClick={event => repeatJump(id, event)}>{stepLinks[i]}</Link>)}
            </nav> : <ul className="mob-sheet-chips">{chips.map((chip) => <li key={chip}>{chip}</li>)}</ul>}
            <p>{description}</p>
            {note && (
              <details className="mob-intro-note">
                <summary>{note.label}</summary>
                <p>{note.body}</p>
              </details>
            )}
          </div>
        </header>
        <div className="mob-sheet">
          {steps.map((step) => <Entry key={step.id} step={step} back={origin === step.id ? back : null}
            showKeyPhoto={step.id === 'key' && hash === '#key'} />)}
        </div>
      </div>
    </>
  );
}
