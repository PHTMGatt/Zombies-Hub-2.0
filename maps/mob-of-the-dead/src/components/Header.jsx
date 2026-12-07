import React from 'react';
import Nav from './Nav';
import '../styles/Header.css';

export default function Header() {
  return (
    <header className="mob-header">
      <div className="mob-mast">
        <div className="mob-mast__inner">
          <p className="mob-mast__location">Black Ops 2 <span aria-hidden="true">/</span> Alcatraz Island</p>
          <h1>Mob <em>of the</em> Dead</h1>
          <p className="mob-mast__quest">Pop Goes the Weasel</p>
        </div>
      </div>
      <Nav />
    </header>
  );
}
