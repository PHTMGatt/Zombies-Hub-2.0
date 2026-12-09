import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="rev-footer">
      <div className="rev-footer__inner">
        <div className="rev-footer__identity">
          <strong>Revelations Guide</strong>
          <span>Built from the Shadows</span>
        </div>
        <span className="rev-footer__sources">
          <a href="https://www.codzombiesguides.com/main-quests/black-ops-3/revelations" target="_blank" rel="noreferrer">Location photos</a>
          <a href="https://www.youtube.com/watch?v=tt3mpH7Rrfo" target="_blank" rel="noreferrer">Film by CodeNamePizza</a>
        </span>
      </div>
    </footer>
  );
}

export default Footer;
