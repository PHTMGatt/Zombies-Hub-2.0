import React from 'react';
import Nav from './Nav';
import bannerSrc from '../assets/images/mob-banner.webp';
import '../styles/Header.css';

// Bryen's 1.0 Mob header: the fire-sky painting, a gold title over it, the tabs on a dark rail below.
const Header = () => (
  <header className="mob-header">
    <img src={bannerSrc} alt="" aria-hidden="true" className="mob-header__art" />
    <div className="mob-header__inner">
      <div className="mob-header__id">
        <h1 className="mob-header__title">Mob of the Dead</h1>
        <p className="mob-header__ee">Pop Goes the Weasel</p>
      </div>
      <Nav />
    </div>
  </header>
);

export default Header;
