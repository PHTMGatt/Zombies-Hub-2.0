import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { armory, upgrades } from '../data/armory';
import { bowLobbyRule } from '../data/bowReferences';
import { bowLandmarks, bowSignatures } from '../data/bowLandmarks';
import { bowRoutes } from '../data/bowRoutes';
import { read } from '../../../../shared/storage';
import '../styles/pages/BowWorkshop.css';

export default function BowNav() {
  const { search } = useLocation();
  const lastBow = read('zh-de-last-bow', '');
  const bowRoot = '/maps/der-eisendrache/bows/';
  return <section className="castle-armory armory-head" aria-labelledby="armory-heading">
    <header className="castle-armory__intro">
      <h2 id="armory-heading">Bow upgrades</h2>
      <p><strong>Quest rule:</strong> {bowLobbyRule}</p>
    </header>
    <nav aria-label="Bow selection" className="castle-armory__stock">
      {upgrades.map(({ path, guide, art }) => {
        const seen = read('zh-de-bow-place-' + guide.id, '');
        const stage = bowRoutes[path as keyof typeof bowRoutes].stages.find(s => s.id === seen);
        return <Link key={path} data-element={guide.id} className="castle-armory__item"
          aria-label={guide.shortName} to={{ pathname: bowRoot + path, search, hash: stage ? '#bow-' + stage.id : '' }}>
          <img src={art} alt="" width="145" height="76" />
          <span><strong>{guide.shortName}</strong><small>{stage && lastBow === guide.id ? 'Resume · ' + bowLandmarks[stage.id] : bowSignatures[guide.id as keyof typeof bowSignatures]}</small></span>
          <span className="castle-arrow" aria-hidden="true">→</span>
        </Link>;
      })}
      <Link className="castle-armory__base" to={{ pathname: bowRoot + 'base', search }} aria-label={armory.base.guide.shortName}>
        <span>Need the base bow?</span> <span>Three dragon locations&nbsp;→</span>
      </Link>
    </nav>
  </section>;
}
