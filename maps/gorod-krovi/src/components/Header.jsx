import React, { useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { guideTabLinks } from '../../../../shared/guide/stepLinks';
import steps from '../data/gorodGuideSteps';
import { FiBookOpen, FiCompass, FiTool, FiAward, FiCrosshair } from 'react-icons/fi';
import '../styles/Header.css';

const base = '/maps/gorod-krovi';
const tabs = [
  ['/valves', 'Valve Solver', FiCompass],
  ['/trophies', 'Trophies', FiAward],
  ['/buildables', 'Buildables', FiTool],
  ['/boss', 'Boss Fight', FiCrosshair],
];

export default function Header() {
  const location = useLocation();
  const { pathname } = location;
  const tabLink = guideTabLinks(base, location, steps);
  const navRef = useRef(null);
  const path = pathname.replace(/\/$/, '');
  const cover = path === base;
  const guideCurrent = cover ? 'page' : path === base + '/step-details' ? 'location' : undefined;

  useEffect(() => {
    const nav = navRef.current;
    const active = nav.querySelector('[aria-current]');
    if (active && nav.scrollWidth > nav.clientWidth) {
      const left = active.getBoundingClientRect().left - nav.getBoundingClientRect().left;
      nav.scrollLeft += left - (nav.clientWidth - active.offsetWidth) / 2;
    }
  }, [pathname]);

  return (
    <header className={`gorod-header ${cover ? 'is-cover' : 'is-interior'}`}>
      <div className="gorod-mast">
        <div className="gorod-mast__identity">
          <p className="gorod-mast__stamp"><span aria-hidden="true">★</span> Black Ops III <i>/</i> Stalingrad</p>
          <h1>Gorod <span>Krovi</span></h1>
          <p className="gorod-mast__quest">Love and War</p>
          {cover && <p className="gorod-mast__meta">Main Easter Egg <i /> 11 steps <i /> Solo or co-op</p>}
        </div>
      </div>
      <div className="gorod-binding">
        <nav className="gorod-header__nav" ref={navRef} aria-label="Gorod Krovi guide navigation">
          <Link to={tabLink(base)} aria-current={guideCurrent} className="gorod-nav-link"><FiBookOpen aria-hidden="true" />Main Guide</Link>
          {tabs.map(([path, label, Icon]) => <NavLink key={path} to={tabLink(base + path)} className="gorod-nav-link"><Icon aria-hidden="true" />{label}</NavLink>)}
        </nav>
      </div>
    </header>
  );
}
