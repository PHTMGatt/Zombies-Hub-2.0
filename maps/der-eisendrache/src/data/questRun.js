import { useEffect, useState } from 'react';
import { read, remove, write } from '../../../../shared/storage';
import { PROGRESS_RESET_EVENT } from '../../../../shared/achievements/achievements';
import deGuideSteps from './deGuideSteps';
import { wispLocations } from './wispLocations';
import stepDetails from './stepDetails';
import { clearBowRun } from './bowRun';

export const RUN_KEY = 'zh-de-companion-run';
const CHANGE = 'zh-de-companion-run-change';
const steps = deGuideSteps.map(step => step.id);
const objects = wispLocations.map(spot => spot.id);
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
    last: steps.includes(saved.last) ? saved.last : steps[0],
    done: Array.isArray(saved.done) ? uniqueKnown(saved.done, steps) : legacyDone(saved, first),
    first, second: uniqueKnown(saved.second, objects).slice(0, 4),
    tint: keeperTints.some(tint => tint.k === saved.tint) ? saved.tint : '',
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

function markVisit(id) {
  if (steps.includes(id)) update(run => run.last === id ? run : { ...run, last: id });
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

function resetRun() {
  clearBowRun();
  remove(RUN_KEY);
  remove('zh-de-safe-code');
  window.dispatchEvent(new Event('zh-de-safe-code-change'));
  window.dispatchEvent(new Event(CHANGE));
}

export default function useQuestRun() {
  const [run, setRun] = useState(readRun);
  useEffect(() => {
    const sync = () => setRun(readRun());
    const storage = event => { if (event.key === null || event.key === RUN_KEY) sync(); };
    const reset = ({ detail }) => {
      if (detail?.all || detail?.mapId === 'der-eisendrache') resetRun();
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
  return { run, toggleStep, markVisit, recordHit, undoHit, retryHunt, selectTint, resetRun };
}
