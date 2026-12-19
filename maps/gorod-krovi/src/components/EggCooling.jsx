import React, { useEffect, useId, useReducer } from 'react';
import { read, write } from '../../../../shared/storage';
import '../styles/EggCooling.css';

const key = 'zh-gorod-egg-heat-round';
const changed = 'zh-gorod-egg-heat-round-change';
const valid = value => typeof value === 'string' && /^[1-9]\d{0,2}$/.test(value);

export default function EggCooling() {
  const field = useId();
  const [, refresh] = useReducer(n => n + 1, 0);
  const saved = read(key, '');
  const value = valid(saved) ? saved : '';

  useEffect(() => {
    const update = event => { if (event.type !== 'storage' || event.key === key || event.key === null) refresh(); };
    window.addEventListener(changed, update);
    window.addEventListener('storage', update);
    return () => {
      window.removeEventListener(changed, update);
      window.removeEventListener('storage', update);
    };
  }, []);

  function setRound(next) {
    if (next !== '' && !valid(next)) return;
    write(key, next);
    window.dispatchEvent(new Event(changed));
  }

  return <div className="gk-egg-cooling" role="group" aria-label="Dragon Egg cooling">
    <label htmlFor={field}>Round heated in nest</label>
    <input id={field} type="text" inputMode="numeric" pattern="[0-9]*" autoComplete="off" maxLength={3}
      placeholder="Round" value={value} onChange={event => setRound(event.target.value)} />
    <p role="status">{value
      ? <>Collect from the nest on <strong>round {Number(value) + 2}</strong>. Let round {Number(value) + 1} finish first.</>
      : 'After the dragon breath ends, finish this round and the next full round.'}</p>
    {value && <button type="button" onClick={() => { setRound(''); document.getElementById(field)?.focus(); }}>Clear round</button>}
  </div>;
}
