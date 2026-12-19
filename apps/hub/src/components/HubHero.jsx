import React from 'react';

// The hub's image hero (Gorod-style): full-bleed art, dark left gradient, stamp, title, one meta line.
// Maps, Main EEs and Side EEs share it; each page passes its own 1920x500 banner (Featured/heroes) and the
// spot to keep in view on a phone crop. Without art the hero falls back to a plain dark gradient.
export default function HubHero({ art, phoneFocus = '60% 50%', stamp, title, meta, children, className = '' }) {
  const style = { '--maps-hero-focus': phoneFocus };
  if (art) style['--maps-hero-art'] = `url(${art})`;
  return (
    <header className={`maps-hero maps-hero--art ${className}`.trim()} style={style}>
      <div className="maps-intro">
        <p className="maps-hero__stamp">{stamp}</p>
        <h1 className="page-title">{title}</h1>
        {meta && <p className="maps-hero__meta">{meta}</p>}
      </div>
      {children && <div className="maps-controls">{children}</div>}
    </header>
  );
}
