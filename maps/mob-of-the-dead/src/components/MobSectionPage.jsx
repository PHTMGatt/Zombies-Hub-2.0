import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import BackToStep from '../../../../shared/guide/BackToStep';
import { stepOrigin } from '../../../../shared/guide/stepLinks';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import detailedSteps from '../data/stepDetails';
import { icarusParts, mobRun, roofAccess } from '../data/mobGuide';
import mainSteps from '../data/mobGuideSteps';
import PrisonerCodes from './PrisonerCodes';
import ZoomImage from '../../../../shared/ui/ZoomImage';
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

function PlaneManifest({ tips }) {
  const [selected, setSelected] = useState(0);
  const part = icarusParts[selected];
  const notes = tips.filter(item => item.k.split(',')[0] === part.name);

  return (
    <div className="mob-manifest">
      <label>Plane part <select value={selected} onChange={event => setSelected(Number(event.target.value))}>
        {icarusParts.map((item, i) => <option key={item.name} value={i}>{item.name}</option>)}
      </select></label>
      <div className="mob-manifest__location" aria-live="polite">
        <h4>{part.location}</h4><p>{part.instruction}</p>
        {notes.map(note => <p key={note.k}><strong>{note.k}.</strong> {note.v}</p>)}
      </div>
      <p><LocationLine text={roofAccess} /></p>
    </div>
  );
}

const earlierAnchors = { plane: 'parts', 'trip-1': 'trips', retriever: 'heads' };

function Entry({ step, back }) {
  const index = mobRun.findIndex(({ id }) => id === step.id);
  const reference = detailedSteps.find(({ id }) => id === step.id);
  const name = fieldNotes[step.id];
  const extra = name && reference.refs?.find((item) => item.label === name || item.items?.some((line) => line.k === name));
  const notes = ['spoon', 'skulls', 'codes'].includes(step.id)
    ? reference.problems?.filter((line) => !step.details.includes(line)) : [];
  const Lines = step.id === 'audio' ? 'ol' : 'ul';
  const titleId = earlierAnchors[step.id] || `mob-entry-${step.id}`;

  return (
    <section className="mob-sheet-step" id={step.id} aria-labelledby={titleId}>
      <header className="mob-sheet-step__heading">
        <span>{String(index + 1).padStart(2, '0')}</span>
        <h3 id={titleId}>{step.title}</h3>
      </header>
      {back}
      {step.id === 'codes' && <PrisonerCodes />}
      <p>{step.summary}</p>
      {step.id === 'plane' ? <PlaneManifest tips={extra?.items ?? []} /> : <Lines className="mob-sheet-step__lines">
        {step.details.map((detail) => <li key={detail}><LocationLine text={detail} /></li>)}
      </Lines>}
      {step.id !== 'plane' && (extra || notes?.length > 0) && (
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

export default function MobSectionPage({ title, description, chips = [], note, steps }) {
  useHashFocus();
  const { search } = useLocation();
  const origin = stepOrigin(search, mainSteps)?.step.id;
  const photo = sectionPhotos[steps[0].id];
  const back = origin && <BackToStep guidePath="/maps/mob-of-the-dead" steps={mainSteps} />;
  return (
    <>
      {origin && !steps.some((step) => step.id === origin) && back}
      <div className="mob-section-page">
        <header className="mob-sheet-header">
          {photo && <ZoomImage className="mob-sheet-photo" {...photo} />}
          <div className="mob-sheet-intro">
            <h2>{title}</h2>
            <ul className="mob-sheet-chips">{chips.map((chip) => <li key={chip}>{chip}</li>)}</ul>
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
          {steps.map((step) => <Entry step={step} back={origin === step.id ? back : null} key={step.id} />)}
        </div>
      </div>
    </>
  );
}
