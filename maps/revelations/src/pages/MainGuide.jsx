import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import stepReferences from '../data/stepDetails';
import { stepLinkHref } from '../../../../shared/guide/stepLinks';
import steps from '../data/revGuideSteps';
import helmet from '../assets/helmets/siegfried.webp';
import '../styles/MainGuide.css';

const base = '/maps/revelations';
const stepUrl = step => base + '#' + step.id;
const number = index => String(index + 1).padStart(2, '0');
const tombstones = stepReferences.find(step => step.id === 'engines').refs.find(ref => ref.type === 'sequence');

export default function MainGuide() {
  const { hash } = useLocation();
  const navigate = useNavigate();
  const index = Math.max(0, steps.findIndex(step => '#' + step.id === hash));
  const step = steps[index];
  const refs = stepReferences.find(item => item.id === step.id)?.refs ?? [];
  const sequence = step.id === 'engines' && tombstones;
  const note = refs.find(ref => ref.type === 'custom');

  return (
    <div className="rev-page rev-main-guide">
      <header className="rev-intro">
        <h2>For The Good Of All</h2>
        <p>This is the final Easter Egg in Revelations. Complete the steps to summon S.O.P.H.I.A. and defeat the Shadowman.
          {' '}Unlocks <strong>“For The Good Of All”</strong>. Completing all prior EEs grants <em>“A Better Tomorrow.”</em></p>
      </header>
      <div className="rev-quest">
        <aside className="rev-quest-rail">
          <nav className="rev-quest-index" aria-label="Quest steps">
            {steps.map((item, i) => (
              <Link key={item.id} to={stepUrl(item)} aria-current={i === index ? 'step' : undefined}>
                <span>{number(i)}</span>{item.title}
              </Link>
            ))}
          </nav>
          <select className="rev-quest-select" aria-label="Quest step" value={step.id}
            onChange={event => navigate(base + '#' + event.target.value)}>
            {steps.map((item, i) => <option key={item.id} value={item.id}>{number(i)} · {item.title}</option>)}
          </select>
        </aside>
        <div className="rev-quest-focus">
          <article className="rev-current-step" id={step.id} aria-labelledby="rev-current-heading">
            <div className="rev-step-art">
              <span className="rev-step-count">Step {number(index)} / {steps.length}</span>
              <h3 id="rev-current-heading" aria-label={'Step ' + (index + 1) + ': ' + step.title}>{step.title}</h3>
            </div>
            <div className="rev-step-copy">
              <p className="rev-step-lead">{step.goal}</p>
              {sequence && <p className="rev-sequence" aria-label={'Tombstone order ' + sequence.items.join(', ')}>
                {sequence.items.map(value => <span key={value} aria-hidden="true">{value}</span>)}
              </p>}
              {sequence && <p className="rev-step-cue">{sequence.note}</p>}
              <ul className="rev-step-actions">{step.actions.map(action => <li key={action}>{action}</li>)}</ul>
              {step.cue && <p className="rev-step-tip">{step.cue}</p>}
              {note?.render()}
              {step.links?.map(link => <Link className="rev-step-reference" key={link.to} to={stepLinkHref(link, step.id)} data-step-link={link.section ?? ''}>
                {link.label}<span aria-hidden="true"> ↗</span>
              </Link>)}
              {step.id === 'boss' && <CompleteEasterEgg mapId="revelations" />}
            </div>
            <div className="rev-step-turn">
              {index > 0 && <Link to={stepUrl(steps[index - 1])} rel="prev">← Previous</Link>}
              {index < steps.length - 1 && <Link to={stepUrl(steps[index + 1])} rel="next">Next <span>· {steps[index + 1].title}</span> →</Link>}
            </div>
          </article>
          <Link className="rev-headgear-link" to={base + '/helmets'}>
            <img src={helmet} width="52" height="48" alt="" />
            <span><b>Hats &amp; helmets</b><small>Eight unlocks and their effects</small></span>
            <span className="rev-headgear-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
      <ol className="rev-print-guide">
        {steps.map(item => <li key={item.id}>
          <strong>{item.title}</strong>
          <p>{item.goal} {item.id === 'engines' && tombstones.items.join(' → ')}</p>
          {item.actions.map(action => <p key={action}>{action}</p>)}
          {item.cue && <p>{item.cue}</p>}
        </li>)}
      </ol>
    </div>
  );
}
