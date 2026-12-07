import React from 'react';
import { Link } from 'react-router-dom';
import { stepLinkHref } from '../../../../shared/guide/stepLinks';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import { FieldImage } from '../components/IslandField';
import PlantCycles from '../components/PlantCycles';
import CogRack from '../components/CogRack';
import QuestReferenceLink from '../../../../shared/guide/QuestReferenceLink';
import references from '../data/stepDetails';
import cogOne from '../assets/field/cog-1.webp';
import shell from '../assets/field/flak-shell.webp';
import cogThree from '../assets/field/cog-3.webp';
import trial from '../assets/field/trial-of-the-ancients.webp';
import zetsGuideSteps from '../data/zetsGuideSteps';

const phases = [
  { title: 'Island setup', start: 0, end: 6, file: 'trial-of-the-ancients', caption: 'Trials of the Ancients' },
  { title: 'Recover the three cogs', start: 6, end: 9, file: 'elevator-wall', caption: 'Bunker elevator wall' },
  { title: 'Elevator descent', start: 9, end: 11, file: 'boss-fight', caption: 'Giant Thrasher chamber' },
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
      <header className="island-brief">
        <h2 className="zh-guide-title">Seeds of Doubt</h2>
        <p>Equip <strong>Anywhere But Here!</strong> before the match. Pick up a bucket and at least two seeds during setup.</p>
        <div className="island-jumps"><Link to="#elevator-cogs">Cogs <span aria-hidden="true">↓</span></Link><Link to="#trials">Quest steps <span aria-hidden="true">↓</span></Link></div>
      </header>
      <div className="island-workbench">
        <PlantCycles />
        <CogRack />
      </div>
      <div className="island-sequence">
        {phases.map(({ title, start, end, file, caption }) => (
          <section key={title} className="island-chapter">
            <div className="chapter-plate">
              <figure><FieldImage file={file} alt={caption} /></figure>
              <div><span className="island-label">Steps {String(start + 1).padStart(2, '0')}–{String(end).padStart(2, '0')}</span><h2>{title}</h2></div>
            </div>
            <div className="flat-guide">
              <ol start={start + 1} aria-label={title}>
                {zetsGuideSteps.slice(start, end).map((step, i) => <QuestStep key={step.id} step={step} number={start + i + 1} />)}
              </ol>
              {end === zetsGuideSteps.length && <CompleteEasterEgg mapId="zetsubou-no-shima" />}
            </div>
          </section>
        ))}
      </div>
      <aside className="island-reference" aria-label="Quick references">
        <Link className="island-side-link" to="/side-easter-eggs/zns">Island side Easter Eggs <span aria-hidden="true">→</span></Link>
      </aside>
    </div>
  );
}
