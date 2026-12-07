import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ZoomImage from '../../../../shared/ui/ZoomImage';
import FlatGuide from '../../../../shared/guide/FlatGuide';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import soeGuideSteps from '../data/soeGuideSteps';
import references from '../data/stepDetails';
import station from '../assets/station-box.webp';
import { districts } from '../data/districts';
import '../styles/MainGuideFlat.css';

function DistrictReference() {
  const [selected, setSelected] = useState(0);
  const [view, setView] = useState('item');
  const district = districts[selected];
  const itemView = view === 'item';
  return (
    <section className="soe-sidepanel soe-district" id="districts" aria-labelledby="soe-districts-title">
      <div className="soe-district-toolbar">
        <h3 id="soe-districts-title">District reference</h3>
        <div className="soe-district-picker" aria-label="Choose a district" role="group">
          {districts.map(({ name }, index) => (
            <button key={name} onClick={() => setSelected(index)} type="button" aria-pressed={selected === index}>{name}</button>
          ))}
        </div>
      </div>
      <div className="soe-district-scene" aria-live="polite">
        <div className="soe-district-evidence">
          <ZoomImage className="soe-landmark" src={itemView ? district.itemPhoto : district.photo} width={960} height={itemView ? 478 : district.photoHeight}
            alt={itemView ? district.item + ' pickup in ' + district.name : district.name + ' Arch-Ovum circle.'} />
          <div className="soe-photo-picker" role="group" aria-label="Reference photograph">
            <button type="button" aria-pressed={itemView} onClick={() => setView('item')}>Ritual item</button>
            <button type="button" aria-pressed={!itemView} onClick={() => setView('circle')}>Arch-Ovum circle</button>
          </div>
        </div>
        <div className="soe-district-note">
          <p className="soe-district-room">{district.room}<small>{district.character}’s Keeper</small></p>
          <dl className="soe-fields">
            <div><dt>{district.item}</dt><dd>{district.pickup}</dd></div>
            <div><dt>Arch-Ovum circle</dt><dd>{district.circle}</dd></div>
            <div><dt>Flag placements</dt><dd>{district.flag}</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}

export default function MainGuide() {
  return (
    <div className="soe-shell soe-main">
      <div className="soe-intro">
        <div><h2>Apocalypse Averted</h2><p>One to three players can capture the Shadowman. Bring four for the tram finale and the Summoning Key icon.</p></div>
      </div>
      <div className="soe-columns">
        <DistrictReference />
        <div className="soe-main-route">
          <h3 className="soe-route-heading">Main Easter Egg</h3>
          <FlatGuide label="Shadows of Evil" steps={soeGuideSteps} references={references} map="shadows-of-evil"
            photos={{ finale: { src: station, alt: 'The station electrical box for the final tram sequence' } }} footer={(
            <div className="soe-guide-end">
              <CompleteEasterEgg mapId="shadows-of-evil" />
              <Link to="/side-easter-eggs/soe">Side Easter Egg video <span aria-hidden="true">→</span></Link>
            </div>
          )}/>
        </div>
      </div>
    </div>
  );
}
