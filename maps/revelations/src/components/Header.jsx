import React from 'react';
import { NavLink } from 'react-router-dom';
import './Header.css';

const BASE = '/maps/revelations';
const sections = [
  ['', 'Main Guide'],
  ['/apothicon-upgrade', 'Apothicon Upgrade'],
  ['/egg-locations', 'Egg Locations'],
  ['/summoning-key', 'Summoning Key'],
  ['/sound-step', 'Sound Step'],
];

export default function Header() {
  return (
    <header className="rev-header">
      <div className="rev-header__left">
        <h1 className="rev-header__title">Revelations Easter Egg Guide</h1>
        <p className="rev-header__subtitle">For The Good Of All — and A Better Tomorrow</p>
      </div>
      <nav className="rev-header__nav" aria-label="Revelations guide navigation">
        {sections.map(([path, label]) => (
          <NavLink key={label} to={BASE + path} end={!path} className="rev-nav-link">{label}</NavLink>
        ))}
      </nav>
    </header>
  );
}
