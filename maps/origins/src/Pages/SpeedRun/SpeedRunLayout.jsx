import React from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import originsSpeedRun, { originsSpeedRunVideo } from '../../../../../shared/data/originsSpeedRun';
import '../../Styles/PageStyles/SpeedRun.css';

import { SWITCHES_PATH, useSpeedrunUnlock } from '../../components/speedrunUnlock';

const BASE = '/maps/origins/speed-run';

const SECTIONS = [
  { to: BASE, label: 'Route', detail: '8 checkpoints', end: true },
  { to: `${BASE}/prep`, label: 'Prep & Rules', detail: 'Before you start' },
  { to: `${BASE}/lightning`, label: 'Lightning Switches', detail: 'Dials + skips' },
];

export default function SpeedRunLayout() {
  const { unlocked } = useSpeedrunUnlock();
  if (!unlocked) return (
    <div className="speedrun-page"><section className="speedrun-shell speedrun-card">
      <Link to="/side-easter-eggs" className="speedrun-back">← Side Easter Eggs</Link>
      <h2>Origins Speed Run</h2>
      <p>Set all seven switches on the Lightning Staff guide to unlock the route.</p>
      <Link className="speedrun-watch" to={SWITCHES_PATH}>Open the switches →</Link>
    </section></div>
  );
  return (
    <div className="speedrun-page">
      <div className="speedrun-shell">
        <Link to="/maps/origins" className="speedrun-back">← Back to Main Guide</Link>
        <header className="speedrun-head">
          <div>
            <span className="speedrun-kicker">Black Ops III · Advanced Route</span>
            <h2>Origins Speed Run</h2>
            <p>{originsSpeedRun.intro}</p>
          </div>
          <a className="speedrun-watch" href={originsSpeedRunVideo.url} target="_blank" rel="noreferrer">
            Watch full route <span aria-hidden="true">↗</span>
          </a>
        </header>

        <nav className="speedrun-tabs" aria-label="Speed run sections">
          {SECTIONS.map(({ to, label, detail, end }) => (
            <NavLink key={to} to={to} end={end} className="speedrun-tab">
              <strong>{label}</strong>
              <small>{detail}</small>
            </NavLink>
          ))}
        </nav>

        <Outlet />

        <div className="speedrun-foot">
          <Link to="/maps/origins">← Main Guide</Link>
          <Link to="/side-easter-eggs">← Back to Side Easter Eggs</Link>
          <a href={originsSpeedRunVideo.url} target="_blank" rel="noreferrer">Full speedrun video ↗</a>
        </div>
      </div>
    </div>
  );
}
