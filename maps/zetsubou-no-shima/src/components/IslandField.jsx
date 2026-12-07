import React, { useRef } from 'react';
import { Link } from 'react-router-dom';

export const BASE = '/maps/zetsubou-no-shima';
const captures = import.meta.glob('../assets/field/*.webp', { eager: true, query: '?url', import: 'default' });

export function FieldImage({ file, alt = '', ...props }) {
  return <img src={captures[`../assets/field/${file}.webp`]} alt={alt} width="848" height="477" loading="lazy" decoding="async" {...props} />;
}

export function FieldPhoto({ file, caption }) {
  const dialog = useRef(null);
  return (
    <figure className="island-photo">
      <button type="button" aria-label={`Enlarge image · ${caption}`} onClick={() => dialog.current?.showModal()}>
        <FieldImage file={file} alt={caption} />
        <span aria-hidden="true">+</span>
      </button>
      <figcaption>{caption}</figcaption>
      <dialog ref={dialog} className="island-lightbox" aria-label={caption} onClick={(event) => { if (event.target === event.currentTarget) dialog.current.close(); }}>
        <div>
          <FieldImage file={file} alt={caption} />
          <div className="island-lightbox-foot">
            <span>{caption}</span>
            <button type="button" onClick={() => dialog.current.close()}>Close</button>
          </div>
        </div>
      </dialog>
    </figure>
  );
}

export const cogRoutes = [
  { title: 'Anywhere But Here! Room', name: 'Hidden room', place: 'Above Lab A', file: 'cog-1', alt: 'The cog on the floor of the hidden room above Lab A', tone: 'amber' },
  { title: 'AA Cannon Plane', name: 'AA cannon', place: 'Bunker platform', file: 'flak-cannon', alt: 'The fixed anti-aircraft cannon on the bunker platform', tone: 'blue' },
  { title: 'Electrified Zipline Drop', name: 'Zipline drop', place: 'Lower docks', file: 'cog-3', alt: 'The third cog on the wooden dock beneath the zipline', tone: 'lilac' },
];

export function PlantCycles() {
  return (
    <section className="island-cycles" aria-labelledby="plant-cycles">
      <div className="island-rule-title"><h3 id="plant-cycles">Plant cycles</h3><span>3 rounds</span></div>
      <dl>
        <div><dt><i className="island-water island-water--blue" />Blue water</dt><dd>Water the seed and shoot it once with the KT-4 or Masamune each round for a chance at a flak shell. <Link to={`${BASE}/cogs/2`}>Shell plant →</Link><FieldImage className="island-water-photo" file="blue-water" alt="The blue-water pool" /></dd></div>
        <div><dt><i className="island-water island-water--rainbow" />Rainbow water</dt><dd>Water the hidden underwater planter once per round to grow the Masamune ingredient. <Link to={`${BASE}/buildables#masamune`}>Upgrade parts →</Link><FieldImage className="island-water-photo" file="sewer-pipe-fast-travel" alt="Sewer pipe entrance for the rainbow-water route" /></dd></div>
      </dl>
    </section>
  );
}

export function FieldTitle({ label, title, children }) {
  return (
    <header className="island-page-title">
      <p className="island-label">{label}</p>
      <h2 className="zh-guide-title">{title}</h2>
      {children && <p className="island-lead">{children}</p>}
    </header>
  );
}
