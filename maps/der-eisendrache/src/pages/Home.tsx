import React from 'react';
import { Link } from 'react-router-dom';
import FlatGuide from '../../../../shared/guide/FlatGuide';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import BowRack from '../components/BowRack';
import SafeCodeNote from '../components/SafeCodeNote';
import deGuideSteps from '../data/deGuideSteps';
import references from '../data/stepDetails';
import baseBow from '../assets/armory/wrath-of-the-ancients.webp';
import gear from '../assets/armory/panzer-ragnarok-part.webp';
import wisp from '../assets/armory/church-clock-wisp.webp';
import keeper from '../assets/armory/boss-fight-damage-phase.webp';
import '../styles/pages/HomeFlat.css';

const BASE = '/maps/der-eisendrache';

export default function Home() {
  return (
    <div className="de-home-page">
      <section className="de-armory" aria-labelledby="de-armory-title">
        <div className="de-armory__intro">
          <span className="de-caption">Wrath of the Ancients</span>
          <h2 id="de-armory-title">Castle armory</h2>
          <p>Feed the three dragons, claim the base bow, then choose your upgrade.</p>
          <Link className="de-text-link" to={`${BASE}/bows/base?from=base-bow`}>
            Get the base bow <span aria-hidden="true">→</span>
          </Link>
        </div>
        <BowRack from="upgrade-bow" />
      </section>
      <div className="de-operation">
        <section className="de-operation__quest" aria-labelledby="de-quest-title">
          <div className="de-section-head">
            <span className="de-caption">Main quest</span>
            <h2 id="de-quest-title">My Brother’s Keeper</h2>
          </div>
          <FlatGuide
            label="My Brother’s Keeper"
            steps={deGuideSteps} references={references} map="der-eisendrache"
            photos={{
              'base-bow': { src: baseBow, alt: 'Wrath of the Ancients in the castle' },
              gear: { src: gear, alt: 'The Ragnarok part dropped by a Panzer' },
              'first-wisps': { src: wisp, alt: 'The clock above the Mission Control fireplace' },
              'keeper-boss': { src: keeper, alt: 'The Keeper’s exposed chest' },
            }}
            detailRoute={`${BASE}/step-details`}
            footer={
              <div className="de-quest-footer">
                <CompleteEasterEgg mapId="der-eisendrache" />
                <Link to="/side-easter-eggs/de">Side Easter Egg video →</Link>
              </div>
            }
          />
        </section>
        <aside className="de-field-notes" aria-label="Castle references">
          <section className="de-field-card">
            <Link className="de-photo-link" to={`${BASE}/wisps?from=first-wisps`}>
              <img
                src={wisp}
                alt="The sparking clock above the Mission Control fireplace"
                width="640"
                height="360"
              />
              <h2>The four-wisp hunt</h2>
              <p>
                Prime six prongs with the base bow. Switch to an upgraded bow and shoot four sparking objects
                before the round ends.
              </p>
              <span className="de-text-link">See all eight objects →</span>
            </Link>
          </section>
          <section className="de-lab-note">
            <h2>Groph’s safe</h2>
            <p>Read the symbols in the past. Enter them at the Clock Tower in the same round.</p>
            <SafeCodeNote />
          </section>
          <section className="de-field-card">
            <Link className="de-photo-link" to={`${BASE}/boss?from=keeper-boss`}>
              <img
                src={keeper}
                alt="The Keeper’s glowing open chest in the boss arena"
                width="640"
                height="360"
                loading="lazy"
              />
              <h2>
                Keeper boss <span aria-hidden="true">→</span>
              </h2>
            </Link>
            <p>
              Stun the Keeper with a charged Ragnarok, then fire into its open chest. Recharge during each Panzer
              wave.
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}
