import React from 'react';
import { useLocation } from 'react-router-dom';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import { FieldPhoto, FieldTitle } from '../components/IslandField';
import PlantCycles from '../components/PlantCycles';
import { zetsGear } from '../data/zetsGear';

const gearPhotos = {
  shield: [
    ['zombie-shield-handles-first-spawn', 'Lab A · pillar by the Kuda wall-buy'],
    ['zombie-shield-frame-first-spawn', 'Lab B · tree near the Trip Mines'],
    ['zombie-shield-screen-first-spawn', 'AA platform · window by the planter'],
  ],
  'gas-mask': [
    ['gas-mask-strap-first-spawn', 'Crashed plane · rear entrance'],
    ['gas-mask-cover-first-spawn', 'Lab B · crate beside green water'],
    ['gas-mask-tube-first-spawn', 'Docks · crate near the pedestal'],
  ],
  kt4: [
    ['kt4-vial', 'Vial from the glowing scientist'],
    ['kt4-venom', 'Lab A · spider extraction cage'],
    ['kt4-plant', 'Bunker · submerged plant'],
  ],
  masamune: [
    ['sewer-pipe-fast-travel', 'Sewer pipe entrance for rainbow water'],
    ['masamune-spider-tooth', 'Fang in the Giant Spider’s mouth'],
    ['masamune-vial', 'Lab B · vial on the submerged skeleton'],
  ],
};

export default function Buildables() {
  const { hash } = useLocation();
  const section = hash === '#plant-cycles' ? '#masamune' : hash;
  useHashFocus();
  return (
    <div className="zets-buildables-page island-support island-frame">
      <FieldTitle label="Equipment reference" title="Buildables + Wonder Weapon">Each build takes three parts. The shield and gas mask photographs show one possible spawn for each piece.</FieldTitle>
      <div className="island-builds">
        {zetsGear.map((item, index) => (
          <details className="island-build" key={item.id} id={item.id} open={section ? section === `#${item.id}` : index === 0}>
            <summary>
              <span><small>{item.type}</small><strong>{item.name}</strong></span>
              <span className="island-build-toggle" aria-hidden="true">+</span>
            </summary>
            <div className="island-part-grid">
              {item.parts.map((part, n) => {
                const [file, caption] = gearPhotos[item.id][n];
                const split = part.indexOf(':');
                return <article key={file}><FieldPhoto file={file} caption={caption} /><h3>{part.slice(0, split)}</h3><p>{part.slice(split + 1).trim()}</p></article>;
              })}
            </div>
            {item.id === 'masamune' && <PlantCycles initialCrop={1} />}
            <div className="island-build-note"><p><strong>At the bench</strong> {item.build}</p><p>{item.note}</p></div>
          </details>
        ))}
      </div>
    </div>
  );
}
