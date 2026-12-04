import React, { useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

const BASE = '/maps/mob-of-the-dead';

// Each tab wears the colour of the mechanic it covers, the same code the guide's words use (Marked.jsx):
// Plane = bridge orange, Retriever = Hell's Retriever red, Ending = Afterlife blue (codes and the final flight).
const TABS = [
  { to: BASE, label: 'Guide', tone: 'gold', end: true },
  { to: `${BASE}/plane`, label: 'Plane', tone: 'bridge' },
  { to: `${BASE}/retriever-skulls`, label: 'Retriever', tone: 'retriever' },
  { to: `${BASE}/ending`, label: 'Ending', tone: 'afterlife' },
];

const Nav = () => {
  const { pathname } = useLocation();
  const rowRef = useRef(null);

  // On narrow screens the row scrolls sideways; keep the current tab in view (the row only, never the page).
  useEffect(() => {
    const row = rowRef.current;
    const active = row?.querySelector('a[aria-current="page"]');
    if (!row || !active || row.scrollWidth <= row.clientWidth) return;
    const rowBox = row.getBoundingClientRect();
    const activeBox = active.getBoundingClientRect();
    row.scrollLeft += activeBox.left - rowBox.left - (rowBox.width - activeBox.width) / 2;
  }, [pathname]);

  return (
    <nav className="mob-tabs" aria-label="Mob of the Dead guide navigation">
      <ul className="mob-tabs__row" ref={rowRef}>
        {TABS.map((tab) => (
          <li key={tab.to}>
            <NavLink to={tab.to} end={tab.end} className={`mob-tab mob-tab--${tab.tone}`}>{tab.label}</NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Nav;
