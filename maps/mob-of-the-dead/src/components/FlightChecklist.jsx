import React, { useState } from 'react';
import { icarusParts } from '../data/mobGuide';

export default function FlightChecklist({ crossing }) {
  const storageKey = 'zh-mob-icarus-' + crossing;
  const [checked, setChecked] = useState(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(storageKey));
      return new Set(icarusParts.filter(part => saved?.includes(part.name)).map(part => part.name));
    } catch { return new Set(); }
  });

  function update(next) {
    setChecked(next);
    try { sessionStorage.setItem(storageKey, JSON.stringify([...next])); } catch { /* Keep the current run in memory. */ }
  }

  function toggle(name) {
    const next = new Set(checked);
    if (next.has(name)) next.delete(name);
    else next.add(name);
    update(next);
  }

  const parts = crossing === 'plane';
  return (
    <fieldset className="mob-flight-check">
      <legend>{parts ? 'Parts fitted to Icarus' : 'Fuel delivered to the roof'}</legend>
      <div className="mob-flight-check__count" aria-live="polite">{checked.size} / {icarusParts.length}</div>
      <div className="mob-flight-check__items">
        {icarusParts.map(part => (
          <label key={part.name}>
            <input type="checkbox" checked={checked.has(part.name)} onChange={() => toggle(part.name)} />
            <span>{parts ? part.name : part.location}</span>
          </label>
        ))}
      </div>
      {checked.size > 0 && <button type="button" onClick={() => update(new Set())}>Clear {parts ? 'parts' : 'fuel'}</button>}
    </fieldset>
  );
}
