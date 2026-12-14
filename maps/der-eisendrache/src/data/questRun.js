import { useEffect, useState } from 'react';
import { read, remove, write } from '../../../../shared/storage';
import { PROGRESS_RESET_EVENT } from '../../../../shared/achievements/achievements';
import deGuideSteps from './deGuideSteps';
import { wispLocations } from './wispLocations';
import stepDetails from './stepDetails';
import { clearBowRun } from './bowRun';
import { symbols } from './terminalMarks';

export const RUN_KEY = 'zh-de-companion-run';
const CHANGE = 'zh-de-companion-run-change';
const steps = deGuideSteps.map(step => step.id);
const objects = wispLocations.map(spot => spot.id);
export const terminalSites = { tower: 'Clock Tower', rocket: 'Rocket Platform' };
export const ragnarokParts = ['Panzer', 'Death Ray', 'Rocket Test'];
const symbolIds = symbols.map(mark => mark.id);
export const keeperTints = stepDetails.find(step => step.id === 'keeper-ritual')
  .refs.find(ref => ref.label === 'Screen tint → bow').items;

function uniqueKnown(values, allowed) {
  return Array.isArray(values) ? [...new Set(values.filter(value => allowed.includes(value)))] : [];
}

function legacyDone(saved, first) {
  // The earlier companion inferred completion from its individual tools.
  const flags = Array.isArray(saved.flags) ? saved.flags : [];
  const sites = uniqueKnown(saved.sites, ['Church courtyard box', 'Mule Kick', 'Knight armours by power', 'Double Tap']);
  const has = flag => flags.includes(flag);
  const completed = {
    'base-bow': has('Base bow'), 'upgrade-bow': has('Required bows ready'),
    gear: has('Death Ray activated') && has('Ragnaroks ready'), 'first-wisps': first.length === 4,
    'past-lab-1': has('Lab supplies'), 'death-ray-safe': has('Safe opened'),
    'simon-vril': has('Vril Generator'), 'second-wisps': has('Keeper Stone'),
    'keeper-ritual': sites.length === 4, 'mpd-prep': has('MPD ready'),
    'keeper-boss': saved.boss === 3, ending: has('Key used'),
  };
  return steps.filter(id => completed[id]);
}

function readRun() {
  const value = read(RUN_KEY, null);
  const saved = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  const first = uniqueKnown(saved.first, objects).slice(0, 4);
  return {
    ...saved,
    bookmark: steps.includes(saved.bookmark) ? saved.bookmark : undefined,
    last: steps.includes(saved.last) ? saved.last : steps[0],
    done: Array.isArray(saved.done) ? uniqueKnown(saved.done, steps) : legacyDone(saved, first),
    ragnarokParts: saved.ragnarokParts === undefined && Array.isArray(saved.flags) && saved.flags.includes('Ragnaroks ready')
      ? [...ragnarokParts] : uniqueKnown(saved.ragnarokParts, ragnarokParts),
    first, second: uniqueKnown(saved.second, objects).slice(0, 4),
    tint: keeperTints.some(tint => tint.k === saved.tint) ? saved.tint : '',
    terminalSite: saved.terminalSite === 'rocket' ? 'rocket' : 'tower',
    terminalLayouts: Object.fromEntries(Object.keys(terminalSites).map(site =>
      [site, uniqueKnown(saved.terminalLayouts?.[site], symbolIds).slice(0, 3)])),
  };
}

function update(change) {
  const current = readRun();
  const next = change(current);
  if (next === current) return;
  write(RUN_KEY, next);
  window.dispatchEvent(new Event(CHANGE));
}

function toggleStep(id) {
  if (!steps.includes(id)) return;
  update(run => ({
    ...run, last: id,
    done: run.done.includes(id) ? run.done.filter(step => step !== id) : [...run.done, id],
  }));
}

function bookmarkStep(id) {
  if (steps.includes(id)) update(run => run.bookmark === id ? run : { ...run, bookmark: id });
}

function markVisit(id) {
  if (steps.includes(id)) update(run => run.last === id ? run : { ...run, last: id });
}

function setRagnarokPart(part, collected) {
  if (!ragnarokParts.includes(part)) return;
  update(run => {
    if (run.ragnarokParts.includes(part) === collected) return run;
    const parts = collected ? [...run.ragnarokParts, part] : run.ragnarokParts.filter(item => item !== part);
    return { ...run, ragnarokParts: parts };
  });
}

function changeHunt(visit, change) {
  if (visit !== 'first' && visit !== 'second') return;
  update(run => {
    const hits = change(run[visit]);
    return hits === run[visit] ? run : { ...run, last: visit + '-wisps', [visit]: hits };
  });
}

function recordHit(visit, spot) {
  if (!objects.includes(spot)) return;
  changeHunt(visit, hits => hits.length < 4 && !hits.includes(spot) ? [...hits, spot] : hits);
}

function undoHit(visit) {
  changeHunt(visit, hits => hits.length ? hits.slice(0, -1) : hits);
}

function retryHunt(visit) {
  changeHunt(visit, hits => hits.length ? [] : hits);
}

function selectTint(tint) {
  if (tint === '' || keeperTints.some(option => option.k === tint)) {
    update(run => ({ ...run, tint, last: 'keeper-ritual' }));
  }
}

function selectTerminal(site) {
  if (Object.hasOwn(terminalSites, site)) update(run => ({
    ...run, terminalSite: site, last: 'simon-vril',
  }));
}

function changeLayout(site, action, symbol) {
  if (!Object.hasOwn(terminalSites, site)) return;
  update(run => {
    const current = run.terminalLayouts[site];
    let next;
    if (action === 'record' && symbolIds.includes(symbol) && !current.includes(symbol) && current.length < 3) {
      next = [...current, symbol];
    } else if (action === 'undo' && current.length) {
      next = current.slice(0, -1);
    } else if (action === 'clear' && current.length) {
      next = [];
    } else return run;
    return { ...run, last: 'simon-vril', terminalSite: site, terminalLayouts: { ...run.terminalLayouts, [site]: next } };
  });
}

export function resetRun() {
  clearBowRun();
  remove(RUN_KEY);
  remove('zh-de-safe-code');
  window.dispatchEvent(new CustomEvent(PROGRESS_RESET_EVENT, { detail: { mapId: 'der-eisendrache' } }));
}

export default function useQuestRun() {
  const [run, setRun] = useState(readRun);
  useEffect(() => {
    const sync = () => setRun(readRun());
    const storage = event => { if (event.key === null || event.key === RUN_KEY) sync(); };
    const reset = ({ detail }) => {
      if (detail?.all || detail?.mapId === 'der-eisendrache') sync();
    };
    window.addEventListener(CHANGE, sync);
    window.addEventListener('storage', storage);
    window.addEventListener(PROGRESS_RESET_EVENT, reset);
    sync();
    return () => {
      window.removeEventListener(CHANGE, sync);
      window.removeEventListener('storage', storage);
      window.removeEventListener(PROGRESS_RESET_EVENT, reset);
    };
  }, []);
  return { run, toggleStep, bookmarkStep, markVisit, setRagnarokPart, recordHit, undoHit, retryHunt, selectTint, selectTerminal, changeLayout, resetRun };
}
