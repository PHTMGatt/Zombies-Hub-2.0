import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Footer.css';

const Footer = () => (
  <footer className="mob-footer">
    <div className="mob-footer__content">
      <strong>Mob of the Dead</strong>
      <span aria-hidden="true">•</span>
      <span>Pop Goes the Weasel</span>
      <Link to="/maps/mob-of-the-dead/step-details">Quest reference</Link>
      <a href="https://www.codzombiesguides.com/main-quests/black-ops-2/mob-of-the-dead/" target="_blank" rel="noreferrer">Gameplay captures · COD Zombies Guides</a>
    </div>
  </footer>
);

export default Footer;
