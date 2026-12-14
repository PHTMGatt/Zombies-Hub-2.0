import React from 'react';
import { FiPlay } from 'react-icons/fi';
import { beastRuns } from '../data/symbols';
import '../styles/Sword.css';

export default function BeastRuns() {
  return (
    <section className="soe-beast" id="open-up" aria-labelledby="soe-beast-title">
      <h2 id="soe-beast-title">Open it up, no train</h2>
      <p>Three Beast Modes, start to finish. You leave with all three symbols.</p>
      <div className="soe-beast__runs">
        {beastRuns.map(({ title, when, steps }) => (
          <div key={title}>
            <h3>{title} <small>{when}</small></h3>
            <ol>
              {steps.map(({ time, href, text, symbol }) => (
                <li key={time} data-symbol={symbol || undefined}>
                  <a href={href} target="_blank" rel="noreferrer" aria-label={text + ', watch at ' + time}><FiPlay aria-hidden="true" />{time}</a>
                  <span>{text}</span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}
