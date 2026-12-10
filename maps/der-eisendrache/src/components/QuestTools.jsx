import React from 'react';
import { keeperTints } from '../data/questRun';
import { wispLocations } from '../data/wispLocations';

export function WispHits({ visit, run, recordHit, undoHit, retryHunt }) {
  const hits = run[visit];
  const first = visit === 'first';
  const trip = first ? 'First' : 'Second';
  return (
    <div className="dq-wisps" role="group" aria-label={trip + ' Wisp hunt'}>
      <select className="dq-wisp-select" aria-label={'Mark a ' + visit + '-hunt object'}
        value="" onChange={event => recordHit(visit, event.target.value)}>
        <option value="" disabled>{hits.length === 4 ? 'Four hits logged' : 'Mark an object'}</option>
        {wispLocations.map(spot => {
          const position = hits.indexOf(spot.id);
          return <option key={spot.id} value={spot.id} disabled={position >= 0 || hits.length === 4}>
            {position >= 0 ? (position + 1) + '. ' : ''}{spot.target} · {spot.area}
          </option>;
        })}
      </select>
      <span className="dq-hit-count" role="status" aria-live="polite" aria-atomic="true">
        <span aria-hidden="true">{hits.length} / 4</span>
        <span className="dq-sr">{trip} hunt, {hits.length} of 4 hits.</span>
      </span>
      <button type="button" className="dq-undo" disabled={!hits.length}
        aria-label="Undo last hit" onClick={() => undoHit(visit)}>Undo</button>
      <button type="button" className="dq-retry" disabled={!hits.length}
        aria-label="Retry hunt" onClick={() => retryHunt(visit)}>Retry</button>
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
