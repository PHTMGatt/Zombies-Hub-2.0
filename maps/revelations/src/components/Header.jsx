import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { guideTabLinks } from '../../../../shared/guide/stepLinks';
import steps from '../data/revGuideSteps';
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
  const location = useLocation();
  const tabLink = guideTabLinks(BASE, location, steps, { currentStep: location.state?.revQuestStep });
  return (
    <header className="rev-header">
      <div className="rev-header__left">
        <h1 className="rev-header__title">Revelations Easter Egg Guide</h1>
        <p className="rev-header__subtitle">For The Good Of All — and A Better Tomorrow</p>
      </div>
      <nav className="rev-header__nav" aria-label="Revelations guide navigation">
        {sections.map(([path, label]) => (
          <NavLink key={label} to={tabLink(BASE + path)} end={!path} className="rev-nav-link">{label}</NavLink>
        ))}
      </nav>
    </header>
  );
}
