import React from 'react';
import Nav from './Nav';
import '../styles/Header.css';
import '../styles/HeaderSlim.css';

// One slim bar: map name and tabs together. The picture lives in the main guide's quest hero (Bryen 2026-12-14, option 4).
export default function Header() {
  return (
    <header className="zets-bar">
      <div className="zets-bar-inner">
        <h1 className="zets-bar-title">Zetsubou <span>No Shima</span></h1>
        <Nav />
      </div>
    </header>
  );
}
