import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/components/NavBar.css';

const tabs = [
  { label: 'Main Quest', short: 'Quest', path: '' },
  { label: 'Bows', short: 'Bows', path: 'bows' },
  { label: 'Wisps', short: 'Wisps', path: 'wisps' },
  { label: 'Gear', short: 'Gear', path: 'parts' },
  { label: 'Boss', short: 'Boss', path: 'boss' },
];

const BASE = '/maps/der-eisendrache';

export default function NavBar() {
  const { pathname } = useLocation();
  const [section = ''] = pathname.slice(BASE.length + 1).split('/');
  const activeSection = section === 'step-details' ? '' : section;
  return (
    <nav className="de-nav" aria-label="Der Eisendrache guide navigation">
      {tabs.map(({ label, short, path }) => (
        <Link
          key={label}
          to={path ? `${BASE}/${path}` : BASE}
          className={`de-nav__link${activeSection === path ? ' is-active' : ''}`}
          aria-current={activeSection === path ? 'page' : undefined}
        >
          <span className="de-nav__full">{label}</span>
          <span className="de-nav__short">{short}</span>
        </Link>
      ))}
    </nav>
  );
}
