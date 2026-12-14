import React from 'react';
import '../styles/components/Footer.css';

const Footer: React.FC = () => (
  <footer className="de-footer">
    <div className="de-footer__art" aria-hidden="true" />
    <div className="de-footer__content">
      <strong>Der Eisendrache</strong>
      <span aria-hidden="true">•</span>
      <span>My Brother’s Keeper</span>
      <div className="de-footer__credits"><span>Bow renders and paintings via <a href="https://callofduty.fandom.com/wiki/Wrath_of_the_Ancients" target="_blank" rel="noreferrer">Call of Duty Wiki</a></span> <span>Gameplay via <a href="https://codzombiesguides.com/main-quests/black-ops-3/der-eisendrache" target="_blank" rel="noreferrer">COD Zombies Guides</a></span></div>
    </div>
  </footer>
);

export default Footer;
