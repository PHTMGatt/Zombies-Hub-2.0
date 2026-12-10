import React from 'react';
import { useLocation } from 'react-router-dom';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import ZoomImage from '../components/ZoomImage';
import useRunList from '../components/useRunList';
import EggCooling from '../components/EggCooling';
import buildables from '../data/buildables';
import part from '../assets/gk-shield-maw-first-spawn.webp';
import generator from '../assets/gk-dragon-network-controller.webp';
import gauntlet from '../assets/gk-gauntlet-of-siegfried.webp';
import '../styles/Buildables.css';

const photos = [
  [part, 'Guard of Fafnir part circled at one possible spawn'],
  [generator, 'The network-controller assembly in the Operations Bunker'],
  [gauntlet, 'Claiming the Gauntlet of Siegfried at the spawn tombstone'],
];
const steps = buildables.flatMap(item => item.steps);

export default function Buildables({ back }) {
  useHashFocus();
  const { hash } = useLocation();
  const selected = buildables.find(item => '#' + item.id === hash);
  const [done, save] = useRunList('zh-gorod-gear', steps);
  return <div className="gorod-buildables-page gk-paper">
    {!selected && back}
    <header className="gk-sheet-head"><p className="gk-label">Operations Bunker · Quest gear</p><h2>Buildables + Gear</h2></header>
    <div className="gorod-buildables-grid">{buildables.map((item,i) => {
      const [image,alt] = photos[i];
      const complete = item.steps.filter(step => done.includes(step)).length;
      return <section className="gk-workbench" key={item.name}>
        <ZoomImage className="gk-figure" src={image} alt={alt} width={850} height={500} />
        <section className="gk-assembly" id={item.id} tabIndex={-1} aria-labelledby={item.id + '-title'}><header><p className="gk-label">{item.type}</p><h3 id={item.id + '-title'}>{item.name}</h3></header>
          <div className="gk-assembly-count"><span aria-live="polite">{complete} / {item.steps.length} complete</span><div className="gk-meter" aria-hidden="true">{item.steps.map(step => <span key={step} className={done.includes(step) ? 'is-on' : ''} />)}</div></div>
          <ul>{item.steps.map(step => <li key={step}><label><input type="checkbox" checked={done.includes(step)}
            onChange={event => save(event.target.checked ? [...done,step] : done.filter(value => value !== step))} /><span>{step}</span></label></li>)}</ul>
          <p>{item.note}</p>
          {item.id === 'gauntlet' && <EggCooling />}
          {selected === item && back}
        </section>
      </section>;
    })}</div>
  </div>;
}
