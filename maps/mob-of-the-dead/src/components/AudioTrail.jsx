import React, { useId, useRef, useSyncExternalStore } from 'react';
import { read, remove, write } from '../../../../shared/storage';
import { mobRun } from '../data/mobGuide';

const stops = mobRun.find(step => step.id === 'audio').details.map(line => {
  const divider = line.indexOf(': ');
  return { name: line.slice(0, divider), detail: line.slice(divider + 2) };
});
const key = 'zh-mob-last-headphone';
const changed = 'zh-mob-headphone-changed';

function lastPickup() {
  const value = read(key, 0);
  return Number.isInteger(value) && value >= 0 && value <= stops.length ? value : 0;
}

function subscribe(refresh) {
  const storage = event => { if (!event.key || event.key === key) refresh(); };
  window.addEventListener('storage', storage);
  window.addEventListener(changed, refresh);
  return () => {
    window.removeEventListener('storage', storage);
    window.removeEventListener(changed, refresh);
  };
}

function mark(count) {
  if (count) write(key, count);
  else remove(key);
  window.dispatchEvent(new Event(changed));
}

function nextStop(count) {
  if (count === 0) return 'Once Ferguson finishes, pick up the headphones on the Citadel stairs.';
  if (count === stops.length) return 'After the rooftop tape ends, board the plane in Afterlife.';
  return 'After this tape ends, go to ' + stops[count].name + '.';
}

export default function AudioTrail({ compact = false }) {
  const count = useSyncExternalStore(subscribe, lastPickup, () => 0);
  const group = useId();
  const first = useRef(null);
  const status = count + '/' + stops.length + ' collected. ' + nextStop(count);
  if (compact) return count > 0 ? <p className="mob-landing">{status}</p> : null;
  return <fieldset className="mob-flight-check">
    <legend>Last headset collected</legend>
    <p role="status">{status}</p>
    {stops.map(({ name, detail }, index) => (
      <label key={name}>
        <input type="radio" name={group} ref={index === 0 ? first : undefined}
          aria-label={name} checked={count === index + 1} onChange={() => mark(index + 1)} />
        <span><strong>{name}:</strong> {detail}</span>
      </label>
    ))}
    {count > 0 && <button type="button" onClick={() => { mark(0); first.current?.focus(); }}>Clear headphone trail</button>}
  </fieldset>;
}
