import React from 'react';
import { Link } from 'react-router-dom';
import { stepLinkHref } from '../../../../shared/guide/stepLinks';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import { BASE, cogRoutes, FieldImage, FieldTitle, PlantCycles } from '../components/IslandField';
import QuestReferenceLink from '../../../../shared/guide/QuestReferenceLink';
import references from '../data/stepDetails';
import cogOne from '../assets/field/cog-1.webp';
import shell from '../assets/field/flak-shell.webp';
import cogThree from '../assets/field/cog-3.webp';
import trial from '../assets/field/trial-of-the-ancients.webp';
import zetsGuideSteps from '../data/zetsGuideSteps';

const phases = [
  { title: 'Island setup', start: 0, end: 6 },
  { title: 'Recover the three cogs', start: 6, end: 9 },
  { title: 'Elevator descent', start: 9, end: 11 },
];

const photos = {
  trials: { src: trial, alt: 'The Trials of the Ancients tablets' },
  'cog-1': { src: cogOne, alt: 'The cog on the hidden room floor' },
  'cog-2': { src: shell, alt: 'The shell used in the anti-aircraft cannon' },
  'cog-3': { src: cogThree, alt: 'The cog on the lower dock' },
};

function QuestStep({ step, number }) {
  return (
    <li id={step.id} className="flat-guide__step island-step">
      <span className="island-step-number" aria-hidden="true">{String(number).padStart(2, '0')}</span>
      <div>
        <h3><span className="flat-guide__sr">Step {number}: </span>{step.title}</h3>
        <p className="flat-guide__line">{step.goal}</p>
        <div className="island-step-links">{step.links.map(link => (
          <QuestReferenceLink reference={link.to.endsWith('/step-details') ? references.find(item => item.id === step.id) : undefined}
            map="zetsubou-no-shima" photo={photos[step.id]} key={link.label} to={stepLinkHref(link, step.id)} data-step-link={link.section ?? ''} aria-label={`${link.label}, step ${number}: ${step.title}`}>{link.label} <span aria-hidden="true">→</span></QuestReferenceLink>
        ))}</div>
      </div>
    </li>
  );
}

export default function MainGuide() {
  useHashFocus();
  return (
    <div className="zets-main-guide island-frame">
      <div className="island-route">
        <FieldTitle label="Main quest · 11 steps" title="Seeds of Doubt">Equip Anywhere But Here! before the match. Pick up a bucket and at least two seeds during setup.</FieldTitle>
        <div className="island-mobile-jumps"><Link to="#trials">Quest steps ↓</Link><Link to="#plant-cycles">Plant cycles ↓</Link></div>
        <div className="island-cog-index island-cog-gallery">
          <div className="island-rule-title"><h2 id="elevator-cogs">Elevator cogs</h2><span>Any order</span></div>
          {cogRoutes.map((cog, i) => <Link className={`island-cog-row tone-${cog.tone}`} to={`${BASE}/cogs/${i + 1}`} key={cog.name}>
            <FieldImage file={cog.file} alt={cog.alt} loading="eager" />
            <span><small>Cog 0{i + 1}<span className="island-place"> / {cog.place}</span></small><strong>{cog.name}</strong></span>
            <span className="island-arrow" aria-hidden="true">→</span>
          </Link>)}
        </div>
        <div className="island-sequence">
          {phases.map(({ title, start, end }) => (
            <section key={title}>
              <div className="island-phase"><h2>{title}</h2><span>Steps {String(start + 1).padStart(2, '0')}–{String(end).padStart(2, '0')}</span></div>
              <div className="flat-guide">
                <ol start={start + 1} aria-label={title}>
                  {zetsGuideSteps.slice(start, end).map((step, i) => <QuestStep key={step.id} step={step} number={start + i + 1} />)}
                </ol>
                {end === zetsGuideSteps.length && <CompleteEasterEgg mapId="zetsubou-no-shima" />}
              </div>
              {start === 0 && <PlantCycles />}
            </section>
          ))}
        </div>
      </div>
      <aside className="island-reference" aria-label="Quick references">
        <Link className="island-side-link" to="/side-easter-eggs/zns">Island side Easter Eggs <span aria-hidden="true">→</span></Link>
      </aside>
    </div>
  );
}
