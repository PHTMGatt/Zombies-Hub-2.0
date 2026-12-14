import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="zets-footer">
      <div className="island-frame">
        <Link to="/maps/zetsubou-no-shima">Zetsubou No Shima <span> / </span> Seeds of Doubt</Link>
        <a href="https://www.codzombiesguides.com/main-quests/black-ops-3/zetsubou-no-shima/" target="_blank" rel="noreferrer">Gameplay captures · COD Zombies Guides →</a>
      </div>
    </footer>
  );
}
