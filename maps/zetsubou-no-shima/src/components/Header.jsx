import React from 'react';
import { useLocation } from 'react-router-dom';
import Nav from './Nav';
import '../styles/Header.css';

export default function Header() {
  const { pathname } = useLocation();
  const overview = pathname.replace(/\/$/, '') === '/maps/zetsubou-no-shima';
  return (
    <>
      <header className={`zets-header ${overview ? 'zets-header--overview' : ''}`}>
        <div className="island-frame zets-header-content">
          <p className="island-label">Black Ops III <span>/</span> Eclipse</p>
          <h1 className="zets-header-title">Zetsubou <span>No Shima</span></h1>
          <p className="zets-header-subtitle">Division 9 research facility</p>
        </div>
      </header>
      <Nav />
    </>
  );
}
