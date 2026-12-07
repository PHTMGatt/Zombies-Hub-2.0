import React from 'react';
import { Link } from 'react-router-dom';
import { deGuide } from '../data/deGuide';
import orb from '../assets/armory/boss-electrical-ball.webp';
import chest from '../assets/armory/boss-fight-damage-phase.webp';
import ritual from '../assets/armory/double-tap-bridge-keeper-location.webp';
import '../styles/pages/BossFight.css';

const BossFight: React.FC = () => (
  <div className="de-boss-page de-reference">
    <header className="de-section-head"><span className="de-caption">Keeper Boss · No Return</span>
      <h2>Boss Fight Survival Sheet</h2><p>Five phases: Keeper → Panzers → Keeper → Panzers → Keeper. Recharge Ragnaroks between every damage window.</p>
    </header>
    <div className="de-keeper-frames"><figure><img src={orb} alt="A bright electrical orb forms directly beneath the Keeper" width="720" height="405" /><figcaption>Plant the Ragnarok in the orb</figcaption></figure>
      <figure><img src={chest} alt="The stunned Keeper exposes its glowing orange chest" width="720" height="405" /><figcaption>Fire into the open chest</figcaption></figure></div>
    <div role="note" className="de-boss-warning">
      <strong>Electrical charge:</strong>
      <span>Plant a Ragnarok beneath the Keeper to interrupt it. If the stun is missed, get behind a blue pillar before the shockwave.</span>
    </div>

    <section className="de-boss-mechanic">
      <h3>Keeper damage loop</h3>
      <div className="de-boss-mechanic-grid">
        <div><span>1</span><strong>Watch center</strong><p>Wait for the electrical orb/charge beneath the Keeper.</p></div>
        <div><span>2</span><strong>Plant Ragnarok</strong><p>Drop a charged Ragnarok into the orb directly under the Keeper.</p></div>
        <div><span>3</span><strong>Chest opens</strong><p>The successful stun exposes the glowing chest weak point.</p></div>
        <div><span>4</span><strong>Dump damage</strong><p>Unload upgraded bows and your strongest weapons before it closes.</p></div>
      </div>
    </section>

    <section className="de-boss-order">
      <h3>Fight order</h3>
      <div className="de-boss-phase-grid">
        {deGuide.bossFight.map((phase) => (
          <article key={phase.phase} className={phase.title.includes('Panzer') ? 'is-panzer' : ''}>
            <span>{phase.phase}</span>
            <div>
              <h4>{phase.title}</h4>
              <p>{phase.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>

    <section className="de-boss-ending">
      <div>
        <h3>After the Keeper</h3>
        <ol>{deGuide.ending.map((step) => <li key={step}>{step}</li>)}</ol>
      </div>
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

    <div className="de-ritual-reference"><img src={ritual} alt="Ghost Keeper at the Double Tap bridge ritual site" loading="lazy" width="640" height="360" /><div><h3>Ghost Keeper ritual</h3><p>At Double Tap, insert the Keeper Stone before filling the circle. Blue asks for Storm, teal for Wolf, orange for Fire and purple for Void.</p><Link className="de-text-link" to="/maps/der-eisendrache/step-details?from=keeper-ritual#step-9">Open the four ritual sites →</Link></div></div>
    <div className="de-boss-backlink"><Link to="/maps/der-eisendrache">← Main Quest</Link></div>
  </div>
);

export default BossFight;
