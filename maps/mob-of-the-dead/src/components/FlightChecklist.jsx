import React, { useRef } from 'react';
import useMobChecklist from './useMobChecklist';
import useMobFuel from './useMobFuel';
import { icarusParts } from '../data/mobGuide';

function PlaneParts() {
  const first = useRef(null);
  const { checked, save, clear } = useMobChecklist('zh-mob-icarus-plane', icarusParts);
  return (
    <fieldset className="mob-flight-check">
      <legend>Parts fitted to Icarus</legend>
      <div className="mob-flight-check__count" aria-live="polite">{checked.size} / {icarusParts.length}</div>
      <div className="mob-flight-check__parts">
        {icarusParts.map((part, index) => (
          <label key={part.name}>
            <input type="checkbox" ref={index === 0 ? first : undefined} checked={checked.has(part.name)} onChange={event => save(part.name, event.target.checked)} />
            <span>
              <strong>{part.name}</strong> <span className="mob-part-location">{part.location}</span>
              <span className="mob-part-task">{part.instruction[0].toUpperCase() + part.instruction.slice(1)}</span>
            </span>
          </label>
        ))}
      </div>
      {checked.size > 0 && <button type="button" onClick={() => { clear(); first.current?.focus(); }}>Clear parts</button>}
    </fieldset>
  );
}

function Fuel({ crossing, inline }) {
  const first = useRef(null);
  const { checked, save, clear } = useMobFuel(crossing);
  const second = crossing === 'trip-2';
  const name = second ? 'trip two' : 'trip three';
  const count = checked.size + ' / ' + icarusParts.length;
  const ready = checked.size === icarusParts.length;
  const fuel = (
    <fieldset className="mob-flight-check">
      <legend className={inline ? 'flat-guide__sr' : undefined}>Fuel delivered for {name}</legend>
      {!inline && <div className="mob-flight-check__count" aria-live="polite">{count}</div>}
      <p className="mob-fuel-cue">The cans appear one round after the chair ride back. Mark each one when you deliver it to the roof.</p>
      <div className="mob-flight-check__fuel">
        {icarusParts.map((part, index) => (
          <label key={part.name}>
            <input type="checkbox" ref={index === 0 ? first : undefined} checked={checked.has(part.name)} onChange={event => save(part.name, event.target.checked)} />
            <strong>{part.fuelLocation || part.location}</strong>
          </label>
        ))}
      </div>
      {ready && <p className="mob-fuel-cue" role="status">{second
        ? 'Icarus is fueled. Fly to the bridge and take a chair back for the skulls and spoon.'
        : 'Icarus is fueled. After this return, the free Blundergat and Cafeteria spoon unlock the Citadel codes.'}</p>}
      {checked.size > 0 && <button type="button" onClick={() => { clear(); first.current?.focus(); }}>Clear fuel</button>}
    </fieldset>
  );
  if (!inline) return fuel;
  return <details className="mob-fuel-return">
    <summary>Fuel for {name} <span aria-live="polite">{count} delivered</span></summary>
    {fuel}
  </details>;
}

export default function FlightChecklist({ crossing, inline = false }) {
  return crossing === 'plane' ? <PlaneParts /> : <Fuel key={crossing} crossing={crossing} inline={inline} />;
}
