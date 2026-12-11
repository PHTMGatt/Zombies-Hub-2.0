import React, { useEffect, useReducer, useState } from 'react';
import { read, write } from '../../../../shared/storage';
import { districts } from '../data/districts';
import '../styles/FlagDefense.css';

const key = 'zh-soe-flag-run';
const changed = 'zh-soe-flag-run-change';
const names = districts.map(district => district.name);
const empty = { district: 'Canals', chimes: 0, delivered: [] };

export function currentRun() {
  const saved = read(key, empty);
  const district = names.includes(saved?.district) ? saved.district : empty.district;
  const delivered = names.filter(name => Array.isArray(saved?.delivered) && saved.delivered.includes(name));
  const chimes = !delivered.includes(district) && [1, 2].includes(saved?.chimes) ? saved.chimes : 0;
  return { district, delivered, chimes };
}

export default function FlagDefense() {
  const [, refresh] = useReducer(n => n + 1, 0);
  const [confirmClear, setConfirmClear] = useState(false);
  useEffect(() => {
    const update = event => {
      if (event.type === 'storage' && event.key !== key && event.key !== null) return;
      setConfirmClear(false);
      refresh();
    };
    window.addEventListener(changed, update);
    window.addEventListener('storage', update);
    return () => {
      window.removeEventListener(changed, update);
      window.removeEventListener('storage', update);
    };
  }, []);

  const run = currentRun();
  const district = districts.find(d => d.name === run.district);
  const delivered = run.delivered.includes(district.name);
  const count = run.delivered.length;
  const actions = ['First spot chimed', 'Second spot chimed', 'Delivered to Keeper'];
  const stage = ['First lightning spot', 'Second lightning spot', 'Ritual altar'];

  function change(action, destination) {
    const latest = currentRun();
    // A second tab may already have advanced this flag while this button was on screen.
    if (JSON.stringify(latest) !== JSON.stringify(run)) { refresh(); return; }
    let next = latest;
    if (action === 'choose' && !latest.chimes && names.includes(destination)) next = { ...latest, district: destination };
    if (action === 'advance' && !delivered) next = latest.chimes < 2
      ? { ...latest, chimes: latest.chimes + 1 }
      : { ...latest, chimes: 0, delivered: [...latest.delivered, latest.district] };
    if (action === 'undo') next = delivered
      ? { ...latest, chimes: 2, delivered: latest.delivered.filter(name => name !== latest.district) }
      : { ...latest, chimes: Math.max(0, latest.chimes - 1) };
    if (action === 'retry' && !delivered) next = { ...latest, chimes: 0 };
    if (action === 'clear') next = empty;
    write(key, next);
    window.dispatchEvent(new Event(changed));
  }

  return <fieldset className="soe-flag-run">
    <legend>Flag defense</legend>
    <label>District <select value={run.district} disabled={run.chimes > 0} onChange={event => change('choose', event.target.value)}>
      {names.map(name => <option key={name} value={name}>{name}{run.delivered.includes(name) ? ' · delivered' : ''}</option>)}
    </select></label>
    <div role="status" className="soe-flag-run__cue">
      <strong>{delivered ? count === 4 ? 'All four Keepers charged' : 'Flag delivered' : stage[run.chimes]}</strong>
      <span>{delivered ? count === 4 ? 'Head to the Sacred Place for the Shadowman.' : 'Choose another district next round.'
        : run.chimes === 2 ? 'Carry the flag to ' + district.room + '.' : district.flagSpots[run.chimes] + '.'}</span>
      <small>{count} / 4 districts delivered</small>
    </div>
    <div className="soe-flag-run__actions">
      {!delivered && <button type="button" className="soe-flag-run__advance" onClick={() => change('advance')}>{actions[run.chimes]}</button>}
      {(run.chimes > 0 || delivered) && <button type="button" onClick={() => change('undo')}>{delivered ? 'Undo delivery' : 'Undo chime'}</button>}
      {run.chimes > 0 && <button type="button" onClick={() => change('retry')}>Broken flag · retry</button>}
    </div>
    {run.chimes > 0 && <p>A broken flag returns to the Rift by Widow’s Wine. Retry this district from its first spot.</p>}
    {(count > 0 || run.chimes > 0) && <div className="soe-flag-run__reset">
      {confirmClear ? <><button type="button" onClick={() => change('clear')}>Clear all flag progress</button><button type="button" onClick={() => setConfirmClear(false)}>Cancel</button></>
        : <button type="button" onClick={() => setConfirmClear(true)}>New flag run</button>}
    </div>}
  </fieldset>;
}
