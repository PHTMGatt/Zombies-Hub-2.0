import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { returnToRun } from '../data/speedRun';
import '../styles/Tabs.css';

const BASE = '/maps/shadows-of-evil';

export default function Tabs() {
  const { pathname, search } = useLocation();
  const speedPath = BASE + '/speed-run';
  const speedLink = pathname === speedPath ? { pathname, search } : returnToRun(search)?.to ?? speedPath;
  return (
    <div className="soe-nav-band">
      <nav className="soe-tabs" aria-label="Shadows of Evil guide navigation">
        <NavLink to={BASE} end>Main guide</NavLink>
        <NavLink to={speedLink}>Speed Run</NavLink>
      </nav>
    </div>
  );
}
