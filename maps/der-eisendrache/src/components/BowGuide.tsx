import React from 'react';
import { GuideCallout } from '../../../../shared/ui/GuideLayout';
import { armory } from '../data/armory';
import { altarRule } from '../data/bowReferences';
import BowStepReference, { type BowReference } from './BowStepReference';
import '../styles/pages/Bows.css';
import '../styles/pages/BowGuideCompact.css';

type BowStep = {
  title: string;
  detail: string;
  reference?: BowReference;
};

type BowGuideData = {
  id: keyof typeof armory;
  name: string;
  shortName: string;
  kicker: string;
  accent: string;
  difficulty: string;
  start: string;
  intro: string;
  warning?: string;
  video: {
    id: keyof typeof armory;
    start: number;
    author: string;
    link: string;
  };
  steps: readonly BowStep[];
  tips: readonly string[];
};

interface BowGuideProps {
  guide: BowGuideData;
}

const BowGuide: React.FC<BowGuideProps> = ({ guide }) => {
  const embedUrl = `https://www.youtube.com/embed/${guide.video.id}?start=${guide.video.start}&rel=0&modestbranding=1`;

  return (
    <article className={`de-bow-guide de-bow-guide--${guide.accent}`}>
      <header className={`de-bow-banner de-element--${guide.id}`}>
        <div>
          <span className="de-caption">{guide.name}</span>
          <h2 className="zh-guide-title">{guide.shortName}</h2>
          <p>{guide.intro}</p>
          <p className="de-bow-start">
            <strong>Start:</strong> {guide.start} · {guide.difficulty}
          </p>
        </div>
        <img src={armory[guide.id].art} alt="" width="420" height="280" />
      </header>

      {guide.warning && (
        <GuideCallout label="Important" tone="warning" className="de-bow-warning">
          {guide.warning}
        </GuideCallout>
      )}

      <section className="de-bow-sheet">
        <div className="de-bow-sheet__heading">
          <h2>{guide.id === 'base' ? 'Dragon locations' : 'Upgrade Route'}</h2>
        </div>

        <ol className="de-bow-steps">
          {guide.steps.map((step, index) => (
            <li key={`${guide.id}-${step.title}`}>
              <span className="de-bow-step-number">{index + 1}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.detail}</p>
                {guide.id !== 'base' && index === guide.steps.length - 1 && <p>{altarRule}</p>}
                {step.reference && <BowStepReference reference={step.reference} />}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {guide.tips.length > 0 && (
        <section className="de-bow-notes">
          <h2>Quick Notes</h2>
          <ul>
            {guide.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </section>
      )}

      <details className="de-bow-video-reference">
        <summary>Need to see the shot? Open video reference</summary>
        <div className="de-bow-video">
          <iframe
            loading="lazy"
            src={embedUrl}
            title={`${guide.shortName} video guide`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <p className="de-bow-credit">
          Video reference by{' '}
          <a href={guide.video.link} target="_blank" rel="noopener noreferrer">
            {guide.video.author}
          </a>
        </p>
      </details>
    </article>
  );
};

export default BowGuide;
