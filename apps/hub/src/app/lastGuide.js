import { useSyncExternalStore } from 'react';
import { criticalRoutePaths } from '../../../../scripts/critical-routes.mjs';
import { read, write } from '../../../../shared/storage';
import { isDedicatedMapPath } from '../data/dedicatedGuides';
import { routeTitle } from './routeMetadata';

const storageKey = 'zh-last-guide-location';
const guides = new Set(criticalRoutePaths.filter(isDedicatedMapPath));
const slug = /^[a-z0-9][a-z0-9-]{0,63}$/i;
const guideParams = {
  '/maps/der-eisendrache/wisps': { spot: slug, hunt: /^(first|second)$/ },
  '/maps/gorod-krovi/trophies': { challenge: slug },
  '/maps/shadows-of-evil/step-details': { via: /^speed-run$/ },
  '/maps/revelations/helmets': { item: slug },
};

function validParam(path, name, value) {
  if (name === 'from') return slug.test(value);
  if (path.startsWith('/maps/der-eisendrache/bows/') && name === 'lookup') return value === '1';
  if (path.startsWith('/maps/origins/speed-run') && name === 'checkpoint') return slug.test(value);
  if (path.startsWith('/maps/shadows-of-evil')) {
    if (name === 'crew') return value === '4';
    if (name === 'split') return /^[1-9]\d?$/.test(value);
  }
  const params = guideParams[path];
  return Boolean(params && Object.hasOwn(params, name) && params[name].test(value));
}

function guideLocation(raw, live = false) {
  if (typeof raw !== 'string' || raw.length > 512) return null;
  const parts = /^(\/maps\/[a-z0-9/-]+)(?:\?([^#]*))?(?:#([^#]*))?$/.exec(raw);
  if (!parts) return null;
  const path = parts[1].replace(/\/+$/, '');
  if (!guides.has(path)) return null;
  const query = new URLSearchParams();
  for (const [name, value] of new URLSearchParams(parts[2])) {
    if (validParam(path, name, value)) query.set(name, value);
  }
  const id = parts[3];
  const anchor = id && slug.test(id) && (!live || document.getElementById(id)) ? '#' + id : '';
  return { to: path + (query.size ? '?' + query : '') + anchor, title: routeTitle(path).split(' | ')[0] };
}

export function rememberGuide({ pathname, search, hash }) {
  const entry = guideLocation(pathname + search + hash, true);
  if (entry) write(storageKey, entry.to);
}

function onGuideStorageChange(refresh) {
  const update = event => { if (event.key === storageKey || event.key === null) refresh(); };
  window.addEventListener('storage', update);
  return () => window.removeEventListener('storage', update);
}

function savedUrl() {
  const value = read(storageKey, null);
  return typeof value === 'string' ? value : null;
}

export function useLastGuide() {
  const value = useSyncExternalStore(onGuideStorageChange, savedUrl, () => null);
  return guideLocation(value);
}
