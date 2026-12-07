import React, { useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

const base = '/maps/mob-of-the-dead';
const tabs = [
  ['', 'Guide'],
  ['/plane', 'Plane'],
  ['/retriever-skulls', 'Retriever + Skulls'],
  ['/codes', 'Codes'],
  ['/final-step', 'Final Fight'],
];

export default function Nav() {
  const { pathname } = useLocation();
  const row = useRef(null);
  useEffect(() => {
    const nav = row.current;
    const active = nav.querySelector('[aria-current="page"]');
    if (!active || nav.scrollWidth <= nav.clientWidth) return;
    nav.scrollLeft += active.getBoundingClientRect().left - nav.getBoundingClientRect().left
      - (nav.clientWidth - active.offsetWidth) / 2;
  }, [pathname]);

  return (
    <nav className="mob-nav" aria-label="Mob of the Dead guide navigation">
      <div className="mob-nav__rail" ref={row}>
        {tabs.map(([path, label]) => (
          <NavLink key={label} to={base + path} end>{label}</NavLink>
        ))}
      </div>
    </nav>
  );
}
