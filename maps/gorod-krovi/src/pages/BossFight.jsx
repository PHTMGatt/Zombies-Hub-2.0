import React from 'react';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import gorodGuideSteps from '../data/gorodGuideSteps';
import { gorodBossPhases } from '../data/gorodRun';
import '../styles/BossFight.css';

const step = (id) => gorodGuideSteps.find((entry) => entry.id === id);
const entry = step('power-core');
const [dragon, nikolai] = gorodBossPhases;

/*
 * Boss Fight: getting in (#boss-entry), then the two phases (#dragon-phase, #nikolai-phase), each led by what to
 * shoot. The main guide's steps 9-11 carry the same glance facts; this tab is the how-to you keep open mid-fight.
 */
export default function BossFight() {
  useHashFocus();
  return (
    <div className="gk-page gk-boss gorod-boss-page">
      <header className="gk-page__head">
        <h2>Dragon + Nikolai</h2>
      </header>

      <section className="gk-boss__part" id="boss-entry" aria-labelledby="gk-boss-entry">
        <h3 id="gk-boss-entry">Open the boss fight</h3>
        <ul className="gk-boss__lines">{entry.how.map((line) => <li key={line}>{line}</li>)}</ul>
      </section>

      {[
        { id: 'dragon-phase', phase: dragon, number: 1, extra: dragon.cover, aim: { label: 'Weak-point order', items: dragon.order, ordered: true } },
        { id: 'nikolai-phase', phase: nikolai, number: 2, aim: { label: 'Targets before the center', items: nikolai.targets }, reward: nikolai.reward },
      ].map(({ id, phase, number, extra, aim, reward }) => (
        <section className="gk-boss__part gk-boss__phase" id={id} key={id} aria-labelledby={`${id}-title`}>
          <h3 id={`${id}-title`}><span aria-hidden="true">{number}</span>{phase.title}</h3>
          {/* Mid-fight you are on this tab: what to shoot stays in view here as well as on the main guide. */}
          <p className="gk-boss__aim">
            <span className="gk-boss__aim-label">{aim.label}</span>
            {aim.items.map((item, index) => (
              <span className="gk-boss__target" key={item}>{aim.ordered && <b aria-hidden="true">{index + 1}</b>}{item}</span>
            ))}
          </p>
          <p className="gk-boss__summary">{phase.summary}</p>
          <ul className="gk-boss__lines">
            {phase.details.map((line) => <li key={line}>{line}</li>)}
            {extra && <li>{extra}</li>}
          </ul>
          {reward && <p className="gk-boss__reward"><span>Reward</span> {reward}</p>}
        </section>
      ))}
    </div>
  );
}
