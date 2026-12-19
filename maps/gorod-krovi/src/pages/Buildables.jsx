import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import useRunList from '../components/useRunList';
import buildables from '../data/buildables';
import '../styles/Buildables.css';
import shieldArt from '../assets/gk-item-shield-parts.webp';
import controllerArt from '../assets/gk-item-dragon-network-controller.webp';
import gauntletArt from '../assets/gk-item-gauntlet.webp';

// One item picture per card (the item itself, not a spawn spot). Art is pending: see the item-art brief.
const itemArt = { 'shield-parts': shieldArt, 'dragon-controller': controllerArt, gauntlet: gauntletArt };
// Shield and Gauntlet art was drawn from invented descriptions (Bryen: the shield is wrong). It stays, clearly marked,
// until his own screenshots replace it.
const placeholderArt = new Set(['shield-parts', 'gauntlet']);
const steps = buildables.flatMap(item => item.steps);

export default function Buildables({ back }) {
  useHashFocus();
  const { hash } = useLocation();
  const selected = buildables.find(item => '#' + item.id === hash);
  const [done, save] = useRunList('zh-gorod-gear', steps);
  // Ready for later: picking a part row will set this once parts have their own images.
  const [selectedPart] = useState({});
  return <div className="gorod-buildables-page gk-paper">
    {!selected && back}
    <header className="gk-sheet-head"><p className="gk-label">Operations Bunker · Quest gear</p><h2>Buildables + Gear</h2></header>
    <div className="gorod-buildables-grid">{buildables.map(item => {
      const part = item.parts?.find(p => p.id === selectedPart[item.id]);
      const art = part?.image || itemArt[item.id];
      const complete = item.steps.filter(step => done.includes(step)).length;
      return <section className="gk-workbench" key={item.name}>
        {art ? <figure className={'gk-item-figure' + (placeholderArt.has(item.id) && !part?.image ? ' is-stand-in' : '')}>
          <img className="gk-item-art" src={art} alt={item.name} width={1200} height={900} />
          {placeholderArt.has(item.id) && !part?.image && <figcaption>Placeholder art</figcaption>}
        </figure>
          : <div className="gk-item-art is-placeholder" role="img" aria-label={`${item.name}: item art placeholder`}><span>Item art</span></div>}
        <section className="gk-assembly" id={item.id} tabIndex={-1} aria-labelledby={item.id + '-title'}><header><p className="gk-label">{item.type}</p><h3 id={item.id + '-title'}>{item.name}</h3></header>
          <div className="gk-assembly-count"><span aria-live="polite">{complete} / {item.steps.length} complete</span><div className="gk-meter" aria-hidden="true">{item.steps.map(step => <span key={step} className={done.includes(step) ? 'is-on' : ''} />)}</div></div>
          <ul>{item.steps.map((step, i) => <li key={step} data-part={item.parts?.[i]?.id}><label><input type="checkbox" checked={done.includes(step)}
            onChange={event => save(event.target.checked ? [...done,step] : done.filter(value => value !== step))} /><span>{step}{item.parts?.[i]?.hint && <small className="gk-step-hint">{item.parts[i].hint}</small>}</span></label></li>)}</ul>
          {item.note && <p>{item.note}</p>}
          {selected === item && back}
        </section>
      </section>;
    })}</div>
  </div>;
}
