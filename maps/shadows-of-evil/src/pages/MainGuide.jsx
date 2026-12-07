import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMapPin } from 'react-icons/fi';
import Landmark from '../components/Landmark';
import FlatGuide from '../../../../shared/guide/FlatGuide';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import soeGuideSteps from '../data/soeGuideSteps';
import { districts } from '../data/districts';
import '../styles/MainGuideFlat.css';

const BASE = '/maps/shadows-of-evil';

function DistrictReference() {
  const [selected, setSelected] = useState(0);
  const district = districts[selected];
  return (
    <aside className="soe-sidepanel soe-district" aria-labelledby="soe-districts-title" id="districts">
      <h3 id="soe-districts-title">District reference</h3>
      <div className="soe-district-picker" aria-label="Choose a district" role="group">
        {districts.map(({ name }, index) => (
          <button key={name} onClick={() => setSelected(index)} type="button" aria-pressed={selected === index}>{name}</button>
        ))}
      </div>
      <div aria-live="polite">
        <p className="soe-district-room">{district.room}<small>{district.character}’s Keeper</small></p>
        <Landmark src={district.photo} height={district.photoHeight} alt={district.name + ' Arch-Ovum circle.'} />
        <dl className="soe-fields">
          <div><dt>{district.item}</dt><dd>{district.pickup}</dd></div>
          <div><dt>Arch-Ovum circle</dt><dd>{district.circle}</dd></div>
          <div><dt>Flag placements</dt><dd>{district.flag}</dd></div>
        </dl>
      </div>
    </aside>
  );
}

export default function MainGuide() {
  return (
    <div className="soe-shell soe-main">
      <div className="soe-intro">
        <div><h2>Main Easter Egg</h2><p>One to three players can capture the Shadowman. Bring four for the tram finale and the Summoning Key icon.</p></div>
        <Link className="soe-jump" to={BASE + '#districts'}><FiMapPin aria-hidden="true" /> District reference</Link>
      </div>
      <div className="soe-columns">
        <div className="soe-main-route">
          <FlatGuide label="Shadows of Evil" steps={soeGuideSteps} footer={(
            <div className="soe-guide-end">
              <CompleteEasterEgg mapId="shadows-of-evil" />
              <Link to="/side-easter-eggs/soe">Side Easter Egg video <span aria-hidden="true">→</span></Link>
            </div>
          )}/>
        </div>
        <DistrictReference />
      </div>
    </div>
  );
}
