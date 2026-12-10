import React from 'react';
import FieldPhoto from '../components/FieldPhoto';
import useQuestRun, { ragnarokParts } from '../data/questRun';
import part from '../assets/armory/panzer-ragnarok-part.webp';
import '../styles/pages/Parts.css';

const shieldZones = [
  {
    title: 'Lower Courtyard / Gate Trap',
    spots: ['Crates past the Gate Trap', 'Lower stair / Landing Pad area', 'Stairs toward Death Ray / Bastion'],
  },
  {
    title: 'Clock Tower / Mission Control',
    spots: ['Crates/wall near Mission Control entrance', 'Seated corpse / desk in Clock Tower area', 'Lower side of Clock Tower stairs'],
  },
  {
    title: 'Undercroft — Anti-Gravity',
    spots: ['Above the Pack-a-Punch teleporter position', 'Above the Rocket Test teleporter doorway', 'High on Pyramid metalwork / above a bow altar'],
  },
];

const pickupNotes: Record<string, string> = {
  Panzer: 'Take the drop from the first Panzersoldat. If it vanishes, the next Panzer drops it again.',
  'Death Ray': 'Fire the Death Ray. Look above the Bastion for the floating part. Catch it in flight from the Upper Courtyard Wundersphere outside the church or the sphere above Double Tap.',
  'Rocket Test': 'At the test warning, pull the green lever at the foot of the left stairs behind the rocket. Shelter in the tunnel. When all three lights turn green, use the switch beside the teleporter and take the part inside.',
};

function RagnarokBuild() {
  const { run, setRagnarokPart } = useQuestRun();
  const missing = ragnarokParts.filter(name => !run.ragnarokParts.includes(name));
  let next = 'Collect the pieces in any order.';
  if (missing.length === 0) next = 'Ready to build.';
  else if (missing.length < ragnarokParts.length) next = 'Still needed · ' + missing.join(' + ');

  return (
    <section className="de-gear-section de-dg-build" id="ragnarok-build" tabIndex={-1}>
      <div className="de-gear-section__title">
        <h3>Ragnarok DG-4</h3>
        <span>Required for boss entry</span>
      </div>
      <p className="de-parts-progress" role="status" aria-live="polite">
        <strong>{run.ragnarokParts.length}/3 collected</strong> {next}
      </p>
      <ul className="de-pickups" aria-label="Ragnarok parts">
        {ragnarokParts.map(name => (
          <li key={name}>
            <h4><label>
              <input type="checkbox" aria-label={name + ' part collected'} checked={run.ragnarokParts.includes(name)}
                onChange={event => setRagnarokPart(name, event.currentTarget.checked)} />
              {name} Part
            </label></h4>
            <p>{pickupNotes[name]}</p>
            {name === 'Panzer' && (
              <details className="de-panzer-photo">
                <summary>Panzer encounter photo</summary>
                <FieldPhoto src={part} alt="A downed Panzersoldat in the snow" width={640} height={376}
                  caption="Panzersoldat encounter · downed in the snow" />
                <a className="de-photo-credit" href="https://codzombiesguides.com/main-quests/black-ops-3/der-eisendrache" target="_blank" rel="noreferrer">Photo · COD Zombies Guides</a>
              </details>
            )}
          </li>
        ))}
      </ul>
      <p>Build at the Church, Gatehouse above Double Tap, or Undercroft workbench. Each player needs a DG-4 before the boss-entry tiles.</p>
    </section>
  );
}

const Parts: React.FC = () => (
  <div className="de-parts-page de-reference">
    <header className="de-reference-banner"><div className="de-section-head">
      <span className="de-caption">Gear &amp; Buildables</span><h2>Shield + Ragnarok DG-4</h2>
      <p>Build the Shield early. Every player needs a Ragnarok DG-4 before entering the Keeper fight.</p>
    </div><nav className="de-build-index" aria-label="Jump to a build">
      <a href="#ragnarok-build">Ragnarok DG-4 <span>Boss entry</span></a>
      <a href="#shield-build">Rocket Shield <span>Three part zones</span></a>
    </nav></header>

    <RagnarokBuild />

    <section className="de-gear-section" id="shield-build" tabIndex={-1}>
      <div className="de-gear-section__title">
        <h3>Rocket Shield</h3>
        <span>3 parts · 3 zones</span>
      </div>
      <div className="de-parts-zone-grid">
        {shieldZones.map((zone, index) => (
          <article key={zone.title} className="de-parts-zone-card">
            <span className="de-parts-zone-card__number">{index + 1}</span>
            <div>
              <h4>{zone.title}</h4>
              <ul>{zone.spots.map((spot) => <li key={spot}>{spot}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
      <p className="de-inline-note"><strong>Build bench:</strong> Church, Gatehouse / above Double Tap, or the Undercroft.</p>
    </section>

    <section className="de-gear-section de-setup-strip">
      <div><strong>Low Gravity</strong><span>Stand on all four Pyramid floor plates so anti-gravity cycles become available.</span></div>
      <div><strong>Pack-a-Punch</strong><span>Move the three teleporter pieces into position early so weapon upgrades are ready before the boss.</span></div>
      <a href="https://www.youtube.com/watch?v=jGSTfe_yc0M" target="_blank" rel="noopener noreferrer">Panzer Helmet ↗</a>
      <a href="https://www.youtube.com/watch?v=00sYn4Bj1hM" target="_blank" rel="noopener noreferrer">Golden Plunger ↗</a>
    </section>
  </div>
);

export default Parts;
