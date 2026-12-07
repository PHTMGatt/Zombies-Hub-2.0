import React from 'react';
import { gorodBossPhases } from '../data/gorodRun';
import steps from '../data/stepDetails';
import '../styles/BossFight.css';

const entry = steps.find(step => step.id === 'power-core');
const dragon = steps.find(step => step.id === 'dragon-boss');
const nikolai = steps.find(step => step.id === 'nikolai');
const facts = step => step.refs.filter(ref => ref.type === 'facts').flatMap(ref => ref.items);
const targets = [
  dragon.refs.find(ref => ref.label === 'Weak-point order').items,
  nikolai.refs.find(ref => ref.label === 'Targets before the center').items,
];

export default function BossFight() {
  return (
    <div className="gorod-boss-page gk-paper">
      <header className="gk-sheet-head"><p className="gk-label">Final Battle · Steps 10–11</p><h2>Dragon + Nikolai</h2></header>
      <p className="gorod-boss-loadout">Two phases. Bring a fresh shield, strong perks, and preferably a Pack-a-Punched Ray Gun Mark 3.</p>
      <section id="boss-entry" className="gorod-boss-entry">
        <h3>Enter the arena</h3>
        <p>{entry.how[0]}</p>
        {facts(entry).map(fact => <p key={fact.k}><strong>{fact.k}</strong> · {fact.v}</p>)}
      </section>
      <div className="gorod-boss-phases">
        {gorodBossPhases.map((phase, index) => (
          <section key={phase.title} className="gorod-boss-phase" id={index === 0 ? 'dragon-phase' : 'nikolai-phase'}>
            <header><p className="gk-label">Phase {index + 1}</p><h3>{phase.title}</h3></header>
            <p>{phase.summary}</p>
            <p className="gorod-boss-targets">{targets[index].join(index === 0 ? '  →  ' : '  +  ')}</p>
            <ul>{phase.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
            {facts(index === 0 ? dragon : nikolai).map(fact => <p className="gorod-boss-fact" key={fact.k}><strong>{fact.k}</strong> · {fact.v}</p>)}
          </section>
        ))}
      </div>
    </div>
  );
}
