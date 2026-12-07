import React, { useState } from 'react';
import originsSpeedRun from '../../../../../shared/data/originsSpeedRun';
import { read, write } from '../../../../../shared/storage';

const key = 'zh-origins-speedrun-loadout';
const items = originsSpeedRun.loadout;

export default function SpeedRunPrep() {
  const [checked, setChecked] = useState(() => {
    const saved = read(key, []);
    return Array.isArray(saved) ? items.filter(item => saved.includes(item)) : [];
  });
  function update(next) {
    setChecked(next);
    write(key, next);
  }
  return (
    <div className="speedrun-prep">
      <section className="speedrun-card">
        <div className="speedrun-card__heading"><h2>Loadout</h2><span role="status">{checked.length} / {items.length} ready</span></div>
        <ul className="speedrun-checklist">
          {items.map(item => <li key={item}>
            <label><input type="checkbox" checked={checked.includes(item)} onChange={e => update(
              e.target.checked ? [...checked, item] : checked.filter(value => value !== item)
            )} /><span>{item}</span></label>
          </li>)}
        </ul>
        {checked.length > 0 && <button className="speedrun-text-button" type="button" onClick={() => update([])}>Clear loadout checks</button>}
      </section>
      <section className="speedrun-card">
        <div className="speedrun-card__heading"><h2>Timing rules</h2></div>
        <dl className="speedrun-rules">
          {originsSpeedRun.quickRules.map(rule => <div key={rule.label}><dt>{rule.label}</dt><dd>{rule.text}</dd></div>)}
        </dl>
      </section>
    </div>
  );
}
