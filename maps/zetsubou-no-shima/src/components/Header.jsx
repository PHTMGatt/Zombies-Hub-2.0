import React from 'react';
import Nav from './Nav';
import '../styles/Header.css';

// The map's name over its own storm (the concept art's lightning sky), the Easter Egg's name in Division 9 stencil
// khaki, and the five tabs. Never pinned: on phones only the hub bar stays on screen.
const Header = () => (
  <header className="zets-header">
    <div className="zns-header__inner">
      <div className="zns-header__id">
        <h1 className="zns-header__title">Zetsubou No Shima</h1>
        <p className="zns-header__egg">Seeds of Doubt</p>
      </div>
      <Nav />
    </div>
  </header>
);

export default Header;
