import React from 'react';
import city from '../../../../apps/hub/src/assets/images/Maps/Shadows_Of_Evil.webp';
import '../styles/Shadows.css';

export default function Header() {
  return (
    <header className="soe-header">
      <img className="soe-header__image" src={city} alt="" />
      <div className="soe-header__content">
        <p>Black Ops III <span aria-hidden="true">◆</span> Morg City</p>
        <h1>Shadows <i>of</i> Evil</h1>
        <div className="soe-marquee-rule" aria-hidden="true"><span /></div>
      </div>
    </header>
  );
}
