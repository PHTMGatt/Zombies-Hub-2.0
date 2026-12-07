import React from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import FlatGuide from '../../../../shared/guide/FlatGuide';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import gorodGuideSteps from '../data/gorodGuideSteps';
import steps from '../data/stepDetails';
import ZoomImage from '../../../../shared/ui/ZoomImage';
import controller from '../assets/gk-dragon-network-controller.webp';
import terminal from '../assets/gk-dragon-command-terminal.webp';
import mech from '../assets/gk-nikolai-weak-points.webp';
import valveMap from '../assets/GK_Map.webp';
import '../styles/MainGuideFlat.css';

const base = '/maps/gorod-krovi';
const network = steps.find(step => step.id === 'dragon-network');
const terminals = network.refs.find(ref => ref.label === 'Code cylinder → terminal').items;
const wheels = steps.find(step => step.id === 'kronos').refs.find(ref => ref.label === 'Letter wheels').items;

const operations = [
  { title: 'Dragon network', start: 0, end: 4, art: 'hatchery', image: controller, alt: 'The dragon network controller' },
  { title: 'Dragon Command', start: 4, end: 8, art: 'command', image: terminal, alt: 'Code cylinder terminal at Dragon Command' },
  { title: 'Nikolai’s last stand', start: 8, end: 11, art: 'nikolai', image: mech, alt: 'Nikolai’s mech showing its exposed weak points' },
];

function CommandReferences() {
  return (
      <aside className="gk-command" aria-label="Dragon Command references">
        <section className="gk-atlas">
          <Link to={base + '/valves?from=valves'} className="gk-atlas__link" aria-label="Open the valve map and solver">
            <div className="gk-atlas__picture"><img src={valveMap} alt="" width="1600" height="1040" /></div>
            <div className="gk-atlas__caption">
              <div><p className="gk-label">Stalingrad valve map</p><h2>Valve solver</h2></div>
              <span className="gk-atlas__arrow" aria-hidden="true"><FiArrowUpRight /></span>
            </div>
          </Link>
        </section>
        <section className="gk-command__codes" id="command-codes" tabIndex={-1}>
          <h2 className="gk-label">Code cylinder terminals</h2>
          <dl className="gk-terminals">{terminals.map(item => (
            <div key={item.k}><dt><i style={{ backgroundColor: item.tone }} />{item.k}</dt><dd>{item.v}</dd></div>
          ))}</dl>
          <h2 className="gk-label">S.O.P.H.I.A. letter wheels</h2>
          <p className="gk-wheels" aria-label={wheels.join('')}>{wheels.map((letter, i) => <span key={i} aria-hidden="true">{letter}</span>)}</p>
          <p className="gk-wheels__hint">Shoot the sides from top to bottom, then interact.</p>
        </section>
      </aside>
  );
}

export default function MainGuide() {
  return (
    <div className="gorod-main-guide gorod-main-flat">
      <header className="gk-order-head">
        <h2>Quest sequence</h2><span>{gorodGuideSteps.length} steps · Solo / co-op</span>
      </header>
      {operations.map(({ title, start, end, art, image, alt }, index) => (
        <section className="gk-operation" key={art}>
          <header className={`gk-operation__plate gk-operation__plate--${art}`}>
            <ZoomImage className="gk-operation__photo" src={image} alt={alt} width={960} height={540} />
            <div className="gk-operation__legend"><p className="gk-label">Steps {start + 1}–{end}</p><h3>{title}</h3></div>
          </header>
          <div className="gk-quest">
            <FlatGuide label={title} start={start + 1} steps={gorodGuideSteps.slice(start, end)}
              references={steps} map="gorod-krovi" detailRoute={base + '/step-details'}
              photos={{ valves: { src: valveMap, alt: 'The six Stalingrad valve locations' } }}
              footer={index === operations.length - 1 && (
                <div className="gk-quest__end">
                  <CompleteEasterEgg mapId="gorod-krovi" />
                  <Link className="gorod-main-flat__related" to="/side-easter-eggs/gk">Side Easter Egg video <FiArrowUpRight aria-hidden="true" /></Link>
                </div>
              )}
            />
          </div>
          {art === 'command' && <CommandReferences />}
        </section>
      ))}
    </div>
  );
}
