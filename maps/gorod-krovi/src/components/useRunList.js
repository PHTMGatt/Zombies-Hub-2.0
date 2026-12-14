import { useState } from 'react';

// Each session keeps the current game's pickups and flashed order across tab changes.
export default function useRunList(key, choices) {
  const [items, setItems] = useState(() => {
    try {
      const stored = JSON.parse(window.sessionStorage.getItem(key));
      return Array.isArray(stored) ? [...new Set(stored.filter(item => choices.includes(item)))] : [];
    } catch { return []; }
  });
  function save(next) {
    setItems(next);
    try {
      if (next.length) window.sessionStorage.setItem(key, JSON.stringify(next));
      else window.sessionStorage.removeItem(key);
    } catch { /* Tracking still works for the open page. */ }
  }
  return [items, save];
}
