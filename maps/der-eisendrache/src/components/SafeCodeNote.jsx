import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { read, remove, write } from '../../../../shared/storage';
import { PROGRESS_RESET_EVENT } from '../../../../shared/achievements/achievements';

const KEY = 'zh-de-safe-code';
const SYNC_EVENT = 'zh-de-safe-code-change';
const positions = ['Top', 'Middle', 'Bottom'];
// Original schematic marks from Groph's safe and the four Clock Tower screens.
const symbols = [
  { id: 'circle', name: 'Circle', mark: <>
    <path d="M10.5 20v4a10 10 0 1 1 7 0v-4 M9 16h10" />
    <circle cx="14" cy="11" r="1.6" fill="currentColor" stroke="none" />
  </> },
  { id: 'd', name: 'D', mark: <>
    <path d="M4 5h20 M4 23h20 M4 5v5m0 8v5 M8 5c9 1 9 17 0 18" />
    <circle cx="6" cy="14" r="2" fill="currentColor" stroke="none" />
  </> },
  { id: 'rocket', name: 'Rocket', mark: <>
    <path d="m14 2-8 11h16z" fill="currentColor" stroke="none" />
    <path d="M11 14v10m6-10v10 M6 14l-2 3 5 7m13-10 2 3-5 7" />
  </> },
  { id: 'lightning', name: 'Lightning', mark:
    <path d="M16 2 2 15h11v11l13-14H16Z" fill="currentColor" stroke="none" /> },
];

function symbolFor(value) {
  // The old note stored arbitrary strings. Only literal symbol names/IDs are unambiguous.
  return symbols.find(({ id, name }) => value?.symbol === id || value === id || value === name);
}

function loadSlots() {
  const saved = read(KEY, null);
  return positions.map((_, index) => {
    const value = Array.isArray(saved) ? saved[index] : null;
    return typeof value === 'string' || symbolFor(value) ? value : null;
  });
}

function saveSlots(slots) {
  write(KEY, slots);
  window.dispatchEvent(new Event(SYNC_EVENT));
}

function Mark({ symbol }) {
  return <svg viewBox="0 0 28 28" width="28" height="28" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{symbol.mark}</svg>;
}

// Keep an already visible control in place. On a short screen, reveal a choice
// only when the player would otherwise be typing into an off-screen picker.
function focusControl(node) {
  if (!node) return;
  node.focus({ preventScroll: true });
  const rect = node.getBoundingClientRect();
  if (rect.bottom > window.innerHeight || rect.top < 0) node.scrollIntoView({ block: 'nearest', behavior: 'instant' });
}

export default function SafeCodeNote({ readOnly = false } = {}) {
  const [slots, setSlots] = useState(loadSlots);
  const [editing, setEditing] = useState(null);
  const slotRefs = useRef([]);
  const choiceRefs = useRef([]);
  const id = useId();

  useEffect(() => {
    const sync = () => setSlots(loadSlots());
    const storage = event => { if (event.key === KEY || event.key === null) sync(); };
    const reset = ({ detail }) => {
      if (detail?.all || detail?.mapId === 'der-eisendrache') {
        remove(KEY);
        setEditing(null);
        sync();
      }
    };
    window.addEventListener(SYNC_EVENT, sync);
    window.addEventListener('storage', storage);
    window.addEventListener(PROGRESS_RESET_EVENT, reset);
    sync();
    return () => {
      window.removeEventListener(SYNC_EVENT, sync);
      window.removeEventListener('storage', storage);
      window.removeEventListener(PROGRESS_RESET_EVENT, reset);
    };
  }, []);

  useLayoutEffect(() => {
    if (editing === null) return;
    const selected = choiceRefs.current.find(node => node?.getAttribute('aria-pressed') === 'true');
    focusControl(selected ?? choiceRefs.current[0]);
  }, [editing]);

  function close(position = editing) {
    setEditing(null);
    focusControl(slotRefs.current[position]);
  }

  function choose(value) {
    const next = loadSlots();
    next[editing] = value;
    saveSlots(next);
    close();
  }

  function moveChoice(event, index) {
    const last = symbols.length - 1;
    const next = { ArrowRight: (index + 1) % symbols.length,
      ArrowLeft: (index + last) % symbols.length, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    focusControl(choiceRefs.current[next]);
  }

  const current = editing === null ? null : symbolFor(slots[editing]);
  if (readOnly) return <div className="dq-code">
    <span>Clock Tower entry</span>
    <ol aria-label="Clock Tower code">
      {slots.map((value, index) => {
        const symbol = symbolFor(value);
        const name = symbol?.name ?? (value || 'Empty');
        return <li key={positions[index]} aria-label={positions[index] + ': ' + name}>
          <small>{positions[index]}</small>
          {symbol ? <Mark symbol={symbol} /> : <span title={name}>{value || '—'}</span>}
        </li>;
      })}
    </ol>
  </div>;
  return (
    <div className="de-safe-note" role="group" aria-labelledby={id + '-title'}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setEditing(null); }}
      onKeyDown={event => {
        if (event.key === 'Escape' && editing !== null) {
          event.preventDefault();
          event.stopPropagation();
          close();
        }
      }}>
      <span className="gref__label" id={id + '-title'}>Safe code · this visit</span>
      <ol className="de-safe-note__slots">
        {slots.map((value, index) => {
          const symbol = symbolFor(value);
          const name = symbol?.name ?? (value ? 'Previous note: ' + value : 'Empty');
          return <li key={positions[index]}>
            <button type="button" className="de-safe-slot" ref={node => { slotRefs.current[index] = node; }}
              aria-label={positions[index] + ': ' + name} aria-expanded={editing === index}
              aria-controls={id + '-choices'} title={value && !symbol ? name : undefined}
              onClick={() => setEditing(editing === index ? null : index)}>
              <small>{positions[index]}</small>
              {symbol ? <Mark symbol={symbol} /> : <span className="de-safe-slot__text">{value || '—'}</span>}
            </button>
          </li>;
        })}
      </ol>
      <div className="de-safe-note__choices" id={id + '-choices'} hidden={editing === null}>
        {editing !== null && <div key={editing} className="de-safe-picker" role="group" aria-label={positions[editing] + ' symbol choices'}>
          {symbols.map((symbol, index) => <button key={symbol.id} type="button" className="de-safe-choice"
            ref={node => { choiceRefs.current[index] = node; }} aria-pressed={symbol === current}
            onKeyDown={event => moveChoice(event, index)}
            onClick={() => choose({ symbol: symbol.id })}><Mark symbol={symbol} />{symbol.name}</button>)}
          <button type="button" className="de-safe-note__clear" disabled={!slots[editing]}
            onClick={() => choose(null)}>Clear {positions[editing].toLowerCase()} slot</button>
        </div>}
      </div>
      <button type="button" className="de-safe-note__clear" disabled={!slots.some(Boolean)}
        onClick={() => { saveSlots(positions.map(() => null)); close(editing ?? 0); }}>Clear code</button>
    </div>
  );
}
