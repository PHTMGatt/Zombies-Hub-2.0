import React from 'react';
import Nav from './Nav';
import '../styles/Header.css';

export default function Header() {
  return (
    <header className="mob-header">
      <div className="mob-mast">
        <div className="mob-mast__name">
          <span aria-hidden="true" className="mob-tally"><i /><i /><i /><i /></span>
          <h1>Mob of the Dead</h1>
        </div>
        <p>Black Ops 2 <span aria-hidden="true">/</span> Alcatraz Island</p>
      </div>
      <Nav />
    </header>
  );
}
