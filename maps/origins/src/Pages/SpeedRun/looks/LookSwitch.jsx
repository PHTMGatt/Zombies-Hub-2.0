import React, { lazy } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './LookSwitch.css';

/*
 * Development only: lets Bryen try the Route page in different looks (?look=tactical). A real build has only the
 * Cinematic page, because import.meta.env.DEV is false there and these imports are left out of it.
 * Each look is its own file, so the Cinematic page never loads the others.
 */
export const LOOKS = import.meta.env.DEV
  ? {
      // Bryen, 2026-11-30: the Speed Run page is Cinematic, and anything new starts from it. Add a variation here.
      // Tactical is gone for good; both versions are in artifacts/speedrun-fable/trashed-tactical/.
      // The first Interactive 3D (marked BAD) is kept for comparison, off the bar: ?look=interactive.
      interactive: { label: 'Interactive 3D (first)', old: true, Page: lazy(() => import('./InteractiveLook')) },
    }
  : {};

export function LookSwitch({ look }) {
  const { pathname } = useLocation();
  const all = [['', 'Cinematic'], ...Object.entries(LOOKS).filter(([id, { old }]) => !old || id === look).map(([id, { label }]) => [id, label])];
  if (all.length < 2) return null; // nothing to switch to
  return (
    <nav className="look-switch" aria-label="Try a look (development only)">
      {all.map(([id, label]) => (
        <Link
          key={id || 'cinematic'}
          to={{ pathname, search: id ? `?look=${id}` : '' }}
          replace
          aria-current={id === (look ?? '') ? 'true' : undefined}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
