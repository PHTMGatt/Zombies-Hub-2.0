import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { GiBattleMech, GiDragonHead, GiTrophyCup, GiValve } from 'react-icons/gi';
import '../styles/Header.css';
import banner from '../assets/GK_Banner.webp';

const BASE = '/maps/gorod-krovi';
const trim = (path) => path.replace(/\/+$/, '') || '/';

/*
 * Four tabs, each wearing the colour the game gives that mechanic: the red dragon (guide), the green-lit valve,
 * the silver trophies, Nikolai's amber weak points. The current tab's icon glows; hovering plays one small move.
 * /step-details (old links) shows the guide, so Guide is the current tab there.
 */
const TABS = [
  { to: BASE, label: 'Guide', Icon: GiDragonHead, tone: 'ember', current: (path) => path === BASE || path === `${BASE}/step-details` },
  { to: `${BASE}/valves`, label: 'Valves', Icon: GiValve, tone: 'valve' },
  { to: `${BASE}/trophies`, label: 'Trophies + Challenges', Icon: GiTrophyCup, tone: 'silver' },
  { to: `${BASE}/boss`, label: 'Boss Fight', Icon: GiBattleMech, tone: 'amber' },
];

export default function Header() {
  const path = trim(useLocation().pathname);
  return (
    <header className="gorod-header" style={{ backgroundImage: `url(${banner})` }}>
      <div className="gorod-header__content">
        <div className="gorod-header__identity">
          <h1 className="gorod-header__title">Gorod Krovi</h1>
          <p className="gorod-header__subtitle">Love and War</p>
        </div>
        <nav className="gorod-header__tabs" aria-label="Gorod Krovi guide navigation">
          {TABS.map(({ to, label, Icon, tone, current }) => {
            const isCurrent = current ? current(path) : path === to;
            return (
              <Link key={to} to={to} className={`gk-tab gk-tab--${tone}`} aria-current={isCurrent ? 'page' : undefined}>
                <Icon className="gk-tab__icon" aria-hidden="true" focusable="false" />
                <span className="gk-tab__label">{label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
