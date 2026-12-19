import React from 'react';
import { Link } from 'react-router-dom';
import soeCover from '../../../../apps/hub/src/assets/images/Featured/Ruby-Rabbit.webp';
import '../styles/Shadows.css';

export default function Footer() {
  return (
    <footer className="soe-footer">
      <img className="soe-footer__image" src={soeCover} alt="" aria-hidden="true" />
      <div className="soe-footer__overlay" />
      <div className="soe-footer__content">
        <strong>Shadows of Evil</strong>
        <span aria-hidden="true">•</span>
        <Link to="/maps/shadows-of-evil/step-details">All written notes</Link>
      </div>
    </footer>
  );
}
