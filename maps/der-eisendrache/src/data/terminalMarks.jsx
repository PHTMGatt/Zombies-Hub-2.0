import React from 'react';

// Original schematic marks from Groph's safe and the four Clock Tower screens.
export const symbols = [
  { id: 'circle', name: 'Circle', mark: <>
    <path d="M10.5 20v4a10 10 0 1 1 7 0v-4 M9 16h10" />
    <circle cx="14" cy="11" r="1.6" fill="currentColor" stroke="none" />
  </> },
  { id: 'd', name: 'D', mark: <>
    <path d="M4 5h20 M4 23h20 M4 5v5m0 8v5 M8 5c9 1 9 17 0 18" />
    <circle cx="6" cy="14" r="2" fill="currentColor" stroke="none" />
  </> },
  { id: 'rocket', name: 'Rocket', mark: <>
    <path d="m14 2-8 11h16z" fill="currentColor" stroke="none" />
    <path d="M11 14v10m6-10v10 M6 14l-2 3 5 7m13-10 2 3-5 7" />
  </> },
  { id: 'lightning', name: 'Lightning', mark:
    <path d="M16 2 2 15h11v11l13-14H16Z" fill="currentColor" stroke="none" /> },
];

export function Mark({ symbol }) {
  return <svg viewBox="0 0 28 28" width="28" height="28" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{symbol.mark}</svg>;
}
