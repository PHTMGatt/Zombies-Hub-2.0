import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Landmark from '../components/Landmark';
import FlatGuide from '../../../../shared/guide/FlatGuide';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import soeGuideSteps from '../data/soeGuideSteps';
import references from '../data/stepDetails';
import station from '../assets/station-box.webp';
import { districts } from '../data/districts';
import '../styles/MainGuideFlat.css';

function DistrictReference() {
  const [selected, setSelected] = useState(0);
  const district = districts[selected];
  const { hash } = useLocation();
  const [open, setOpen] = useState(() => window.matchMedia('(min-width: 741px)').matches || hash === '#districts');
  useEffect(() => {
    const media = window.matchMedia('(min-width: 741px)');
    const resize = () => setOpen(media.matches || hash === '#districts');
    resize();
    media.addEventListener('change', resize);
    return () => media.removeEventListener('change', resize);
  }, [hash]);
  return (
    <details className="soe-sidepanel soe-district" id="districts" open={open} onToggle={event => setOpen(event.currentTarget.open)}>
      <summary><h3 id="soe-districts-title">District reference</h3></summary>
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
    </details>
  );
}

export default function MainGuide() {
  return (
    <div className="soe-shell soe-main">
      <div className="soe-intro">
        <div><h2>Main Easter Egg</h2><p>One to three players can capture the Shadowman. Bring four for the tram finale and the Summoning Key icon.</p></div>
      </div>
      <div className="soe-columns">
        <DistrictReference />
        <div className="soe-main-route">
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
