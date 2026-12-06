import React from 'react';
import BowSigil from './BowSigil';
import NavBar from './NavBar';
// The repo's own Griffin Castle key art (round tower, keep with its red banners, searchlights, snowstorm).
// Read-only import from the hub.
import castleArt from '../../../../apps/hub/src/assets/images/Maps/Der_Eisendrache.webp';
import '../styles/components/Header.css';

const Header: React.FC = () => (
  <header className="de-header" style={{ '--de-castle': `url(${castleArt})` } as React.CSSProperties}>
    <div className="de-header__art" aria-hidden="true" />
    <div className="de-header__inner">
      <div className="de-header__title">
        <h1><BowSigil bow="main" className="de-header__sigil" />Der Eisendrache</h1>
        <p>My Brother’s Keeper</p>
      </div>
      <NavBar />
    </div>
  </header>
);

export default Header;
