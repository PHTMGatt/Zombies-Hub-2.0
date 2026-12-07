import React from 'react';
import { useMatch } from 'react-router-dom';
import tram from '../../../../apps/hub/src/assets/images/Maps/Shadows_Of_Evil.webp';
import city from '../../../../apps/hub/src/assets/images/Featured/Ruby-Rabbit.webp';
import '../styles/Shadows.css';

export default function Header() {
  const speedRun = useMatch('/maps/shadows-of-evil/speed-run');
  return (
    <header className={speedRun ? 'soe-header soe-header--speed' : 'soe-header'}>
      <img className="soe-header__image" src={speedRun ? tram : city} alt="" fetchPriority="high" />
      <div className="soe-header__content">
        <div className="soe-title-sign">
          <p>Black Ops III <span aria-hidden="true">◆</span> Morg City</p>
          <h1>Shadows <i>of</i> Evil</h1>
          <div className="soe-marquee-rule" aria-hidden="true"><span /></div>
        </div>
      </div>
    </header>
  );
}
