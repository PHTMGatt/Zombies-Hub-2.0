import React from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { IoArrowBackOutline, IoFlagOutline, IoFlashOutline, IoOptionsOutline, IoPlay } from 'react-icons/io5';
import originsSpeedRun, { originsSpeedRunVideo } from '../../../../../shared/data/originsSpeedRun';
import { SWITCHES_PATH, useSpeedrunUnlock } from '../../components/speedrunUnlock';
import SpeedRunScene from './SpeedRunScene';
import '../../Styles/PageStyles/SpeedRun.css';

const BASE = '/maps/origins/speed-run';
const sections = [
  { to: BASE, label: 'Route', icon: IoFlagOutline, end: true },
  { to: BASE + '/prep', label: 'Prep & Rules', icon: IoOptionsOutline },
  { to: BASE + '/lightning', label: 'Lightning Switches', shortLabel: 'Lightning', icon: IoFlashOutline },
];

export default function SpeedRunLayout() {
  const { unlocked } = useSpeedrunUnlock();
  return (
    <div className="speedrun-page">
      <header className="speedrun-head">
        <SpeedRunScene />
        <div className="speedrun-head__inner speedrun-shell">
          <Link to="/maps/origins" className="speedrun-back"><IoArrowBackOutline aria-hidden="true" /> Main Guide</Link>
          <div className="speedrun-head__title">
            <p className="speedrun-kicker">Black Ops III <b aria-hidden="true">/</b> Advanced route</p>
            <h1><span>Origins</span> Speed Run</h1>
          </div>
          {unlocked && <a className="speedrun-watch" href={originsSpeedRunVideo.url} target="_blank" rel="noreferrer">
            <IoPlay aria-hidden="true" /> Watch full route
          </a>}
        </div>
      </header>

      {unlocked ? <>
        <nav className="speedrun-tabs" aria-label="Speed run sections">
          <div className="speedrun-shell">
            {sections.map(({ to, label, shortLabel, icon: Icon, end }) => (
              <NavLink key={to} to={to} end={end} aria-label={label} className="speedrun-tab">
                <Icon aria-hidden="true" /><span className={shortLabel ? 'speedrun-tab__wide' : undefined}>{label}</span>
                {shortLabel && <span className="speedrun-tab__short">{shortLabel}</span>}
              </NavLink>
            ))}
          </div>
        </nav>
        <div className="speedrun-shell speedrun-content"><Outlet /></div>
      </> : <section className="speedrun-shell speedrun-content">
        <div className="speedrun-card speedrun-locked">
          <h2>Electrical panel locked</h2>
          <p>Set all seven switches on the Lightning Staff guide to unlock the route.</p>
          <Link className="speedrun-watch" to={SWITCHES_PATH}>Open the switches <span aria-hidden="true">→</span></Link>
        </div>
      </section>}
      <footer className="speedrun-end">
        <div className="speedrun-shell">
          {unlocked && <p>{originsSpeedRun.intro}</p>}
          <div className="speedrun-foot">
            <Link to="/side-easter-eggs">← Side Easter Eggs</Link>
            {unlocked && <a href={originsSpeedRunVideo.url} target="_blank" rel="noreferrer">Freckleston’s full route ↗</a>}
          </div>
        </div>
      </footer>
    </div>
  );
}
