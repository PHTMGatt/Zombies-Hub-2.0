import React from 'react';
import { Link } from 'react-router-dom';
import { deGuide } from '../data/deGuide';
import orb from '../assets/armory/boss-electrical-ball.webp';
import chest from '../assets/armory/boss-fight-damage-phase.webp';
import ritual from '../assets/armory/double-tap-bridge-keeper-location.webp';
import FieldPhoto from '../components/FieldPhoto';
import '../styles/pages/BossFight.css';

const BossFight: React.FC = () => (
  <article className="de-boss-page">
    <header className="de-keeper-hero">
      <FieldPhoto src={chest} width={720} height={424} focus={[51, 43.5, 1.28]}
        alt="The orange chest opens between the blue pillars during the damage window"
        caption="Damage window · exposed orange chest" />
      <div className="de-keeper-heading">
        <p className="de-caption">Boss fight</p>
        <h2>Corrupted Keeper</h2>
      </div>
    </header>

    <div className="de-keeper-body">
      <section className="de-window" aria-labelledby="de-window-title">
        <h3 id="de-window-title">Keeper damage loop</h3>
        <ol className="de-window__actions" role="list">
          <li><strong>Watch for the orb</strong><p>Look beneath the Keeper in the center of the arena.</p></li>
          <li><strong>Plant a charged Ragnarok</strong><p>Place it in the electrical orb directly beneath the Keeper to stun it.</p></li>
          <li><strong>Fire into the open chest</strong><p>Use your strongest weapon before it closes.</p></li>
        </ol>
        <p className="de-window__fallback" role="note"><strong>Missed the stun?</strong> Get behind a blue pillar before the shockwave.</p>
        <details className="de-keeper-proof">
          <summary>See the orb and exposed chest in-game</summary>
          <div className="de-window__photos">
            <FieldPhoto src={orb} width={720} height={424} focus={[53, 72, 1.35]}
              alt="A bright electrical orb forms directly beneath the Keeper" caption="Electrical orb beneath the Keeper" />
            <FieldPhoto src={chest} width={720} height={424} focus={[51, 43.5, 1.85]}
              alt="The stunned Keeper exposes its glowing orange chest" caption="Exposed chest after the stun" />
          </div>
          <a className="de-text-link" href="https://codzombiesguides.com/main-quests/black-ops-3/der-eisendrache" target="_blank" rel="noreferrer">Gameplay photos · COD Zombies Guides</a>
        </details>
      </section>

      <div className="de-boss-columns">
        <section aria-labelledby="de-order-title">
          <div className="de-order-heading"><h3 id="de-order-title">Fight order</h3><a href="#de-ending-title">After the Keeper ↓</a></div>
          <p className="de-keeper-recharge">Pick the Ragnarok back up after each plant. Recharge Ragnaroks between every damage window.</p>
          <ol className="de-phase-list" role="list">
            {deGuide.bossFight.map((phase) => (
              <li key={phase.phase} className={phase.title.includes('Panzer') ? 'de-phase-recharge' : undefined}>
                <details>
                  <summary><span className="de-phase-number" aria-hidden="true">{phase.phase}</span>{phase.title}</summary>
                  <p>{phase.detail}</p>
                </details>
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

      <aside className="de-ritual-reference">
        <FieldPhoto src={ritual} focus={[56, 49, 1.45]} alt="Ghost Keeper at the Double Tap bridge ritual site"
          caption="Double Tap bridge · ritual circle" />
        <div>
          <h3>Ghost Keeper ritual</h3>
          <p>At Double Tap, insert the Keeper Stone before filling the circle. Blue asks for Storm, teal for Wolf, orange for Fire and purple for Void.</p>
          <Link className="de-text-link" to="/maps/der-eisendrache/step-details?from=keeper-ritual#step-9">Open the four ritual sites →</Link>
        </div>
      </aside>
      <div className="de-boss-backlink"><Link to="/maps/der-eisendrache">← Main Quest</Link></div>
    </div>
  </article>
);

export default BossFight;
