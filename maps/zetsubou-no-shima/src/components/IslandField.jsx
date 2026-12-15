import React, { useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { stepLinkHref, stepOrigin } from '../../../../shared/guide/stepLinks';
import zetsGuideSteps from '../data/zetsGuideSteps';

export const BASE = '/maps/zetsubou-no-shima';
// The cog tracker and the plant box left the main guide (Bryen 2026-12-14), so nothing returns to them there.
export const fieldTools = new Map();

export function IslandReferenceLink({ to, fallbackOrigin, ...props }) {
  const { search } = useLocation();
  const from = new URLSearchParams(search).get('from');
  const origin = fieldTools.has(from) ? from : stepOrigin(search, zetsGuideSteps)?.step.id ?? fallbackOrigin;
  return <Link {...props} to={stepLinkHref({ to }, origin)} />;
}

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

export function FieldTitle({ label, title, children }) {
  return (
    <header className="island-page-title">
      <p className="island-label">{label}</p>
      <h2 className="zh-guide-title">{title}</h2>
      {children && <p className="island-lead">{children}</p>}
    </header>
  );
}
