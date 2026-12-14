import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { read, remove, write } from '../../../../shared/storage';
import { PROGRESS_RESET_EVENT } from '../../../../shared/achievements/achievements';
import { pinnedBottom } from '../../../../shared/guide/pinnedBottom';

import { Mark, symbols } from '../data/terminalMarks';

const KEY = 'zh-de-safe-code';
const SYNC_EVENT = 'zh-de-safe-code-change';
const positions = ['Top', 'Middle', 'Bottom'];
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

// Keep an already visible control in place. On a short screen, reveal a choice
// only when the player would otherwise be typing into an off-screen picker.
// The bars pinned over the page hide a control as surely as the screen edge does.
function focusControl(node) {
  if (!node) return;
  node.focus({ preventScroll: true });
  const top = pinnedBottom();
  let rect = node.getBoundingClientRect();
  if (rect.bottom > window.innerHeight || rect.top < 0) {
    node.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    rect = node.getBoundingClientRect();
  }
  if (rect.top < top) window.scrollBy({ top: rect.top - top - 8, behavior: 'instant' });
}

export default function SafeCodeNote({ readOnly = false } = {}) {
  const [slots, setSlots] = useState(loadSlots);
  const [editing, setEditing] = useState(null);
  const slotRefs = useRef([]);
  const choiceRefs = useRef([]);
  const noteRef = useRef(null);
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

  // iOS Safari reports no relatedTarget when a button is tapped, so blur alone cannot tell an
  // inside tap from an outside one. Taps outside the note are handled here instead.
  useEffect(() => {
    if (editing === null) return undefined;
    const outside = event => { if (!noteRef.current?.contains(event.target)) setEditing(null); };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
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
    <div className="de-safe-note" ref={noteRef} role="group" aria-labelledby={id + '-title'}
      onBlur={event => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setEditing(null); }}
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
            onClick={() => choose(symbol.name)}><Mark symbol={symbol} />{symbol.name}</button>)}
          <button type="button" className="de-safe-note__clear" disabled={!slots[editing]}
            onClick={() => choose(null)}>Clear {positions[editing].toLowerCase()} slot</button>
        </div>}
      </div>
      <button type="button" className="de-safe-note__clear" disabled={!slots.some(Boolean)}
        onClick={() => { saveSlots(positions.map(() => null)); close(editing ?? 0); }}>Clear code</button>
    </div>
  );
}
