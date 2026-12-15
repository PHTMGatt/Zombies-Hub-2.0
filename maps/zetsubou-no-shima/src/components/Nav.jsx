import React, { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { guideTabLinks } from '../../../../shared/guide/stepLinks';
import { BASE as base, fieldTools } from './IslandField';
import steps from '../data/zetsGuideSteps';
import '../styles/Nav.css';

// Main guide plus a few tabs for the big things (Bryen 2026-12-14). Prerequisites, Reveal Blueprint and Cogs are steps of the
// main guide: their pages still open from old links and light Main guide.
const tabs = [['', 'Main guide'], ['skull', 'Skull of Nan Sapwe'], ['buildables', 'Buildables'], ['elevator-battle', 'Boss Fight']];

// 'page' on the tab's own address; 'true' when the open page belongs to the tab. The three cog pages belong to Cogs.
// Extras and Step details have no tab: they are pages of the overview, so Overview stays lit and no page lacks one.
function current(tab, pathname) {
  const page = pathname.toLowerCase().replace(/\/+$/, '').slice(base.length + 1); // the pages load in any letter case
  if (page === tab) return 'page';
  const owner = /^cogs(\/[123])?$/.test(page) || ['extras', 'step-details', 'prerequisites', 'reveal-blueprint'].includes(page) ? '' : null;
  return owner === tab ? 'true' : undefined;
}

export default function Nav() {
  const location = useLocation();
  const tabLink = guideTabLinks(base, location, steps, { tools: fieldTools });
  const row = useRef(null);
  // On a phone the row is wider than the screen: bring the lit tab into view, as the other guides do.
  useEffect(() => {
    const nav = row.current, active = nav.querySelector('[aria-current]');
    if (!active || nav.scrollWidth <= nav.clientWidth) return;
    nav.scrollLeft += active.getBoundingClientRect().left - nav.getBoundingClientRect().left - (nav.clientWidth - active.offsetWidth) / 2;
  }, [location.pathname]);
  return (
    <div className="zets-nav-wrap">
      <nav className="zets-nav" ref={row} aria-label="Zetsubou No Shima guide navigation">
        {tabs.map(([path, name]) => <Link key={name} to={tabLink(path ? `${base}/${path}` : base)} aria-current={current(path, location.pathname)}>{name}</Link>)}
      </nav>
    </div>
  );
}
