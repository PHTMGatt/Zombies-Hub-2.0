import React from 'react';
import { NavLink } from 'react-router-dom';
import '../styles/Nav.css';

const base = '/maps/zetsubou-no-shima';
const tabs = [['', 'Overview'], ['prerequisites', 'Prerequisites'], ['skull', 'Skull of Nan Sapwe'], ['reveal-blueprint', 'Reveal Blueprint'], ['cogs', 'Cogs'], ['buildables', 'Buildables'], ['elevator-battle', 'Boss Fight']];

export default function Nav() {
  return (
    <div className="zets-nav-wrap">
      <nav className="zets-nav" aria-label="Zetsubou No Shima guide navigation">
        {tabs.map(([path, name]) => <NavLink key={name} to={path ? `${base}/${path}` : base} end={!path}>{name}</NavLink>)}
      </nav>
    </div>
  );
}
