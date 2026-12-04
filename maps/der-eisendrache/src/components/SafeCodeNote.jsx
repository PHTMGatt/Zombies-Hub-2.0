import React, { useEffect, useState } from 'react';
import { read as readStored, write as writeStored } from '../../../../shared/storage';
import { PROGRESS_RESET_EVENT } from '../../../../shared/achievements/achievements';

/*
 * Dr. Groph's safe code changes every game, and you read it in the past (step 5) but enter it at the Clock Tower
 * terminal (step 6). Step 5 holds the notepad: three slots, top → bottom, kept in this browser until cleared.
 * Step 6 shows the same code read-only where you type it in. Both follow one record (zh-de-safe-code).
 */
const KEY = 'zh-de-safe-code';
const EMPTY = ['', '', ''];
const SYNC_EVENT = 'zh-de-safe-code-change';

const readCode = () => {
  const saved = readStored(KEY, EMPTY);
  return Array.isArray(saved) && saved.length === 3 ? saved : EMPTY;
};

function useSafeCode() {
  const [slots, setSlots] = useState(readCode);

  // Every copy (the notepad and the read-out) shares one record and stays in sync.
  useEffect(() => {
    if (JSON.stringify(readCode()) === JSON.stringify(slots)) return;
    writeStored(KEY, slots);
    window.dispatchEvent(new Event(SYNC_EVENT));
  }, [slots]);

  useEffect(() => {
    const sync = () => {
      const saved = readCode();
      setSlots((current) => (JSON.stringify(current) === JSON.stringify(saved) ? current : saved));
    };
    window.addEventListener(SYNC_EVENT, sync);
    return () => window.removeEventListener(SYNC_EVENT, sync);
  }, []);

  // "Reset map" / "Reset all progress" clear the note too.
  useEffect(() => {
    const onReset = (event) => {
      const { all, mapId } = event.detail ?? {};
      if (all || mapId === 'der-eisendrache') setSlots(EMPTY);
    };
    window.addEventListener(PROGRESS_RESET_EVENT, onReset);
    return () => window.removeEventListener(PROGRESS_RESET_EVENT, onReset);
  }, []);

  return [slots, setSlots];
}

export default function SafeCodeNote() {
  const [slots, setSlots] = useSafeCode();
  const update = (index, value) => setSlots((previous) => previous.map((slot, i) => (i === index ? value : slot)));

  return (
    <div className="de-safe-note">
      <p className="de-facts__label">Safe code, top → bottom</p>
      <ol className="de-safe-note__slots">
        {slots.map((slot, index) => (
          <li key={index}>
            <label>
              <span aria-hidden="true">{index + 1}</span>
              <input
                type="text"
                value={slot}
                maxLength={24}
                placeholder="symbol"
                autoComplete="off"
                aria-label={`Safe symbol ${index + 1}`}
                onChange={(event) => update(index, event.target.value)}
              />
            </label>
          </li>
        ))}
      </ol>
      <button type="button" className="de-safe-note__clear" onClick={() => setSlots(EMPTY)} disabled={slots.every((slot) => !slot)}>
        Clear for a new game
      </button>
    </div>
  );
}

// Step 6: the code you noted, where you enter it.
export function SafeCodeReadout() {
  const [slots] = useSafeCode();
  const noted = slots.some(Boolean);
  return (
    <p className="de-safe-readout" aria-live="polite">
      <span className="de-safe-readout__k">Your code</span>
      {noted
        ? <span className="de-safe-readout__v">{slots.map((slot) => slot || '?').join('  /  ')}</span>
        : <span className="de-safe-readout__v is-empty">Not noted yet (step 5)</span>}
    </p>
  );
}
