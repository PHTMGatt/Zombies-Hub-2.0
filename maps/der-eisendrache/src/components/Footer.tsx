import React from 'react';
import BowSigil from './BowSigil';
import '../styles/components/Footer.css';

const Footer: React.FC = () => (
  <footer className="de-footer">
    <BowSigil bow="main" className="de-footer__sigil" />
    <strong>Der Eisendrache</strong>
    <span aria-hidden="true">•</span>
    <span>My Brother’s Keeper</span>
  </footer>
);

export default Footer;
