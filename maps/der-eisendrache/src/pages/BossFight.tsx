import React from 'react';
import { Link } from 'react-router-dom';
import { deGuide } from '../data/deGuide';
import orb from '../assets/images/keeper-floor-orb-preview.webp';
import orbFull from '../assets/images/keeper-floor-orb-4k.webp';
import chest from '../assets/images/keeper-exposed-chest-preview.webp';
import chestFull from '../assets/images/keeper-exposed-chest-4k.webp';
import ritual from '../assets/images/double-tap-ghost-keeper-preview.webp';
import ritualFull from '../assets/images/double-tap-ghost-keeper-4k.webp';
import FieldPhoto from '../components/FieldPhoto';
import '../styles/pages/BossFight.css';

const BossFight: React.FC = () => (
  <article className="de-boss-page">
    <header className="de-keeper-hero">
      <div className="de-keeper-heading">
        <p className="de-caption">Boss fight</p>
        <h2>Corrupted Keeper</h2>
      </div>
      <p className="de-window__fallback" role="note"><strong>Missed the stun?</strong> Get behind a blue pillar before the shockwave.</p>
    </header>

    <div className="de-keeper-body">
      <section className="de-window" aria-labelledby="de-window-title">
        <h3 id="de-window-title">Keeper damage loop</h3>
        <ol className="de-damage-order" aria-label="Keeper damage sequence">
          <li><h4>Watch for the orb</h4><p>Look on the arena floor between the blue pillars, directly beneath the Keeper.</p></li>
          <li><h4>Plant a charged Ragnarok</h4><p>Place the DG-4 on the ground orb to stun the Keeper.</p></li>
          <li><h4>Fire into the open chest</h4><p>After the stun, use your strongest weapon before it closes.</p></li>
        </ol>
        <div className="de-damage-cues">
          <FieldPhoto src={orb} fullSrc={orbFull} width={960} height={540}
            caption="Plant the DG-4 on the floor orb."
            alt="The Keeper hovers between the blue-veined pillars, directly above a violet orb on the center floor ring" />
          <FieldPhoto src={chest} fullSrc={chestFull} width={960} height={540}
            caption="Shoot the exposed gold symbol."
            alt="Above the same floor ring, the stunned Keeper spreads its arms and exposes the gold chest symbol" />
        </div>
        <div>AI illustrations based on gameplay references · <a className="de-photo-credit" href="https://codzombiesguides.com/main-quests/black-ops-3/der-eisendrache" target="_blank" rel="noreferrer">Gameplay reference · COD Zombies Guides</a></div>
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

      <aside className="de-ritual-reference" id="ghost-keeper-ritual">
        <FieldPhoto src={ritual} fullSrc={ritualFull} width={960} height={540} alt="The mint-green Keeper floats beside the lamp base at Double Tap, inside the white ritual circle opposite the ruined building"
          caption="Double Tap ritual circle · Gameplay-based illustration" />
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
