import { useEffect, useState } from 'react';
import { read, write } from '../../../../shared/storage';

const changed = 'zh-mob-checklist-changed';

function earlierChecks(key) {
  try {
    const saved = JSON.parse(sessionStorage.getItem(key));
    return Array.isArray(saved) ? saved : [];
  } catch { return []; }
}

function load(legacyKey, prefix, items) {
  const earlier = earlierChecks(legacyKey);
  return new Set(items.filter(({ name }) => read(prefix + name, earlier.includes(name)) === true)
    .map(({ name }) => name));
}

// A record per item lets two open tabs update different pickups without erasing each other's work.
export default function useMobChecklist(legacyKey, items, prefix = legacyKey + ':') {
  const [checked, setChecked] = useState(() => load(legacyKey, prefix, items));
  useEffect(() => {
    const earlier = earlierChecks(legacyKey);
    for (const { name } of items) {
      if (earlier.includes(name) && read(prefix + name, null) === null) write(prefix + name, true);
    }
    const refresh = () => setChecked(load(legacyKey, prefix, items));
    const storage = event => { if (!event.key || event.key.startsWith(prefix)) refresh(); };
    const local = event => { if (event.detail === prefix) refresh(); };
    window.addEventListener('storage', storage);
    window.addEventListener(changed, local);
    refresh();
    return () => {
      window.removeEventListener('storage', storage);
      window.removeEventListener(changed, local);
    };
  }, [legacyKey, items, prefix]);

  function notify() {
    window.dispatchEvent(new CustomEvent(changed, { detail: prefix }));
  }
  function save(name, value) {
    write(prefix + name, value);
    notify();
  }
  function clear() {
    for (const { name } of items) write(prefix + name, false);
    notify();
  }
  return { checked, save, clear };
}
