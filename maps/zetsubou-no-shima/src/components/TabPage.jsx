import React from 'react';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import '../styles/TabPage.css';

/*
 * One Zetsubou tab: the page title, one plain line, then its panels. Panels are plain and sized by their content
 * (Bryen, 2026-12-03: no forced equal cards, no wireframe boxes). A #section link lands on the panel's id.
 */
export default function TabPage({ title, lead, className = '', children }) {
  useHashFocus();
  return (
    <div className={`zns-page ${className}`.trim()}>
      <div className="zns-page__head">
        <h2 className="zns-page__title">{title}</h2>
        {lead && <p className="zns-page__lead">{lead}</p>}
      </div>
      {children}
    </div>
  );
}

export function Panel({ id, title, note, className = '', children }) {
  return (
    <section className={`zns-panel ${className}`.trim()} id={id} aria-labelledby={`${id}-title`}>
      <h3 className="zns-panel__title" id={`${id}-title`}>{title}</h3>
      {note && <p className="zns-panel__note">{note}</p>}
      {children}
    </section>
  );
}
