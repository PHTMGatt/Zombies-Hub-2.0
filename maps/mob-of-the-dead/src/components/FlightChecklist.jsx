import React from 'react';
import useMobChecklist from './useMobChecklist';
import { icarusParts } from '../data/mobGuide';

export default function FlightChecklist({ crossing }) {
  const { checked, toggle, clear } = useMobChecklist('zh-mob-icarus-' + crossing, icarusParts.map(part => part.name));
  const parts = crossing === 'plane';
  return (
    <fieldset className="mob-flight-check">
      <legend>{parts ? 'Parts fitted to Icarus' : `Fuel delivered for ${crossing === 'trip-2' ? 'trip two' : 'trip three'}`}</legend>
      <div className="mob-flight-check__count" aria-live="polite">{checked.size} / {icarusParts.length}</div>
      <div className={parts ? "mob-flight-check__parts" : "mob-flight-check__fuel"}>
        {icarusParts.map(part => (
          <label key={part.name}>
            <input type="checkbox" checked={checked.has(part.name)} onChange={() => toggle(part.name)} />
            <span>
              <strong>{parts ? part.name : (part.fuelLocation || part.location)}</strong>
              {parts && <> <span className="mob-part-location">{part.location}</span>
                <span className="mob-part-task">{part.instruction[0].toUpperCase() + part.instruction.slice(1)}</span>
              </>}
            </span>
          </label>
        ))}
      </div>
      {checked.size > 0 && <button type="button" onClick={clear}>Clear {parts ? 'parts' : 'fuel'}</button>}
    </fieldset>
  );
}
