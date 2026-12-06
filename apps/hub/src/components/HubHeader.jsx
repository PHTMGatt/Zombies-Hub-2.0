import React, { useEffect, useId, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import '@fontsource/rajdhani/latin-600.css';
import '@fontsource/rajdhani/latin-700.css';
import { guideMenu, guideMenuExtras } from '../data/guideMenu';
import { isDedicatedMapPath } from '../data/dedicatedGuides';
import '../styles/hub-header.css';

const navClass = ({ isActive }) => (isActive ? 'active' : undefined);
const onGuide = (pathname, to) => pathname === to || pathname.startsWith(`${to}/`);

function GuideRow({ guide, pathname, onPick }) {
  // The Speed Run lives under /maps/origins, so Origins only counts as current outside it.
  const current = guide.to === '/maps/origins'
    ? onGuide(pathname, guide.to) && !onGuide(pathname, '/maps/origins/speed-run')
    : onGuide(pathname, guide.to);
  return (
    <li>
      <NavLink
        to={guide.to}
        end
        className={`hub-guides__item${current ? ' is-current' : ''}`}
        aria-current={current ? 'page' : undefined}
        style={{ '--guide-tone': guide.tone }}
        onClick={onPick}
      >
        <span className="hub-guides__name">{guide.name}</span>
        <span className="hub-guides__ee">{guide.ee}</span>
        <span className="hub-guides__game">{guide.game}</span>
      </NavLink>
    </li>
  );
}

function GuidesMenu() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const buttonRef = useRef(null);
  const panelId = useId();
  const active = isDedicatedMapPath(pathname);

  // Close on navigation (a pick, Back, or any link elsewhere).
  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (event) => {
      if (!wrapRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="hub-guides" ref={wrapRef}>
      <button
        ref={buttonRef}
        type="button"
        className={`hub-guides__toggle${active ? ' active' : ''}${open ? ' is-open' : ''}`}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        Guides
        <svg className="hub-guides__caret" viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
          <path d="M2 4.25 6 8l4-3.75" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && <div className="hub-guides__scrim" aria-hidden="true" onPointerDown={close} />}
      <div id={panelId} className="hub-guides__panel" hidden={!open}>
        <p className="hub-guides__heading">Easter egg guides</p>
        <ul className="hub-guides__list" aria-label="Easter egg guides">
          {guideMenu.map((guide) => <GuideRow key={guide.to} guide={guide} pathname={pathname} onPick={close} />)}
        </ul>
        <ul className="hub-guides__list hub-guides__list--extra" aria-label="Companion tools">
          {guideMenuExtras.map((guide) => <GuideRow key={guide.to} guide={guide} pathname={pathname} onPick={close} />)}
        </ul>
      </div>
    </div>
  );
}

export default function HubHeader() {
  return (
    <header className="hub-header">
      <NavLink to="/" className="hub-header__brand" aria-label="Zombies Hub 2.0 home">
        <span className="hub-header__mark" aria-hidden="true">ZH</span>
        <span className="hub-header__brand-copy">
          <strong>Zombies Hub</strong>
          <small>2.0</small>
        </span>
      </NavLink>

      <nav className="hub-header__nav" aria-label="Zombies Hub navigation">
        <NavLink to="/" end className={navClass}>Home</NavLink>
        <GuidesMenu />
        <NavLink to="/allmaps" className={navClass}>Maps</NavLink>
        <NavLink to="/easter-eggs" className={navClass}>Main EEs</NavLink>
        <NavLink to="/side-easter-eggs" className={navClass}>Side EEs</NavLink>
      </nav>

      <div className="hub-header__tools">
        <NavLink to="/search" className={({ isActive }) => `hub-header__search${isActive ? ' active' : ''}`} aria-label="Search" title="Search">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="M15.5 15.5 21 21" />
          </svg>
          <span className="hub-header__search-label">Search</span>
        </NavLink>
        <NavLink to="/achievements" className={({ isActive }) => `hub-header__ach${isActive ? ' active' : ''}`} aria-label="Achievements" title="Achievements">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M7 2h10l-2 6.5H9z" fill="currentColor" opacity="0.55" />
            <circle cx="12" cy="15" r="7" fill="currentColor" />
            <path d="M12 11.2l1.1 2.3 2.5.4-1.8 1.8.4 2.5-2.2-1.2-2.2 1.2.4-2.5-1.8-1.8 2.5-.4z" fill="#071019" />
          </svg>
        </NavLink>
      </div>
    </header>
  );
}
