import React, { useState } from 'react';
import PlateHeading from './PlateHeading';
import ZoomImage from '../../../../shared/ui/ZoomImage';
import useHashLanding from '../../../../shared/guide/useHashLanding';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import { staffFieldNotes } from '../data/staffFieldNotes';
import '../Styles/PageStyles/StaffPage.css';

function Pickups({ staff, notes }) {
  const equipment = staff.build.filter(item => ['Gramophone', 'Black Record'].includes(item.k));
  return <section id="build" className="staff-pickups">
    <h3>{notes.partsTitle}</h3>
    {notes.partsNote && <p>{notes.partsNote}</p>}
    {staff.id === 'wind'
      ? <dl className="wind-pilots">{notes.parts.map(part => {
          const [robot, zone] = part.split(' · ');
          return <div key={robot}><dt>{robot}</dt><dd>{zone}</dd></div>;
        })}</dl>
      : <ol className="staff-parts">{notes.parts.map(part => <li key={part}>{part}</li>)}</ol>}
    <dl className="staff-record">
      <div><dt>{staff.ring.orb} record</dt><dd>{notes.record}</dd></div>
      <div><dt>Crystal tunnel</dt><dd>{notes.tunnel}</dd></div>
    </dl>
    <details className="staff-kit"><summary>Gramophone &amp; pedestal</summary>
      {equipment.map(row => <p key={row.k}><strong>{row.k}</strong> · {row.v}</p>)}
      <p>Use the gramophone and colored record in this staff’s tunnel. The crystal can be collected before the parts. Build at the matching Excavation pedestal.</p>
    </details>
  </section>;
}

function Upgrade({ staff, notes }) {
  return <section id="upgrade" className="staff-upgrade">
    <h3>Upgrade</h3>
    {notes.ritual && <p>{notes.ritual}</p>}
    {notes.targets && <ul className="wind-targets">{notes.targets.map(target => <li key={target}>{target}</li>)}</ul>}
    <p><strong>Excavation</strong> Align all four rings to {staff.ring.orb}. Shoot the orb below with the {staff.name} Staff.</p>
    <p><strong>Crazy Place</strong> Place the staff on its {staff.ring.orb} pedestal. Kill zombies nearby until charged, then collect it.</p>
  </section>;
}

function PianoChart({ chart, chords }) {
  const [activeRow, setActiveRow] = useState(() => {
    try {
      const index = chords.indexOf(sessionStorage.getItem('origins-piano-chord'));
      return index < 0 ? null : index;
    } catch { return null; }
  });
  function highlight(index) {
    const next = activeRow === index ? null : index;
    setActiveRow(next);
    try {
      if (next === null) sessionStorage.removeItem('origins-piano-chord');
      else sessionStorage.setItem('origins-piano-chord', chords[next]);
    } catch { /* Highlighting also works without session storage. */ }
  }
  return <div className="piano-reference" style={activeRow === null ? undefined : { '--piano-row': activeRow }}>
    <ZoomImage {...chart} className={`staff-page__chart${activeRow === null ? '' : ' has-piano-row'}`} />
    <ol className="piano-chords" aria-label="Three piano chords">
      {chords.map((chord, index) => <li key={chord}>
        <button type="button" aria-pressed={activeRow === index}
          aria-label={`Highlight chord ${index + 1}: ${chord.split('-').join(', ')}`}
          onClick={() => highlight(index)}>
          {chord.split('-').map(key => <span key={key} aria-hidden="true">{key}</span>)}
        </button>
      </li>)}
    </ol>
  </div>;
}

export default function StaffPage({ staff, tools = null }) {
  const { id, puzzle } = staff;
  const notes = staffFieldNotes[id];
  useHashLanding(['build','map','puzzle','upgrade','switches']);
  // The Speed Run's "Locked" link lands on #switches: the keyboard has to arrive there with the page.
  useHashFocus();
  return <article className="staff-sheet origins-width" data-staff={id}>
    <section id="puzzle" className="staff-plate origins-surface">
      <PlateHeading element={id}>{notes.chart}</PlateHeading>
      {puzzle.pianoCode
        ? <PianoChart chart={puzzle.chart} chords={puzzle.pianoCode} />
        : <ZoomImage {...puzzle.chart} className="staff-page__chart" />}
      <div className="staff-reading">
        {notes.before && <p className="staff-kindling"><strong>Light the cauldrons</strong> {notes.before}</p>}
        <p>{id === 'fire' && <strong className="torch-reading">Read the torches </strong>}{notes.assignment}</p>
        {notes.caution && <p className="staff-caution">{notes.caution}</p>}
      </div>
    </section>
    {tools}
    <div className="staff-notes origins-surface" id="map"><Pickups staff={staff} notes={notes}/><Upgrade staff={staff} notes={notes}/></div>
  </article>;
}
