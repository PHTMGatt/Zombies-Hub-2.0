import React, { useEffect, useRef, useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import { PROGRESS_RESET_EVENT } from '../../../../shared/achievements/achievements';
import { read, write } from '../../../../shared/storage';
import { symbols } from '../data/symbols';

// Same record as the old typed note, so "Reset map" still clears it. Anything that is not a symbol is ignored.
const KEY = 'zh-soe-train-symbols';
const SLOTS = ['Canals', 'Footlight', 'Waterfront'];
const EMPTY = ['', '', ''];
const symbolOf = id => symbols.find(symbol => symbol.id === id);

function load() {
  const saved = read(KEY, EMPTY);
  return SLOTS.map((_, index) => Array.isArray(saved) && symbolOf(saved[index]) ? saved[index] : '');
}

export function SymbolMark({ symbol }) {
  return (
    <svg className="soe-symbol" viewBox={'0 0 60 ' + symbol.height} aria-hidden="true">
      {symbol.cross
        ? [0, 90, 180, 270].map(turn => <path key={turn} d={symbol.cross} transform={`rotate(${turn} 30 30)`} />)
        : <path d={symbol.path} />}
    </svg>
  );
}

export default function SymbolPicker() {
  const [picked, setPicked] = useState(load);
  const [open, setOpen] = useState(null);
  const slots = useRef([]);
  const count = picked.filter(Boolean).length;

  useEffect(() => {
    const reset = ({ detail }) => { if (detail?.all || detail?.mapId === 'shadows-of-evil') setPicked(EMPTY); };
    window.addEventListener(PROGRESS_RESET_EVENT, reset);
    return () => window.removeEventListener(PROGRESS_RESET_EVENT, reset);
  }, []);

  function save(next) {
    setPicked(next);
    write(KEY, next);
  }
  function close(index) {
    setOpen(null);
    slots.current[index]?.focus();
  }
  function choose(id) {
    save(picked.map((value, index) => index === open ? id : value));
    close(open);
  }

  return (
    <div className="soe-symbols">
      <div className="soe-symbols__pick" onKeyDown={event => { if (event.key === 'Escape' && open !== null) close(open); }}>
        <div className="soe-symbols__slots">
          {SLOTS.map((name, index) => {
            const symbol = symbolOf(picked[index]);
            return (
              <button key={name} type="button" ref={node => { slots.current[index] = node; }} aria-expanded={open === index}
                aria-controls="soe-symbol-list" onClick={() => setOpen(open === index ? null : index)}>
                <span>{name}</span>
                {symbol ? <SymbolMark symbol={symbol} /> : <em>Pick</em>}
                {symbol && <span className="soe-sr">{symbol.name}</span>}
                <FiChevronDown aria-hidden="true" />
              </button>
            );
          })}
        </div>
        <div id="soe-symbol-list" className="soe-symbols__list" role="group" hidden={open === null}
          aria-label={open === null ? undefined : SLOTS[open] + ' symbol'}>
          {symbols.map(symbol => {
            const elsewhere = picked.some((id, index) => id === symbol.id && index !== open);
            return (
              <button key={symbol.id} type="button" disabled={elsewhere} aria-label={symbol.name}
                aria-pressed={open !== null && picked[open] === symbol.id} onClick={() => choose(symbol.id)}>
                <SymbolMark symbol={symbol} />
              </button>
            );
          })}
        </div>
        <p role="status">{count === 3 ? 'Shock the three lit symbols in the Rift, as the Beast.' : 'Tap a district and pick the symbol you saw.'}</p>
        {count > 0 && <button type="button" className="soe-symbols__clear" onClick={() => { save(EMPTY); close(0); }}>New game, clear them</button>}
      </div>
      <figure className="soe-wall">
        <div className="soe-wall__arch">
          {symbols.map(symbol => (
            <span key={symbol.id} data-lit={picked.includes(symbol.id) || undefined} style={{ left: symbol.x + '%', top: symbol.y + '%' }}>
              <SymbolMark symbol={symbol} />
            </span>
          ))}
        </div>
        <figcaption>The Rift wall, by the Mystery Box</figcaption>
      </figure>
    </div>
  );
}
