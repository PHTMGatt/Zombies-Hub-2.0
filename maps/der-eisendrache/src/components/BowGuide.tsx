import React, { useState } from 'react';
import { armory } from '../data/armory';
import { bowGuides } from '../data/bowGuides';
import { altarRule } from '../data/bowReferences';
import BowRitual from './BowRitual';
import FieldPhoto from './FieldPhoto';
import vane from '../assets/armory/storm-bow-weathercock.webp';
import sun from '../assets/armory/fire-bow-sun.webp';
import skeleton from '../assets/armory/wolf-bow-skeleton.webp';
import urn from '../assets/armory/void-bow-urn.webp';
import crypt from '../assets/armory/wrath-of-the-ancients.webp';
import windPanel from '../assets/armory/storm-bow-anti-gravity-panel.webp';
import electrified from '../assets/armory/electrified-bonfire.webp';
import '../styles/pages/Bows.css';
import '../styles/pages/BowGuideCompact.css';

type Guide = (typeof bowGuides)[keyof typeof bowGuides];
type Shot = { image: string; caption: string };
const shots: Partial<Record<keyof typeof armory, Record<number, Shot>>> = {
  base: { 4: { image: crypt, caption: 'The bow rests above the knight in the Family Crypt.' } },
  fire: { 7: { image: sun, caption: 'The fire above the Death Ray during reforging.' } },
  wolf: { 4: { image: skeleton, caption: 'The wolf skeleton beside the Pyramid.' } },
  void: { 2: { image: urn, caption: 'The Void ritual tile as it opens.' } },
  storm: {
    1: { image: vane, caption: 'The weather vane above the Death Ray.' },
    3: { image: windPanel, caption: 'Look for this wind emblem on all five panels.' },
    5: { image: electrified, caption: 'An electrified bonfire after the second shot.' },
  },
};

export default function BowGuide({ guide }: { guide: Guide }) {
  const [showVideo, setShowVideo] = useState(false);
  const ritualNames = { base: 'Dragon locations', storm: 'Bonfire sightlines', fire: 'Circle and hearth', wolf: 'Painting order', void: 'Skull locations' };
  return (
    <article className={`de-bow-guide de-element--${guide.id}`}>
      <header className="de-bow-banner">
        <div className="de-bow-banner__copy">
          <span className="de-caption">{guide.name}</span>
          <h2 className="zh-guide-title">{guide.shortName}</h2>

          <p className="de-bow-start">
            <strong>Start:</strong> {guide.start}
          </p>
        </div>
        <div className="de-bow-relic">
          <FieldPhoto src={armory[guide.id].art} alt={guide.shortName + ' weapon profile'} />
        </div>
      </header>

      <nav className="de-bow-jumps" aria-label={guide.shortName + ' guide sections'}>
        <a href="#bow-ritual">{ritualNames[guide.id]}</a>
        <a href="#bow-route">{guide.id === 'base' ? 'Feed and claim' : 'Upgrade route'}</a>
        <a href="#bow-notes">Notes and video</a>
      </nav>
      <div className="de-bow-layout">
        <BowRitual bow={guide.id} />
        <section className="de-bow-sheet" id="bow-route">
          <div className="de-bow-sheet__heading">
            <h3>{guide.id === 'base' ? 'Dragon route' : 'Upgrade Route'}</h3>
            <span>{guide.difficulty}</span>
          </div>
          <ol className="de-bow-steps">
            {guide.steps.map((step, i) => {
              const shot = shots[guide.id]?.[i + 1];
              return (
                <li key={step.title}>
                  <span className="de-bow-step-number" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h4>{step.title}</h4>
                    <p>{step.detail}</p>
                    {guide.id !== 'base' && i === guide.steps.length - 1 && <p>{altarRule}</p>}
                    {shot && (
                      <FieldPhoto className="de-bow-shot" src={shot.image} alt={shot.caption} caption={shot.caption} />
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <aside className="de-bow-notes" id="bow-notes">
          <h3>Quick Notes</h3>
          <p>{guide.intro}</p>
          <ul>
            {guide.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
          {'warning' in guide && (
            <p className="de-crypt-note">
              <strong>Important</strong> · {guide.warning}
            </p>
          )}
          <details
            className="de-bow-video-reference"
            onToggle={(event) => setShowVideo(event.currentTarget.open)}
          >
            <summary>Need to see the shot? Open video reference</summary>
            {showVideo && (
              <div className="de-bow-video">
                <iframe
                  src={`https://www.youtube.com/embed/${guide.video.id}?start=${guide.video.start}&rel=0`}
                  title={`${guide.shortName} video guide`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}
            <p className="de-bow-credit">
              Video reference by{' '}
              <a href={guide.video.link} target="_blank" rel="noreferrer">
                {guide.video.author}
              </a>
            </p>
          </details>
        </aside>
      </div>
    </article>
  );
}
