import React from 'react';
import { Link, NavLink, useMatch } from 'react-router-dom';
import { dedicatedGuideSet } from '../data/dedicatedGuides';
import summoningKey from '../assets/images/summoning-key.webp';
import summoningKeyStill from '../assets/images/summoning-key-still.png';
import '../styles/hub-header.css';

const navClass = ({ isActive }) => (isActive ? 'active' : undefined);

function SectionLink({ to, related, children }) {
  if (related) return <Link to={to} className="active" aria-current="location">{children}</Link>;
  return <NavLink to={to} className={navClass}>{children}</NavLink>;
}

export default function HubHeader() {
  const map = useMatch('/maps/:slug/*');
  const info = useMatch('/info/:slug');
  const slug = map?.params.slug.toLowerCase();
  const dedicated = dedicatedGuideSet.has(slug);
  const sideRun = (slug === 'origins' || slug === 'shadows-of-evil')
    && map.params['*'].split('/')[0].toLowerCase() === 'speed-run';
  return (
    <header className="hub-header">
      <NavLink to="/" className="hub-header__brand" aria-label="Zombies Hub 2.0 home">
        <picture className="hub-header__mark" aria-hidden="true">
          <source media="(prefers-reduced-motion: no-preference)" type="image/webp" srcSet={summoningKey} />
          <img src={summoningKeyStill} width="38" height="38" alt="" />
        </picture>
        <span className="hub-header__brand-copy">
          <strong>Zombies Hub</strong>
          <small>2.0</small>
        </span>
      </NavLink>

      <nav className="hub-header__nav" aria-label="Zombies Hub navigation">
        <NavLink to="/" end className={navClass}>Home</NavLink>
        <SectionLink to="/allmaps" related={info || (map && !dedicated)}>Maps</SectionLink>
        <SectionLink to="/easter-eggs" related={dedicated && !sideRun}>Main EEs</SectionLink>
        <SectionLink to="/side-easter-eggs" related={sideRun}>Side EEs</SectionLink>
        <NavLink to="/search" className={({ isActive }) => `hub-header__icon${isActive ? ' active' : ''}`} aria-label="Search" title="Search">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="M15.5 15.5 21 21" />
          </svg>
        </NavLink>
        <NavLink to="/achievements" className={({ isActive }) => `hub-header__ach${isActive ? ' active' : ''}`} aria-label="Achievements" title="Achievements">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M7 2h10l-2 6.5H9z" fill="currentColor" opacity="0.55" />
            <circle cx="12" cy="15" r="7" fill="currentColor" />
            <path d="M12 11.2l1.1 2.3 2.5.4-1.8 1.8.4 2.5-2.2-1.2-2.2 1.2.4-2.5-1.8-1.8 2.5-.4z" fill="#071019" />
          </svg>
        </NavLink>
      </nav>
    </header>
  );
}
