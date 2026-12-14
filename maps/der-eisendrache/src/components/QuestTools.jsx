import React from 'react';
import { keeperTints } from '../data/questRun';
import { wispLocations } from '../data/wispLocations';
import ZoomImage from '../../../../shared/ui/ZoomImage';
import { dragons } from '../data/ritualScenes';
import orb from '../assets/images/keeper-floor-orb-preview.webp';
import orbFull from '../assets/images/keeper-floor-orb-4k.webp';
import chest from '../assets/images/keeper-exposed-chest-preview.webp';
import chestFull from '../assets/images/keeper-exposed-chest-4k.webp';

export function DragonPhotos() {
  return <div className="dq-dragons" role="group" aria-label="Dragon locations">
    {dragons.map(({ name, image, clue, frame }) => <div key={name} style={{
      '--dragon-x': frame.x + '%', '--dragon-y': frame.y + '%',
      '--dragon-width': frame.width + '%', '--dragon-height': frame.height + '%',
    }}>
      <ZoomImage src={image} alt={name + ' dragon. ' + clue} caption={name} />
    </div>)}
  </div>;
}

export function KeeperPhotos() {
  return <div className="dq-keeper" role="group" aria-label="Keeper damage sequence">
    <ZoomImage src={orb} fullSrc={orbFull} width={960} height={540}
      alt="The Keeper hovers between the blue-veined pillars, directly above a violet orb on the center floor ring"
      caption="Plant the DG-4 on the floor orb." />
    <ZoomImage src={chest} fullSrc={chestFull} width={960} height={540}
      alt="Above the same floor ring, the stunned Keeper spreads its arms and exposes the gold chest symbol"
      caption="Shoot the exposed gold symbol." />
  </div>;
}

export function WispHits({ visit, run, recordHit, undoHit, retryHunt }) {
  const hits = run[visit];
  const first = visit === 'first';
  const trip = first ? 'First' : 'Second';
  return (
    <div className="dq-wisps" role="group" aria-label={trip + ' Wisp hunt'}>
      <div className="dq-hunt-controls">
        <span className="dq-hit-count" role="status" aria-live="polite" aria-atomic="true">
          <span aria-hidden="true">{hits.length} / 4 hits</span>
          <span className="dq-sr">{trip} hunt, {hits.length} of 4 hits.</span>
        </span>
        <span className="dq-hit-prompt">{hits.length < 4 ? 'Tap to log a hit' : 'Four hits logged'}</span>
        <button type="button" disabled={!hits.length}
          aria-label="Undo last hit" onClick={() => undoHit(visit)}>Undo</button>
        <button type="button" disabled={!hits.length}
          aria-label="Retry hunt" onClick={() => retryHunt(visit)}>Retry</button>
      </div>
      <ul className="dq-objects" aria-label={'Mark a ' + visit + '-hunt object'}>
        {wispLocations.map(spot => {
          const hit = hits.indexOf(spot.id) + 1;
          const locked = hit > 0 || hits.length >= 4;
          const label = spot.target + ' · ' + spot.area;
          const buttonId = 'dq-hit-' + visit + '-' + spot.id;
          return <li key={spot.id}>
            <button id={buttonId} type="button" className="dq-object" aria-disabled={locked}
              aria-label={(hit ? 'Hit ' + hit : 'Log hit') + ': ' + label}
              onClick={() => { if (!locked) recordHit(visit, spot.id); }}>
              <img src={spot.photo} width={spot.width} height={spot.height} alt="" />
            </button>
            <label htmlFor={buttonId}><strong>{spot.target}{hit > 0 && <em> · Hit {hit}</em>}</strong>{spot.area}</label>
            <ZoomImage src={spot.photo} fullSrc={spot.fullPhoto} width={spot.width} height={spot.height}
              alt={spot.alt ?? label} triggerLabel="View" />
          </li>;
        })}
      </ul>
    </div>
  );
}

export function TintKey({ run, selectTint }) {
  const match = keeperTints.find(tint => tint.k === run.tint);
  return (
    <div className="dq-tint" role="group" aria-label="Keeper bow lookup">
      <select className="dq-tint-select" aria-label="Screen tint" value={run.tint}
        onChange={event => selectTint(event.target.value)}>
        <option value="">Screen tint</option>
        {keeperTints.map(({ k }) => <option key={k} value={k}>{k}</option>)}
      </select>
      <span className="dq-tint-result" role="status" aria-live="polite" aria-atomic="true"
        style={match ? { color: match.tone } : undefined}>{match ? match.v + ' Bow' : '—'}</span>
    </div>
  );
}
