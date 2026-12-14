import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { armory, upgrades } from '../data/armory';
import { bowLobbyRule } from '../data/bowReferences';
import BowEntry from './BowEntry';
import useBowNote, { useBowStage } from '../data/useBowNote';
import { bowLandmarks } from '../data/bowLandmarks';
import '../styles/pages/BowWorkshop.css';

export default function BowNav() {
  const { search } = useLocation();
  const [baseClaimed] = useBowNote('zh-de-bow-claimed-base');
  const baseStage = useBowStage('base', 'base');
  const bowRoot = '/maps/der-eisendrache/bows/';
  return <section className="castle-armory armory-head" aria-labelledby="armory-heading">
    <header className="castle-armory__intro">
      <h2 id="armory-heading">Bow upgrades</h2>
      <p><strong>Quest rule:</strong> {bowLobbyRule}</p>
    </header>
    <nav aria-label="Bow selection" className="castle-armory__stock">
      {upgrades.map(item => <BowEntry key={item.path} item={item} to={bowRoot + item.path + search} />)}
      <Link className="castle-armory__base" to={{ pathname: bowRoot + 'base', search, hash: baseStage ? '#bow-' + baseStage : '' }} aria-label={armory.base.guide.shortName}>
        <span>{baseClaimed === true ? 'Base bow collected' : 'Need the base bow?'}</span>
        <span>{baseStage ? 'Resume · ' + bowLandmarks[baseStage] : 'Three dragon locations'}&nbsp;→</span>
      </Link>
    </nav>
  </section>;
}
