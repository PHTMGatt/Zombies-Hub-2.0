import React from 'react';
import BowSigil from '../components/BowSigil';
import { Ref } from '../components/Refs';
import { bowGuides, type BowId, type BowRef } from '../data/bowGuides';
import '../styles/pages/BowPage.css';

/*
 * One bow quest (Storm, Fire, Wolf or Void): where it starts, the steps in Bryen's short style (bold name + the
 * action, the quantity, the weapon if it matters), the reference lists those steps point to, a tip, one video.
 * The page wears that bow's code colour: its sigil hangs in a banner of that colour (like its tab), which keeps
 * Storm (bolt) and Wolf (howl) apart.
 */
const asRef = (ref: BowRef) => (ref.kind === 'pairs'
  ? { type: 'facts', label: ref.label, items: ref.items.map((item) => ({ k: (item as readonly [string, string])[0], v: (item as readonly [string, string])[1] })) }
  : { type: ref.kind === 'order' ? 'sequence' : 'list', label: ref.label, items: ref.items });

const watchUrl = (id: string, start: number) => `https://www.youtube.com/watch?v=${id}${start ? `&t=${start}s` : ''}`;

const BowPage: React.FC<{ bow: BowId }> = ({ bow }) => {
  const guide = bowGuides[bow];
  return (
    <article className={`de-bow de-bow--${guide.id}`} style={{ '--bow': guide.tone } as React.CSSProperties}>
      <div className="de-bow__head">
        <span className="de-bow__banner" aria-hidden="true"><BowSigil bow={guide.id} className="de-bow__sigil" /></span>
        <div className="de-bow__names">
          <h2 className="de-bow__title">{guide.shortName}</h2>
          <p className="de-bow__keeper" lang="und">{guide.name}</p>
        </div>
        <dl className="de-bow__facts">
          <div><dt>Start</dt><dd>{guide.start}</dd></div>
          <div><dt>Difficulty</dt><dd>{guide.difficulty}</dd></div>
          {guide.facts?.map((fact) => <div key={fact.k}><dt>{fact.k}</dt><dd>{fact.v}</dd></div>)}
        </dl>
      </div>

      <div className="de-bow__body">
        <ol className="de-bow__steps">
          {guide.steps.map((step, index) => (
            <li key={step.title}>
              <span className="de-bow__num" aria-hidden="true">{index + 1}</span>
              <div>
                <h3>{step.title}</h3>
                {step.detail && <p>{step.detail}</p>}
              </div>
            </li>
          ))}
        </ol>
        <div className="de-bow__refs">
          {guide.refs.map((ref) => <Ref refItem={asRef(ref)} stepId={undefined} key={ref.label} />)}
          {guide.tips.length > 0 && (
            <ul className="de-bow__tips">{guide.tips.map((tip) => <li key={tip}>{tip}</li>)}</ul>
          )}
          <a className="de-bow__video" href={watchUrl(guide.video.id, guide.video.start)} target="_blank" rel="noreferrer">
            Video guide by {guide.video.author}
          </a>
        </div>
      </div>
    </article>
  );
};

export default BowPage;
