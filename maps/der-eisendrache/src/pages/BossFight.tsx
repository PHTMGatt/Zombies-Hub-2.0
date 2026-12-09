import React from 'react';
import { Link } from 'react-router-dom';
import { deGuide } from '../data/deGuide';
import orb from '../assets/armory/boss-electrical-ball.webp';
import chest from '../assets/armory/boss-fight-damage-phase.webp';
import ritual from '../assets/armory/double-tap-bridge-keeper-location.webp';
import '../styles/pages/BossFight.css';

const BossFight: React.FC = () => (
  <article className="de-boss-page">
    <header className="de-section-head">
      <span className="de-caption">Keeper Boss · No Return</span>
      <h2>Boss Fight Survival Sheet</h2>
    </header>
    <section className="de-window" aria-labelledby="de-window-title">
      <div>
        <h3 id="de-window-title">Keeper damage loop</h3>
        <ol className="de-window__actions">
          <li><strong>Watch for the orb</strong> beneath the Keeper in the center.</li>
          <li><strong>Plant a charged Ragnarok</strong> directly in the orb.</li>
          <li><strong>Fire into the open chest</strong> with upgraded bows and your strongest weapons before it closes.</li>
        </ol>
        <p className="de-window__fallback" role="note"><strong>Missed the stun?</strong> Get behind a blue pillar before the shockwave.</p>
      </div>
      <div className="de-window__photos">
        <figure><img src={orb} alt="A bright electrical orb forms directly beneath the Keeper" width="720" height="424" /><figcaption>Electrical orb</figcaption></figure>
        <figure><img src={chest} alt="The stunned Keeper exposes its glowing orange chest" width="720" height="424" /><figcaption>Exposed chest</figcaption></figure>
      </div>
    </section>
    <div className="de-boss-columns">
      <section aria-labelledby="de-order-title">
        <div className="de-order-heading"><h3 id="de-order-title">Fight order</h3><a href="#de-ending-title">After the Keeper ↓</a></div>
        <p>Recharge Ragnaroks between every damage window.</p>
        <ol className="de-phase-list" role="list">
          {deGuide.bossFight.map((phase) => (
            <li key={phase.phase} className={phase.title.includes('Panzer') ? 'de-phase-recharge' : undefined}>
              <span className="de-phase-number" aria-hidden="true">{phase.phase}</span>
              <div><h4>{phase.title}</h4>
                {phase.phase !== '1' && <p>{phase.detail}</p>}
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className="de-after-keeper" aria-labelledby="de-ending-title">
        <h3 id="de-ending-title">After the Keeper</h3>
        <ol>{deGuide.ending.map((step) => <li key={step}>{step}</li>)}</ol>
        <details>
          <summary>Need the full boss video?</summary>
          <div className="de-boss-video">
            <iframe
              loading="lazy"
              src="https://www.youtube.com/embed/NhDv6R5YPEs?start=322&rel=0&modestbranding=1"
              title="Der Eisendrache Keeper boss fight reference"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </details>
      </section>
    </div>
    <div className="de-ritual-reference"><img src={ritual} alt="Ghost Keeper at the Double Tap bridge ritual site" loading="lazy" width="640" height="360" /><div><h3>Ghost Keeper ritual</h3><p>At Double Tap, insert the Keeper Stone before filling the circle. Blue asks for Storm, teal for Wolf, orange for Fire and purple for Void.</p><Link className="de-text-link" to="/maps/der-eisendrache/step-details?from=keeper-ritual#step-9">Open the four ritual sites →</Link></div></div>
    <div className="de-boss-backlink"><Link to="/maps/der-eisendrache">← Main Quest</Link></div>
  </article>
);

export default BossFight;
