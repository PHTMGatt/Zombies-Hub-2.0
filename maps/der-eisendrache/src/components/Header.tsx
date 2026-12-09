import React from 'react';
import '../styles/components/Header.css';

const Header: React.FC = () => (
  <header className="de-header">
    <div className="de-header__art" aria-hidden="true" />
    <div className="de-header__veil" aria-hidden="true" />
    <div className="de-header__content">
      <div className="de-header__identity">
        <div className="de-header__title-row">
          <h1>Der Eisendrache</h1>
          <span>My Brother’s Keeper</span>
        </div>
      </div>
    </div>
  </header>
);

export default Header;
