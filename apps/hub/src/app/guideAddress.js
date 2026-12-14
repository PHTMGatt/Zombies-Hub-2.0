import { isDedicatedMapPath } from '../data/dedicatedGuides.js';

function decoded(text) {
  try { return decodeURIComponent(text); } catch { return text; }
}

// The router opens a guide from an address in any letter case or encoding (/maps/Origins, #step%2D2), but the guides,
// their tabs and Resume compare the plain form (/maps/origins, #step-2). Returns that form, or null when the address
// is plain already or is not a guide's. A fragment that does not decode to an id stays as typed.
export function plainGuideAddress({ pathname, hash }) {
  const path = decoded(pathname).toLowerCase();
  if (!/^[a-z0-9/-]+$/.test(path) || !isDedicatedMapPath(path)) return null;
  const id = decoded(hash.slice(1));
  const fragment = /^[a-z0-9][\w-]*$/i.test(id) ? '#' + id : hash;
  return path === pathname && fragment === hash ? null : { pathname: path, hash: fragment };
}
