import React, { useState } from 'react';
import { FiPlay } from 'react-icons/fi';
import { beastRuns } from '../data/symbols';
import SkipPlayer, { playHere } from './SkipPlayer';
import '../styles/Sword.css';

export default function BeastRuns() {
  const [clip, setClip] = useState(null);
  return (
    <section className="soe-beast" id="open-up" aria-labelledby="soe-beast-title">
      <h2 id="soe-beast-title">Open it up, no train</h2>
      <p>Three Beast Modes, start to finish. You leave with all three symbols.</p>
      <SkipPlayer clip={clip} onClose={() => setClip(null)} />
      <div className="soe-beast__runs">
        {beastRuns.map(({ title, when, steps }) => (
          <div key={title}>
            <h3>{title} <small>{when}</small></h3>
            <ol>
              {steps.map(step => (
                <li key={step.time} data-symbol={step.symbol || undefined} data-playing={step === clip || undefined}>
                  <a href={step.href} target="_blank" rel="noreferrer" onClick={playHere(step, setClip)} aria-label={step.label + ', watch at ' + step.time}><FiPlay aria-hidden="true" />{step.time}</a>
                  <span>{step.label}</span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}
