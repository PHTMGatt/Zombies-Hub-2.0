import React, { useEffect, useId, useRef, useState } from 'react';
import { PROGRESS_RESET_EVENT } from '../../../../shared/achievements/achievements';
import { read, remove as removeStored, write } from '../../../../shared/storage';
import { enterRune, inventoryRunes, readSymbolSlots, symbolNoteKey } from '../data/kronoriumOrder';
import first from '../assets/rev-ref/tab-rune-1.png';
import second from '../assets/rev-ref/tab-rune-2.png';
import third from '../assets/rev-ref/tab-rune-3.png';
import fourth from '../assets/rev-ref/tab-rune-4.png';

const images = new Map([['1', first], ['2', second], ['3', third], ['4', fourth]]);
const changeEvent = 'zh-run-note-change';
const load = () => readSymbolSlots(read(symbolNoteKey, null));

export default function KronoriumOrder() {
  const id = useId();
  const [slots, setSlots] = useState(load);
  const taps = useRef([]);
  const firstChoice = useRef(null);

  useEffect(() => {
    const refresh = () => { taps.current = []; setSlots(load()); };
    const sync = ({ detail }) => {
      if (detail?.key === symbolNoteKey && detail.source !== id) refresh();
    };
    const onStorage = ({ key }) => { if (key === null || key === symbolNoteKey) refresh(); };
    const reset = ({ detail }) => {
      if (detail?.all || detail?.mapId === 'revelations') {
        removeStored(symbolNoteKey);
        refresh();
      }
    };
    window.addEventListener(changeEvent, sync);
    window.addEventListener('storage', onStorage);
    window.addEventListener(PROGRESS_RESET_EVENT, reset);
    return () => {
      window.removeEventListener(changeEvent, sync);
      window.removeEventListener('storage', onStorage);
      window.removeEventListener(PROGRESS_RESET_EVENT, reset);
    };
  }, [id]);

  function save(next) {
    write(symbolNoteKey, next);
    setSlots(next);
    window.dispatchEvent(new CustomEvent(changeEvent, { detail: { key: symbolNoteKey, source: id } }));
  }

  function choose(number) {
    const current = load();
    const next = enterRune(current, number);
    if (current === next) return;
    taps.current.push(current.indexOf(''));
    save(next);
  }

  function remove(index) {
    const current = load();
    if (!current[index]) return;
    taps.current = taps.current.filter(slot => slot !== index);
    save(current.map((value, slot) => slot === index ? '' : value));
    const releasedRune = document.getElementById(id + '-rune-' + current[index]);
    (releasedRune || firstChoice.current)?.focus();
  }

  function undo() {
    const current = load();
    remove(taps.current.at(-1) ?? current.findLastIndex(Boolean));
  }

  function clear() {
    taps.current = [];
    save(readSymbolSlots(null));
    firstChoice.current?.focus();
  }

  const hasOrder = slots.some(Boolean);
  return (
    <section className="rev-rune-note" role="group" aria-label="Kronorium order" aria-describedby={id + '-cue'}>
      <p className="rev-rune-cue" id={id + '-cue'}>
        <strong>Tap the runes in book order.</strong>{' '}<span>Tab shows 1–4 left to right.</span>
      </p>
      <div className="rev-rune-choices">
        {inventoryRunes.map(({ number, name }, index) => {
          const used = slots.includes(number);
          return (
            <button key={number} type="button" id={id + '-rune-' + number} ref={index === 0 ? firstChoice : undefined}
              aria-label={'Rune ' + number + ', ' + name}
              aria-disabled={used || !slots.includes('')} onClick={() => choose(number)}>
              <img src={images.get(number)} width="32" height="32" alt="" />
              <span>{number}{used && <small aria-hidden="true">✓</small>}</span>
            </button>
          );
        })}
      </div>
      <div className="rev-rune-toolbar">
        <p className="rev-rune-caption">Your order {hasOrder && <small>· Tap to remove</small>}</p>
        <button type="button" aria-label="Undo last" disabled={!hasOrder} onClick={undo}>Undo</button>
        <button type="button" aria-label="Clear for a new game" disabled={!hasOrder} onClick={clear}>Clear</button>
      </div>
      <ol className="rev-rune-order" aria-label="Your order">
        {slots.map((value, index) => {
          const glyph = images.get(value);
          return (
            <li key={index}>
              {value ? (
                <button type="button" aria-label={'Remove ' + value + ' from position ' + (index + 1)} onClick={() => remove(index)}>
                  {glyph && <img src={glyph} width="32" height="32" alt="" />}
                  {value}
                </button>
              ) : <span aria-label={'Position ' + (index + 1) + ' empty'}>—</span>}
            </li>
          );
        })}
      </ol>
      <span className="rev-rune-status" role="status" aria-atomic="true">
        {hasOrder ? 'Your order: ' + slots.map(value => value || 'blank').join(', ') : 'Order empty'}
      </span>
    </section>
  );
}
