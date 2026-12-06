import React from 'react';
import { Link } from 'react-router-dom';
import { GiCog } from 'react-icons/gi';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import { stepLinkHref } from '../../../../shared/guide/stepLinks';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import WaterText from '../components/WaterText';
import zetsGuideSteps from '../data/zetsGuideSteps';
import '../styles/MainGuide.css';

/*
 * Seeds of Doubt in the egg's own shape: six set-up steps, then the elevator generator's three missing cogs as one
 * row of three sockets (any order), then the elevator and the boss. Still the flat guide underneath (Bryen,
 * 2026-11-16): each step is a number, a title, one short line and a link to the tab that owns the how-to; every
 * <li> keeps id={step.id} and a "Step N:" heading for deep links, search and "Back to step N". The shared
 * flat-guide class names (flat-guide, flat-guide__step, flat-guide__sr, flat-guide__line) stay on for the hub's
 * guide checks (guide-sequence and step-links smokes); this map's own zns-* classes do the styling.
 */
const PHASES = [
  { id: 'setup', label: 'Set-up', steps: ['trials', 'skulls', 'bunker', 'kt4', 'reveal', 'masamune'] },
  { id: 'cogs', label: 'Three cogs, any order', steps: ['cog-1', 'cog-2', 'cog-3'] },
  { id: 'descent', label: 'Down the elevator', steps: ['elevator', 'thrasher'] },
];

const byId = new Map(zetsGuideSteps.map((step, index) => [step.id, { step, n: index + 1 }]));

function StepTitle({ step, n }) {
  const cog = step.title.match(/^(Cog \d) — (.+)$/);
  return (
    <h3 className="zns-step__title">
      <span className="zns-sr flat-guide__sr">Step {n}: </span>
      {cog ? (
        <>
          <span className="zns-cog__name">{cog[1]}</span>
          <span className="zns-sr"> — </span>
          {cog[2]}
        </>
      ) : step.title}
    </h3>
  );
}

function Step({ step, n, cog }) {
  return (
    <li className={`flat-guide__step zns-step${cog ? ' zns-cog' : ''}`} id={step.id}>
      {cog ? (
        <span className="zns-cog__socket" aria-hidden="true"><GiCog focusable="false" /></span>
      ) : (
        <span className="zns-step__num" aria-hidden="true">{String(n).padStart(2, '0')}</span>
      )}
      <div className="zns-step__body">
        <StepTitle step={step} n={n} />
        <p className="flat-guide__line zns-step__line"><WaterText text={step.goal} /></p>
        {step.links?.length > 0 && (
          <p className="zns-step__links">
            {step.links.map((link) => (
              <Link
                key={`${link.to}#${link.section ?? ''}`}
                to={stepLinkHref(link, step.id)}
                data-step-link={link.section ?? ''}
                aria-label={`${link.label}, step ${n}: ${step.title}`}
              >
                {link.label}
              </Link>
            ))}
          </p>
        )}
      </div>
    </li>
  );
}

const MainGuide = () => {
  useHashFocus();
  return (
    <div className="zns-guide flat-guide">
      <dl className="zns-kit">
        <div>
          <dt>Bring</dt>
          <dd>Anywhere But Here! in one player’s GobbleGum pack (Cog 1).</dd>
        </div>
        <div>
          <dt>Grab early</dt>
          <dd>A bucket, 2+ seeds, the Zombie Shield and a gas mask for every player.</dd>
        </div>
      </dl>

      {PHASES.map((phase) => {
        const steps = phase.steps.map((id) => byId.get(id));
        return (
          <section className={`zns-phase zns-phase--${phase.id}`} aria-labelledby={`zns-phase-${phase.id}`} key={phase.id}>
            <h2 className="zns-phase__label" id={`zns-phase-${phase.id}`}>{phase.label}</h2>
            <ol className="zns-steps" start={steps[0].n}>
              {steps.map(({ step, n }) => <Step step={step} n={n} cog={phase.id === 'cogs'} key={step.id} />)}
            </ol>
          </section>
        );
      })}

      <CompleteEasterEgg mapId="zetsubou-no-shima" />
    </div>
  );
};

export default MainGuide;
