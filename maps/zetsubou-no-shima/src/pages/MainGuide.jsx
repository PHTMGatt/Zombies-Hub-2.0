import React from 'react';
import { Link } from 'react-router-dom';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import { useRepeatHashLanding } from '../../../../shared/guide/useHashLanding';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import PlantCycles from '../components/PlantCycles';
import bossArt from '../assets/stage/thrasher.webp';
import '../styles/MainClean.css';
import zetsGuideSteps from '../data/zetsGuideSteps';

const phases = [
  { title: 'Island setup', start: 0, end: 6 },
  { title: 'Recover the three cogs', start: 6, end: 9 },
  { title: 'Elevator descent', start: 9, end: 11 },
];

function QuestStep({ step, number }) {
  return (
    <li id={step.id} className="flat-guide__step island-step">
      <span className="island-step-number" aria-hidden="true">{String(number).padStart(2, '0')}</span>
      <div>
        <h3><span className="flat-guide__sr">Step {number}: </span>{step.title}</h3>
        <p className="flat-guide__line">{step.goal}</p>
      </div>
    </li>
  );
}

export default function MainGuide() {
  useHashFocus();
  const repeatJump = useRepeatHashLanding();
  return (
    <div className="zets-main-guide island-frame">
      <header className="island-brief">
        <h2 className="zh-guide-title">Seeds of Doubt</h2>
        <p>Equip <strong>Anywhere But Here!</strong> before the match. Bring a bucket and at least two seeds.</p>
        <div className="island-jumps">
          <Link to="#plant-cycles" onClick={event => repeatJump('plant-cycles', event)}>Plant cycles <span aria-hidden="true">↓</span></Link>
        </div>
      </header>
      <div className="island-sequence">
        {phases.map(({ title, start, end }) => (
          <section key={title} className={'island-chapter' + (end === zetsGuideSteps.length ? ' island-chapter--finale' : '')}>
            {end === zetsGuideSteps.length && <div className="island-finale-art" aria-hidden="true"><img src={bossArt} alt="" loading="lazy" /></div>}
            <div className="chapter-plate">
              <div><span className="island-label">Steps {String(start + 1).padStart(2, '0')}–{String(end).padStart(2, '0')}</span><h2>{title}</h2></div>
            </div>
            <div className="flat-guide">
              <ol start={start + 1} aria-label={title}>
                {zetsGuideSteps.slice(start, end).map((step, i) => <QuestStep key={step.id} step={step} number={start + i + 1} />)}
              </ol>
              {start === 0 && <PlantCycles compact />}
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
