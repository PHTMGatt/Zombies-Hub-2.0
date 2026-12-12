import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { guideTabLinks } from '../../../../shared/guide/stepLinks';
import { BASE as base, fieldTools } from './IslandField';
import steps from '../data/zetsGuideSteps';
import '../styles/Nav.css';

const tabs = [['', 'Overview'], ['prerequisites', 'Prerequisites'], ['skull', 'Skull of Nan Sapwe'], ['reveal-blueprint', 'Reveal Blueprint'], ['cogs', 'Cogs'], ['buildables', 'Buildables'], ['elevator-battle', 'Boss Fight']];

export default function Nav() {
  const tabLink = guideTabLinks(base, useLocation(), steps, { tools: fieldTools });
  return (
    <div className="zets-nav-wrap">
      <nav className="zets-nav" aria-label="Zetsubou No Shima guide navigation">
        {tabs.map(([path, name]) => <NavLink key={name} to={tabLink(path ? `${base}/${path}` : base)} end={!path}>{name}</NavLink>)}
      </nav>
    </div>
  );
}
