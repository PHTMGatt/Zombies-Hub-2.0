import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import { pages, ThingPage } from '../components/ThingPages';
import TramLine from '../components/TramLine';
import steps from '../data/soeGuideSteps';
import street from '../assets/morg-street.webp';
import '../styles/Sword.css';
import '../styles/Stage.css';

const BASE = '/maps/shadows-of-evil';
const parts = [['find-symbols', 'Find symbols'], ['pick-symbols', 'Set symbols'], ['egg', 'Charge the egg'], ['circles', 'Upgrade it']];
// Anchors from the old long page.
const moved = { find: 'find-symbols', symbols: 'pick-symbols', upgrade: 'circles' };

// Everything about the sword, one part on screen at a time, with the tram still at the foot.
export default function SwordPage() {
  const { hash, search } = useLocation();
  const asked = moved[hash.slice(1)] ?? hash.slice(1);
  const id = parts.some(([part]) => part === asked) ? asked : parts[0][0];
  const index = steps.findIndex(step => step.id === pages[id].step);
  return (
    <div className="soe-stage soe-stage--sword" data-step="sword" data-thing={id}>
      <div className="soe-stage__scenes" aria-hidden="true"><img src={street} alt="" data-at="here" /></div>
      <div className="soe-stage__main">
        <nav className="soe-parts" aria-label="Sword parts">
          {parts.map(([part, label], i) => <Link key={part} to={{ search, hash: '#' + part }} replace state={{ inPlaceSelection: true }} aria-current={part === id ? 'true' : undefined}><b>{i + 1}</b> {label}</Link>)}
        </nav>
        <ThingPage key={id} id={id} />
      </div>
      <div className="soe-stage__go"><Link className="soe-stage__back" to={BASE + '#' + steps[index].id}><FiArrowLeft aria-hidden="true" /> <span>Back to the tram</span></Link></div>
      <TramLine steps={steps} index={index} stop={i => ({ to: BASE + '#' + steps[i].id })} />
    </div>
  );
}
