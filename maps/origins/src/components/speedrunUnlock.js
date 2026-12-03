import { useCallback, useEffect, useState } from 'react';
import { read as readStored, write as writeStored } from '../../../../shared/storage';
import { unlockAchievement } from '../../../../shared/achievements/achievements';

/*
 * Origins Speed Run stays locked until all 7 Lightning switches are set (Bryen, 2026-11-29). This remembers
 * the solve, so Speed Run stays open, and records the "Electrical Panel Solved" achievement.
 * Its own key, on purpose: the old `zh-origins-speedrun-unlocked` flag was also set by finishing the retired
 * step tracker, so it cannot say whether the panel itself was solved. The achievement id keeps its old name
 * so earned records survive.
 */
export const SWITCHES_PATH = '/maps/origins/lightning-staff#switches';
const KEY = 'zh-origins-panel-solved';
const EVENT = 'zh-origins-panel-solved';

export function useSpeedrunUnlock() {
  const [unlocked, setUnlocked] = useState(() => readStored(KEY, false) === true);

  useEffect(() => {
    const sync = () => setUnlocked(readStored(KEY, false) === true);
    window.addEventListener(EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const unlock = useCallback(() => {
    // Also a hidden achievement. unlockAchievement is a no-op once recorded, so solving the panel again
    // re-earns it only after "Reset achievements" (the panel itself stays solved).
    unlockAchievement('origins/speedrun-unlocked');
    writeStored(KEY, true);
    setUnlocked(true);
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return { unlocked, unlock };
}

