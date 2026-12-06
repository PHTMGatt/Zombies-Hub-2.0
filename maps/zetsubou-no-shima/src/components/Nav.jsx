import React from 'react';
import { NavLink } from 'react-router-dom';
import { GiCarnivorousPlant, GiCog, GiGasMask, GiPlantSeed, GiSkullCrack } from 'react-icons/gi';
import '../styles/Nav.css';

const BASE = '/maps/zetsubou-no-shima';

// Five tabs, the egg's own: each icon in its colour from the island (seed khaki, skull bone, KT-4 venom, cog steel,
// spore orange). One scrolling row on phones; the current tab carries aria-current="page" (NavLink).
const TABS = [
  { to: BASE, end: true, label: 'Main Guide', Icon: GiPlantSeed, tone: 'seed' },
  { to: `${BASE}/skull`, label: 'Skull', Icon: GiSkullCrack, tone: 'bone' },
  { to: `${BASE}/buildables`, label: 'Buildables', Icon: GiGasMask, tone: 'venom' },
  { to: `${BASE}/cogs`, label: 'Cogs', Icon: GiCog, tone: 'steel' },
  { to: `${BASE}/elevator-battle`, label: 'Boss Fight', Icon: GiCarnivorousPlant, tone: 'spore' },
];

const Nav = () => (
  <nav className="zns-tabs" aria-label="Zetsubou No Shima guide navigation">
    {TABS.map(({ to, end, label, Icon, tone }) => (
      <NavLink key={to} to={to} end={end} className={`zns-tab zns-tab--${tone}`}>
        <Icon aria-hidden="true" focusable="false" />
        <span>{label}</span>
      </NavLink>
    ))}
  </nav>
);

export default Nav;
