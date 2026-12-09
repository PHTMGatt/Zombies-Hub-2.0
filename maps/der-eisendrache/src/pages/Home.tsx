import React from 'react';
import { Link } from 'react-router-dom';
import FlatGuide from '../../../../shared/guide/FlatGuide';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import BowRack from '../components/BowRack';
import DragonOpening from '../components/DragonOpening';
import SafeCodeNote from '../components/SafeCodeNote';
import deGuideSteps from '../data/deGuideSteps';
import references from '../data/stepDetails';
import baseBow from '../assets/armory/wrath-of-the-ancients.webp';
import gear from '../assets/armory/panzer-ragnarok-part.webp';
import wisp from '../assets/armory/church-clock-wisp.webp';
import ritualSite from '../assets/armory/double-tap-bridge-keeper-location.webp';
import keeper from '../assets/armory/boss-fight-damage-phase.webp';
import '../styles/pages/HomeFlat.css';

const BASE = '/maps/der-eisendrache';

const phases = [
  { key: 'weapons', title: 'Arm the team', start: 0, end: 3, photo: baseBow },
  { key: 'past', title: 'Travel to the past', start: 3, end: 8, photo: wisp },
  { key: 'keeper', title: 'Summon the Keeper', start: 8, end: 12, photo: ritualSite },
];

export default function Home() {
  return (
    <div className="de-home-page">
      <DragonOpening />
      <section className="de-mission" id="quest-route" aria-labelledby="de-quest-title">
        <div className="de-section-head"><h2 id="de-quest-title">Quest route</h2></div>
        <nav className="de-phase-index" aria-label="Jump to a quest phase">
          {phases.map(phase => (
            <a href={'#phase-' + phase.key} key={phase.key}>
              <img src={phase.photo} alt="" />
              <span><small>Steps {phase.start + 1}–{phase.end}</small><strong>{phase.title}</strong></span>
            </a>
          ))}
        </nav>
        {phases.map(phase => (
          <section className={`de-mission__phase de-mission__phase--${phase.key}`} key={phase.key} id={'phase-' + phase.key} tabIndex={-1}>
            <header className="de-mission__heading"><h3>{phase.title}</h3><span>Steps {phase.start + 1}–{phase.end}</span></header>
            <div className="de-mission__objectives">
              <FlatGuide
                label={phase.title} start={phase.start + 1}
                steps={deGuideSteps.slice(phase.start, phase.end)} references={references} map="der-eisendrache"
                photos={{
                  'base-bow': { src: baseBow, alt: 'Wrath of the Ancients in the castle' },
                  gear: { src: gear, alt: 'A downed Panzersoldat in the snow' },
                  'first-wisps': { src: wisp, alt: 'The clock above the Mission Control fireplace' },
                  'keeper-boss': { src: keeper, alt: 'The Keeper’s exposed chest' },
                }}
                detailRoute={`${BASE}/step-details`}
                footer={phase.end === deGuideSteps.length &&
                  <div className="de-quest-footer">
                    <CompleteEasterEgg mapId="der-eisendrache" />
                    <Link to="/side-easter-eggs/de">Side Easter Egg video →</Link>
                  </div>
                }
              />
            </div>
            {phase.key === 'weapons' && (
              <div className="de-bow-issue">
                <p><strong>Upgraded bows</strong> Ranked online · one per player <span> / </span> Local/offline or unranked · all four bows</p>
                <BowRack from="upgrade-bow" />
              </div>
            )}
            {phase.key === 'past' && <aside className="de-field-notes" aria-label="Time travel references">
              <section className="de-field-card">
                <Link className="de-photo-link" to={`${BASE}/wisps?from=first-wisps`}>
                  <img
                    src={wisp}
                    alt="The marked clock above the Mission Control fireplace"
                    width="640"
                    height="360"
                  />
                  <h2>The four-wisp hunt</h2>
                  <p>
                    After an elemental upgrade, prime six prongs with uncharged base-bow shots. Switch to an upgraded bow and shoot four sparking objects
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
            </aside>}
            {phase.key === 'keeper' && <aside className="de-field-notes" aria-label="Keeper reference">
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
            </aside>}
          </section>
        ))}
      </section>
    </div>
  );
}
