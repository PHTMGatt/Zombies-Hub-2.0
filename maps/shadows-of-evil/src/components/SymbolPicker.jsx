import React, { useEffect, useRef, useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import { PROGRESS_RESET_EVENT } from '../../../../shared/achievements/achievements';
import { read, write } from '../../../../shared/storage';
import { symbols } from '../data/symbols';
import RiftWall from './RiftWall';
import SymbolMark from './SymbolMark';

// Same record as the old typed note, so "Reset map" still clears it. Anything that is not a symbol is ignored.
const KEY = 'zh-soe-train-symbols';
const SLOTS = ['Canals', 'Footlight', 'Waterfront'];
const EMPTY = ['', '', ''];
export const symbolOf = id => symbols.find(symbol => symbol.id === id);

export function savedSymbols() {
  const saved = read(KEY, EMPTY);
  return SLOTS.map((_, index) => Array.isArray(saved) && symbolOf(saved[index]) ? saved[index] : '');
}

// `children` sit above the slots, beside the wall.
export default function SymbolPicker({ children }) {
  const [picked, setPicked] = useState(savedSymbols);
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
        {children && <div className="soe-stage__text">{children}</div>}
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
        <p role="status">{count === 3 ? 'Turn Beast in the Rift and shock the three lit symbols. The wall opens.' : 'Tap a district and pick the symbol you saw.'}</p>
        {count > 0 && <button type="button" className="soe-symbols__clear" onClick={() => { save(EMPTY); close(0); }}>New game, clear them</button>}
      </div>
      <RiftWall picked={picked} />
    </div>
  );
}
