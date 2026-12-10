import { useEffect, useState } from 'react';
import { read, write } from '../../../../shared/storage';
import { icarusParts } from '../data/mobGuide';

const changed = 'zh-mob-fuel-changed';
const fuelKey = (trip, can) => 'zh-mob-fuel:' + trip + ':' + can;

function oldFuel(trip) {
  try {
    const saved = JSON.parse(sessionStorage.getItem('zh-mob-icarus-' + trip));
    return Array.isArray(saved) ? saved : [];
  } catch { return []; }
}

function delivered(trip) {
  const old = oldFuel(trip);
  return new Set(icarusParts.filter(({ name }) => read(fuelKey(trip, name), old.includes(name)) === true)
    .map(({ name }) => name));
}

export default function useMobFuel(trip) {
  const [checked, setChecked] = useState(() => delivered(trip));
  useEffect(() => {
    // Import checked boxes from older session-only saves before this tab closes.
    const old = oldFuel(trip);
    for (const { name } of icarusParts) {
      const key = fuelKey(trip, name);
      if (old.includes(name) && read(key, null) === null) write(key, true);
    }
    const refresh = () => setChecked(delivered(trip));
    const storage = event => {
      if (!event.key || event.key.startsWith('zh-mob-fuel:' + trip + ':')) refresh();
    };
    const local = event => {
      if (event.detail === trip) refresh();
    };
    window.addEventListener('storage', storage);
    window.addEventListener(changed, local);
    refresh();
    return () => {
      window.removeEventListener(changed, local);
      window.removeEventListener('storage', storage);
    };
  }, [trip]);

  function save(name, value) {
    write(fuelKey(trip, name), value);
    window.dispatchEvent(new CustomEvent(changed, { detail: trip }));
  }
  function clear() {
    for (const { name } of icarusParts) write(fuelKey(trip, name), false);
    window.dispatchEvent(new CustomEvent(changed, { detail: trip }));
  }
  return { checked, save, clear };
}
