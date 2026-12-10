import React, { createContext, useContext, useEffect, useState } from 'react';

const RunContext = createContext(null);
const key = 'zombies-hub:zetsubou:field-log:v1';
const empty = () => ({ rounds: [0, 0, 0, 0], cogs: [false, false, false], shellBed: 0, mainCrop: 0 });

function readRun() {
  try {
    let tabLog;
    try { tabLog = window.sessionStorage.getItem(key); } catch { /* Try the device copy. */ }
    const saved = JSON.parse(tabLog ?? window.localStorage.getItem(key));
    if (Array.isArray(saved?.rounds) && saved.rounds.length === 4 &&
        saved.rounds.every(r => Number.isInteger(r) && r >= 0 && r <= 4) &&
        Array.isArray(saved.cogs) && saved.cogs.length === 3 && saved.cogs.every(c => typeof c === 'boolean')) {
      const { shellBed } = saved;
      return { ...saved, shellBed: Number.isInteger(shellBed) && shellBed >= 0 && shellBed < 3 ? shellBed : 0,
        mainCrop: saved.mainCrop === 1 ? 1 : 0 };
    }
  } catch { /* The field log also works when storage is unavailable. */ }
  return empty();
}

export function IslandRun({ children }) {
  const [run, setRun] = useState(readRun);
  useEffect(() => {
    const snapshot = JSON.stringify(run);
    try { window.localStorage.setItem(key, snapshot); } catch { /* A tab can still retain its own log. */ }
    try { sessionStorage.setItem(key, snapshot); } catch { /* Keep this visit's record in memory. */ }
  }, [run]);

  function record(plot, value) {
    setRun(previous => ({ ...previous, rounds: previous.rounds.map((current, i) => i === plot ? value : current) }));
  }

  function toggleCog(index) {
    setRun(previous => ({ ...previous, cogs: previous.cogs.map((current, i) => i === index ? !current : current) }));
  }

  function selectBed(shellBed) {
    setRun(previous => ({ ...previous, shellBed }));
  }

  function selectMainCrop(mainCrop) {
    setRun(previous => ({ ...previous, mainCrop }));
  }

  return <RunContext.Provider value={{ ...run, record, toggleCog, selectBed, selectMainCrop }}>{children}</RunContext.Provider>;
}

export const useIslandRun = () => useContext(RunContext);
