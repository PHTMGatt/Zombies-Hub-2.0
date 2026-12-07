import React from 'react';
import { NavLink } from 'react-router-dom';
import '../styles/Tabs.css';

const BASE = '/maps/shadows-of-evil';

export default function Tabs() {
  return (
    <div className="soe-nav-band">
      <nav className="soe-tabs" aria-label="Shadows of Evil guide navigation">
        <NavLink to={BASE} end>Main guide</NavLink>
        <NavLink to={BASE + '/speed-run'}>Speed Run</NavLink>
      </nav>
    </div>
  );
}
