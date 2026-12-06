import React from 'react';
import originsSpeedRun from '../../../../../shared/data/originsSpeedRun';
import { loadoutPlan, ruleCues } from './routePlan';

export default function SpeedRunPrep() {
  return (
    <div className="speedrun-prep">
      <section className="speedrun-card">
        <h2>Loadout</h2>
        <ul className="speedrun-checklist">
          {originsSpeedRun.loadout.map((item, index) => (
            <li key={item}>
              {loadoutPlan[index] && (
                <div className="speedrun-step__head">
                  <strong>{loadoutPlan[index].cue}</strong>
                  <em>{loadoutPlan[index].when}</em>
                </div>
              )}
              <p>{item}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="speedrun-card">
        <h2>Timing rules</h2>
        <dl className="speedrun-rules">
          {originsSpeedRun.quickRules.map((rule) => (
            <div key={rule.label}>
              <dt>{rule.label}</dt>
              {ruleCues[rule.label] && <dd className="speedrun-rules__cue">{ruleCues[rule.label]}</dd>}
              <dd>{rule.text}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
