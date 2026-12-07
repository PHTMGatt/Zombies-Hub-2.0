import React, { useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import banner from '../assets/GK_Banner.webp';
import '../styles/Header.css';

const BASE = '/maps/gorod-krovi';
const tabs = [
  ['/valves', 'Valve Solver'],
  ['/trophies', 'Trophies'],
  ['/buildables', 'Buildables'],
  ['/boss', 'Boss Fight'],
];

export default function Header() {
  const { pathname } = useLocation();
  const navRef = useRef(null);
  const path = pathname.replace(/\/$/, '');
  const isCover = path === BASE;
  const guideCurrent = isCover ? 'page' : path === BASE + '/step-details' ? 'location' : undefined;

  useEffect(() => {
    const row = navRef.current;
    const active = row?.querySelector('[aria-current]');
    if (!active || row.scrollWidth <= row.clientWidth) return;
    const rowBox = row.getBoundingClientRect();
    const activeBox = active.getBoundingClientRect();
    row.scrollLeft += activeBox.left - rowBox.left - (rowBox.width - activeBox.width) / 2;
  }, [pathname]);

  return (
    <header className={`gorod-header${isCover ? ' is-cover' : ''}`} style={{ backgroundImage: `url(${banner})` }}>
      <div className="gorod-mast">
        <div className="gorod-mast__identity">
          <p className="gorod-mast__stamp">Stalingrad field manual</p>
          <h1>Gorod Krovi</h1>
          <p className="gorod-mast__quest">Love and War</p>
        </div>
      </div>
      <div className="gorod-binding">
        <nav className="gorod-header__nav" ref={navRef} aria-label="Gorod Krovi guide navigation">
          <Link to={BASE} aria-current={guideCurrent} className="gorod-nav-link">Main Guide</Link>
          {tabs.map(([path, label]) => (
            <NavLink key={label} to={BASE + path} className="gorod-nav-link">{label}</NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
