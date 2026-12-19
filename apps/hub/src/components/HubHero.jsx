import React from 'react';

// The hub's image hero (Gorod-style): full-bleed art, dark left gradient, stamp, title, one meta line.
// Maps, Main EEs and Side EEs share it, so swapping in purpose-made art is one import per page.
export default function HubHero({ art, stamp, title, meta, children, className = '' }) {
  return (
    <header className={`maps-hero maps-hero--art ${className}`.trim()} style={{ '--maps-hero-art': `url(${art})` }}>
      <div className="maps-intro">
        <p className="maps-hero__stamp">{stamp}</p>
        <h1 className="page-title">{title}</h1>
        {meta && <p className="maps-hero__meta">{meta}</p>}
      </div>
      {children && <div className="maps-controls">{children}</div>}
    </header>
  );
}
