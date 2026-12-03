import React, { Suspense } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import originsSpeedRun, { originsSpeedRunVideo } from '../../../../../shared/data/originsSpeedRun';
import { SWITCHES_PATH, useSpeedrunUnlock } from '../../components/speedrunUnlock';
import footprint from '../../assets/images/speedrun_footprint.webp';
import { LOOKS, LookSwitch } from './looks/LookSwitch';
import SpeedRunScene from './SpeedRunScene';
import '../../Styles/PageStyles/SpeedRun.css';

const BASE = '/maps/origins/speed-run';

const SECTIONS = [
  { to: BASE, label: 'Route', detail: '8 checkpoints', end: true },
  { to: `${BASE}/prep`, label: 'Prep & Rules', detail: 'Before you start' },
  { to: `${BASE}/lightning`, label: 'Lightning Switches', detail: 'Dials + skips' },
];

export default function SpeedRunLayout() {
  // Every Speed Run page renders inside this layout, so this one check covers direct links, search and the old address.
  const { unlocked } = useSpeedrunUnlock();

  // Development only: ?look= draws the Route page another way (looks/LookSwitch.jsx). Prep, Lightning and the
  // locked page always use the Cinematic look, and so does a real build, where LOOKS is empty.
  const { pathname, search } = useLocation();
  const onRoute = unlocked && pathname.replace(/\/+$/, '').toLowerCase() === BASE;
  const asked = new URLSearchParams(search).get('look');
  const look = onRoute && Object.hasOwn(LOOKS, asked) ? asked : null;
  const LookPage = look && LOOKS[look].Page;

  return (
    <div className={`speedrun-page${look ? ` speedrun-page--look speedrun-page--${look}` : ''}`}>
      {!look && <SpeedRunScene />}
      <header className="speedrun-head">
        <div className="speedrun-head__inner">
          <Link to="/side-easter-eggs" className="speedrun-back">← Side Easter Eggs</Link>
          <div className="speedrun-title">
            <h1>Origins Speed Run</h1>
            <span className="speedrun-kicker">Black Ops III · Advanced Route</span>
          </div>
          {unlocked && (
            <>
              <a className="speedrun-watch" href={originsSpeedRunVideo.url} target="_blank" rel="noreferrer">
                Watch full route <span aria-hidden="true">↗</span>
              </a>
              <nav className="speedrun-tabs" aria-label="Speed run sections">
                {SECTIONS.map(({ to, label, detail, end }) => (
                  <NavLink key={to} to={import.meta.env.DEV ? { pathname: to, search } : to} end={end} className="speedrun-tab">
                    <strong>{label}</strong>
                    <small>{detail}</small>
                  </NavLink>
                ))}
              </nav>
            </>
          )}
        </div>
      </header>

      <div className="speedrun-shell">
        {unlocked ? (
          <>
            {LookPage ? <Suspense fallback={null}><LookPage /></Suspense> : <Outlet />}
            <div className="speedrun-end">
              <p className="speedrun-about">{originsSpeedRun.intro}</p>
              {/* The robot's own footprint, drawn from its sole (looks/mudPrint.js). Route page only (SpeedRun.css). */}
              <img className="speedrun-print" src={footprint} alt="" width="1120" height="520" loading="lazy" decoding="async" />
            </div>
          </>
        ) : (
          <section className="speedrun-card speedrun-locked">
            <h2><span aria-hidden="true">🔒 </span>Locked</h2>
            <p>Set all 7 Lightning switches to unlock it.</p>
            <Link to={SWITCHES_PATH} className="speedrun-locked__go">Go to the switches →</Link>
          </section>
        )}
      </div>

      <footer className="speedrun-footer">
        <div className="speedrun-foot">
          <Link to="/side-easter-eggs">← Back to Side Easter Eggs</Link>
          <Link to="/maps/origins">Origins Main Guide</Link>
          {unlocked && <a href={originsSpeedRunVideo.url} target="_blank" rel="noreferrer">Full speedrun video ↗</a>}
        </div>
      </footer>
      {import.meta.env.DEV && onRoute && <LookSwitch look={look} />}
    </div>
  );
}
