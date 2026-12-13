import React, { createContext, useContext, useEffect, useRef, useState } from 'react';

const RunContext = createContext(null);
const key = 'zombies-hub:zetsubou:field-log:v1';
const empty = () => ({ rounds: [0, 0, 0, 0], cogs: [false, false, false], shellBed: 0, mainCrop: 0 });

function readCopy(storage) {
  try {
    const saved = JSON.parse(window[storage].getItem(key));
    if (Array.isArray(saved?.rounds) && saved.rounds.length === 4 &&
        saved.rounds.every(r => Number.isInteger(r) && r >= 0 && r <= 4) &&
        Array.isArray(saved.cogs) && saved.cogs.length === 3 && saved.cogs.every(c => typeof c === 'boolean')) {
      const { shellBed } = saved;
      return { ...saved, shellBed: Number.isInteger(shellBed) && shellBed >= 0 && shellBed < 3 ? shellBed : 0,
        mainCrop: saved.mainCrop === 1 ? 1 : 0 };
    }
  } catch { /* The field log also works when storage is unavailable. */ }
  return null;
}

function readRun() {
  const device = readCopy('localStorage');
  const tab = readCopy('sessionStorage');
  if (!tab) return device;
  const { deviceAtFailure, ...backup } = tab;
  // Prefer the tab's unsaved change while the device still holds the copy it couldn't replace.
  return !device || deviceAtFailure === JSON.stringify(device) ? backup : device;
}

export function IslandRun({ children }) {
  const [run, setRun] = useState(() => readRun() ?? empty());
  const unsaved = useRef(false); // The device refused the last change, so its copy is older than this tab's.
  useEffect(() => {
    const sync = event => { if (event.key === key) setRun(previous => readRun() ?? previous); };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  // Saved only when the player changes something, on top of what any other tab has saved since.
  function change(update) {
    const latest = (!unsaved.current && readRun()) || run;
    const next = { ...latest, ...update(latest) };
    const snapshot = JSON.stringify(next);
    try { window.localStorage.setItem(key, snapshot); unsaved.current = false; } catch { unsaved.current = true; /* A tab can still retain its own log. */ }
    try {
      const backup = unsaved.current
        ? JSON.stringify({ ...next, deviceAtFailure: JSON.stringify(readCopy('localStorage')) })
        : snapshot;
      window.sessionStorage.setItem(key, backup);
    } catch { /* Keep this visit's record in memory. */ }
    setRun(next);
  }

  function record(plot, value) {
    change(({ rounds }) => ({ rounds: rounds.map((current, i) => i === plot ? value : current) }));
  }

  function toggleCog(index) {
    change(({ cogs }) => ({ cogs: cogs.map((current, i) => i === index ? !run.cogs[index] : current) }));
  }

  function selectBed(shellBed) {
    change(() => ({ shellBed }));
  }

  function selectMainCrop(mainCrop) {
    change(() => ({ mainCrop }));
  }

  return <RunContext.Provider value={{ ...run, record, toggleCog, selectBed, selectMainCrop }}>{children}</RunContext.Provider>;
}

export const useIslandRun = () => useContext(RunContext);
