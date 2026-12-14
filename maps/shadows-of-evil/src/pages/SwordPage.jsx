import React, { useState } from 'react';
import { FiPlay } from 'react-icons/fi';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import SkipPlayer, { playHere } from '../components/SkipPlayer';
import SymbolPicker from '../components/SymbolPicker';
import { speedSources } from '../data/speedRun';
import references from '../data/stepDetails';
import { rides, skips, statues } from '../data/symbols';
import '../styles/Sword.css';

const upgrade = references.find(step => step.id === 'upgrade').refs.find(ref => ref.key === 'keeper');

export default function SwordPage() {
  useHashFocus();
  const [train, setTrain] = useState(false);
  const [clip, setClip] = useState(null);
  const show = ride => { setTrain(ride); setClip(null); };
  return (
    <div className="soe-shell soe-sword-page">
      <section id="symbols" aria-labelledby="soe-symbols-title">
        <h2 id="soe-symbols-title">Your three symbols</h2>
        <SymbolPicker />
      </section>
      <section id="find" aria-labelledby="soe-find-title">
        <div className="soe-find-head">
          <h2 id="soe-find-title">Find them</h2>
          <div className="soe-switch" role="group" aria-label="How to read the symbols">
            <button type="button" aria-pressed={!train} onClick={() => show(false)}>Skip the train</button>
            <button type="button" aria-pressed={train} onClick={() => show(true)}>Ride the train</button>
          </div>
        </div>
        <ul className="soe-find">
          {(train ? rides : skips).map(({ name, how, clip: quick, slow }) => (
            <li key={name}>
              <h3>{name}</h3>
              <p>{how}</p>
              {quick && <div className="soe-clips">
                {[[quick, 'Watch at '], [slow, 'Slower, ']].map(([skip, word]) => (
                  <a className="soe-clip" key={skip.time} href={skip.href} target="_blank" rel="noreferrer" onClick={playHere(skip, setClip)}
                    data-playing={skip === clip || undefined} aria-label={skip.label + ', watch at ' + skip.time}>
                    <FiPlay aria-hidden="true" /> {word}{skip.time}</a>
                ))}
              </div>}
            </li>
          ))}
        </ul>
        <SkipPlayer clip={clip} onClose={() => setClip(null)} />
        <p className="soe-find-note">{train
          ? 'One ride shows two symbols. Solo, pause to note them.'
          : <>Hard to tell apart? <a href={speedSources.canals} target="_blank" rel="noreferrer">See the Canals window photos</a></>}</p>
      </section>
      <section id="egg" aria-labelledby="soe-egg-title">
        <h2 id="soe-egg-title">Charge the egg</h2>
        <p>Take the egg from the open wall. Get 12 kills beside each statue, in any order, then trade it for your sword in the Rift.</p>
        <ol className="soe-statues">
          {statues.map(([name, where]) => <li key={name}><h3>{name}</h3><p>{where}</p></li>)}
        </ol>
      </section>
      <section id="upgrade" aria-labelledby="soe-upgrade-title">
        <h2 id="soe-upgrade-title">Upgrade the sword</h2>
        <p>Take the Arch-Ovum from your Keeper. Clear one red circle a round, all four, then go back to your Keeper.</p>
        {upgrade.render()}
      </section>
    </div>
  );
}
