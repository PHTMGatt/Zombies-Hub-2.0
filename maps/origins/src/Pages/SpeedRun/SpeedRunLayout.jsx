import React from 'react';
import { Link, NavLink, Outlet, useSearchParams } from 'react-router-dom';
import { IoFlagOutline, IoFlashOutline, IoOptionsOutline, IoPlay } from 'react-icons/io5';
import originsSpeedRun, { originsSpeedRunVideo } from '../../../../../shared/data/originsSpeedRun';
import { SWITCHES_PATH, useSpeedrunUnlock } from '../../components/speedrunUnlock';
import SpeedRunScene from './SpeedRunScene';
import '../../Styles/PageStyles/SpeedRun.css';

const BASE = '/maps/origins/speed-run';
const sections = [
  { to: BASE, label: 'Route', detail: `${originsSpeedRun.route.length} checkpoints`, icon: IoFlagOutline, end: true },
  { to: BASE + '/prep', label: 'Prep & Rules', detail: 'Before you start', icon: IoOptionsOutline },
  { to: BASE + '/lightning', label: 'Lightning Switches', shortLabel: 'Lightning', detail: 'Dials + skips', icon: IoFlashOutline },
];

export default function SpeedRunLayout() {
  const { unlocked } = useSpeedrunUnlock();
  const [params, setParams] = useSearchParams();
  const checkpoint = Math.max(0, originsSpeedRun.route.findIndex(phase => phase.id === params.get('checkpoint')));
  const checkpointSearch = checkpoint ? '?checkpoint=' + originsSpeedRun.route[checkpoint].id : '';

  function setCheckpoint(index) {
    const next = new URLSearchParams(params);
    if (index) next.set('checkpoint', originsSpeedRun.route[index].id);
    else next.delete('checkpoint');
    setParams(next, { replace: true, preventScrollReset: true });
  }
  return (
    <div className="speedrun-page">
      <header className="speedrun-head">
        <SpeedRunScene />
        <div className="speedrun-head__inner speedrun-shell">
          <div className="speedrun-head__title">
            <p className="speedrun-kicker">Black Ops III <b aria-hidden="true">/</b> Advanced route</p>
            <h1><span>Origins</span> Speed Run</h1>
          </div>
          {unlocked && <a className="speedrun-watch" href={originsSpeedRunVideo.url} target="_blank" rel="noreferrer">
            <IoPlay aria-hidden="true" /> Freckleston’s full route
          </a>}
        </div>
      </header>

      {unlocked ? <>
        <nav className="speedrun-tabs" aria-label="Speed run sections">
          <div className="speedrun-shell">
            {sections.map(({ to, label, shortLabel, detail, icon: Icon, end }, index) => (
              <NavLink key={to} to={{ pathname: to, search: checkpointSearch }} end={end} aria-label={label}
                aria-describedby={`speedrun-tab-detail-${index}`} className="speedrun-tab">
                <Icon aria-hidden="true" />
                <span className="speedrun-tab__copy">
                  <span className={shortLabel ? 'speedrun-tab__wide' : undefined}>{label}</span>
                  {shortLabel && <span className="speedrun-tab__short">{shortLabel}</span>}
                  <small id={`speedrun-tab-detail-${index}`} className="speedrun-tab__detail">{detail}</small>
                </span>
              </NavLink>
            ))}
          </div>
        </nav>
        <div className="speedrun-shell speedrun-content"><Outlet context={{ checkpoint, setCheckpoint, checkpointSearch }} /></div>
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
            <Link to="/maps/origins">Origins Main Guide →</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
