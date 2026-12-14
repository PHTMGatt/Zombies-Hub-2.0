import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { returnToRun, soeTabCurrent } from '../data/speedRun';
import { guideTabLinks } from '../../../../shared/guide/stepLinks';
import steps from '../data/soeGuideSteps';
import '../styles/Tabs.css';

const BASE = '/maps/shadows-of-evil';

export default function Tabs() {
  const location = useLocation();
  const { pathname, search } = location;
  const tabLink = guideTabLinks(BASE, location, steps);
  const speedPath = BASE + '/speed-run';
  const speedLink = pathname === speedPath ? { pathname, search } : returnToRun(search)?.to ?? tabLink(speedPath);
  return (
    <div className="soe-nav-band">
      <nav className="soe-tabs" aria-label="Shadows of Evil guide navigation">
        <NavLink to={tabLink(BASE)} end aria-current={soeTabCurrent('main', pathname, search)}>Main guide</NavLink>
        <NavLink to={speedLink} aria-current={soeTabCurrent('speed', pathname, search)}>Speed Run</NavLink>
      </nav>
    </div>
  );
}
