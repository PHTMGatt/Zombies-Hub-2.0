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
      <p>Four Beast Modes, back to back. You get about 25 seconds in each.</p>
      <SkipPlayer clip={clip} onClose={() => setClip(null)} />
      <ol className="soe-beast__runs">
        {beastRuns.map(({ title, clip: run, steps }) => (
          <li key={title} data-playing={run === clip || undefined}>
            <h3>{title}</h3>
            <a href={run.href} target="_blank" rel="noreferrer" onClick={playHere(run, setClip)} aria-label={'Watch ' + title + ' at ' + run.time}><FiPlay aria-hidden="true" /> Watch at {run.time}</a>
            <ol>{steps.map(([label, symbol]) => <li key={label} data-symbol={symbol || undefined}>{label}</li>)}</ol>
          </li>
        ))}
      </ol>
    </section>
  );
}
