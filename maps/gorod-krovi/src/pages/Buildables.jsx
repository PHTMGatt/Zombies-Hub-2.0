import React from 'react';
import buildables from '../data/buildables';
import '../styles/Buildables.css';

export default function Buildables() {
  return (
    <div className="gorod-buildables-page gk-paper">
      <header className="gk-sheet-head">
        <p className="gk-label">Operations Bunker · Quest Gear</p>
        <h2>Buildables + Gear</h2>
      </header>
      <div className="gorod-buildables-grid">
        {buildables.map(item => (
          <section className="gorod-buildable-card" key={item.name}>
            <header><p className="gk-label">{item.type}</p><h3>{item.name}</h3></header>
            <ol>{item.steps.map(step => <li key={step}>{step}</li>)}</ol>
            {item.note && <p className="gorod-buildable-card__note">{item.note}</p>}
          </section>
        ))}
      </div>
    </div>
  );
}
