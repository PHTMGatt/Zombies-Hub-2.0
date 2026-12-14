import React, { useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { guideTabLinks } from '../../../../shared/guide/stepLinks';
import steps from '../data/mobGuideSteps';
import { mobBase as base, mobTabs as tabs, mobTabCurrent } from '../data/mobTabs';

export default function Nav() {
  const location = useLocation();
  const tabLink = guideTabLinks(base, location, steps);
  const row = useRef(null);
  useEffect(() => {
    const nav = row.current;
    const active = nav.querySelector('[aria-current]');
    if (!active || nav.scrollWidth <= nav.clientWidth) return;
    nav.scrollLeft += active.getBoundingClientRect().left - nav.getBoundingClientRect().left
      - (nav.clientWidth - active.offsetWidth) / 2;
  }, [location.pathname]);

  return (
    <nav className="mob-nav" aria-label="Mob of the Dead guide navigation">
      <div className="mob-nav__rail" ref={row}>
        {tabs.map(([path, label]) => (
          <NavLink key={label} to={tabLink(base + path)} end aria-current={mobTabCurrent(path, location.pathname)}>{label}</NavLink>
        ))}
      </div>
    </nav>
  );
}
