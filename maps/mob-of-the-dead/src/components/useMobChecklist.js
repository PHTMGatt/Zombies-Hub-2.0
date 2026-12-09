import { useState } from 'react';

export default function useMobChecklist(storageKey, names) {
  const [checked, setChecked] = useState(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(storageKey));
      return new Set(names.filter(name => Array.isArray(saved) && saved.includes(name)));
    } catch { return new Set(); }
  });

  function update(next) {
    setChecked(next);
    try { sessionStorage.setItem(storageKey, JSON.stringify([...next])); } catch { /* Keep the current run in memory. */ }
  }

  function toggle(name) {
    const next = new Set(checked);
    if (next.has(name)) next.delete(name);
    else next.add(name);
    update(next);
  }

  return { checked, toggle, clear: () => update(new Set()) };
}
