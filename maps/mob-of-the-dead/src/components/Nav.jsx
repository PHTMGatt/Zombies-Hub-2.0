import React, { useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { guideTabLinks } from '../../../../shared/guide/stepLinks';
import steps from '../data/mobGuideSteps';

const base = '/maps/mob-of-the-dead';
const tabs = [
  ['', 'Main guide'],
  ['/plane', 'Icarus plane'],
  ['/retriever-skulls', 'Hell’s Retriever'],
];

export default function Nav() {
  const location = useLocation();
  const tabLink = guideTabLinks(base, location, steps);
  const row = useRef(null);
  useEffect(() => {
    const nav = row.current;
    const active = nav.querySelector('[aria-current="page"]');
    if (!active || nav.scrollWidth <= nav.clientWidth) return;
    nav.scrollLeft += active.getBoundingClientRect().left - nav.getBoundingClientRect().left
      - (nav.clientWidth - active.offsetWidth) / 2;
  }, [location.pathname]);

  return (
    <nav className="mob-nav" aria-label="Mob of the Dead guide navigation">
      <div className="mob-nav__rail" ref={row}>
        {tabs.map(([path, label]) => (
          <NavLink key={label} to={tabLink(base + path)} end>{label}</NavLink>
        ))}
      </div>
    </nav>
  );
}
