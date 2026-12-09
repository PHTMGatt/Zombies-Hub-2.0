import React from 'react';
import FieldPhoto from '../components/FieldPhoto';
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

const ragnarokSteps = [
  ['Panzer Part', 'Kill the first Panzersoldat and collect the dropped Ragnarok part. If it disappears, the next Panzersoldat drops it again.'],
  ['Death Ray Part', 'When the Death Ray stops, look up for the floating part. Use the Wundersphere outside the church in the courtyard or the one above Double Tap to intercept it.'],
  ['Rocket Test Part', 'During a Rocket Test, pull the stair lever when it turns green, survive in the bunker, then pull the switch beside the teleporter when all three lights turn green. Collect the part inside the teleporter.'],
  ['Build It', 'Take all three pieces to a workbench. Make sure every player has Ragnaroks before the boss-entry tiles.'],
];

const Parts: React.FC = () => (
  <div className="de-parts-page de-reference">
    <header className="de-reference-banner"><div className="de-section-head">
      <span className="de-caption">Gear &amp; Buildables</span><h2>Shield + Ragnarok DG-4</h2>
      <p>Grab the setup you need and get back to the Easter Egg. The Ragnaroks are required for boss entry; the Shield is worth building early.</p>
    </div><nav className="de-build-index" aria-label="Jump to a build">
      <a href="#ragnarok-build">Ragnarok DG-4 <span>Boss entry</span></a>
      <a href="#shield-build">Rocket Shield <span>Three part zones</span></a>
    </nav></header>

    <section className="de-gear-section de-dg-build" id="ragnarok-build" tabIndex={-1}>
      <div className="de-gear-section__title">
        <h3>Ragnarok DG-4</h3>
        <span>Required for boss entry</span>
      </div>
      <div className="de-dg-evidence">
        <div>
          <FieldPhoto src={part} alt="A downed Panzersoldat in the snow" width={640} height={376}
            caption="Panzersoldat encounter · downed in the snow" />
          <a className="de-photo-credit" href="https://codzombiesguides.com/main-quests/black-ops-3/der-eisendrache" target="_blank" rel="noreferrer">Photo · COD Zombies Guides</a>
        </div>
        <div className="de-ragnarok-grid">
          {ragnarokSteps.map(([title, body], index) => (
            <article key={title} className="de-ragnarok-step">
              <span>{index + 1}</span>
              <div><h4>{title}</h4><p>{body}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>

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
