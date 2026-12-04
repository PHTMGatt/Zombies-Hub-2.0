import React from 'react';
import { Link } from 'react-router-dom';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import BowSigil from '../components/BowSigil';
import Refs from '../components/Refs';
import deGuideSteps from '../data/deGuideSteps';
import stepDetails from '../data/stepDetails';
import '../styles/pages/MainGuide.css';

/*
 * My Brother's Keeper, the Main Guide: twelve steps in egg order, in the egg's three acts (bows and gear, time
 * travel, the Keeper); each act opens with a castle banner carrying its sigil. Each step is a number, a bold name
 * and the one line to do (deGuideSteps.jsx); its glance facts sit beside it on a wide screen and under it on a phone
 * (stepDetails.js). Each <li> keeps id={step.id} (search, achievements and "Back to step N" land on it) and a
 * screen-reader "Step N:" prefix (the shared smoke contract).
 */
const detailsFor = Object.fromEntries(stepDetails.map((detail) => [detail.id, detail]));

// An act starts at its first step and runs to the next act, so every step always renders, in data order.
const ACTS = [
  { from: 'base-bow', id: 'de-act-bows', name: 'Bows and gear', sigil: 'main' },
  { from: 'first-wisps', id: 'de-act-time', name: 'Time travel', sigil: 'time' },
  { from: 'keeper-ritual', id: 'de-act-keeper', name: 'The Keeper', sigil: 'keeper' },
];

const acts = deGuideSteps.reduce((list, step, index) => {
  const act = ACTS.find((entry) => entry.from === step.id);
  if (act || !list.length) list.push({ ...(act ?? { id: 'de-act-0' }), start: index + 1, steps: [] });
  list[list.length - 1].steps.push(step);
  return list;
}, []);

const SIDE_QUESTS = [
  { label: 'Panzer Helmet ↗', url: 'https://www.youtube.com/watch?v=jGSTfe_yc0M' },
  { label: 'Golden Plunger ↗', url: 'https://www.youtube.com/watch?v=00sYn4Bj1hM' },
];

// "Watch this section" + the timestamp it opens at, unless the label already says it.
const videoText = ({ url, label }) => {
  const at = Number(new URL(url).searchParams.get('t')?.replace(/s$/, ''));
  if (!at || /\(\d+:\d\d\)/.test(label)) return label;
  return `${label} (${Math.floor(at / 60)}:${String(at % 60).padStart(2, '0')})`;
};

function Step({ step, number }) {
  const detail = detailsFor[step.id] ?? {};
  const notes = [...(detail.how ?? []), ...(detail.problems ?? [])];
  const refs = detail.refs ?? [];
  return (
    <li className={`flat-guide__step de-step${refs.length ? '' : ' de-step--plain'}`} id={step.id}>
      <span className="de-step__num" aria-hidden="true">{number}</span>
      <div className="de-step__text">
        <h2 className="de-step__title"><span className="flat-guide__sr">Step {number}: </span>{step.title}</h2>
        <p className="flat-guide__line de-step__goal">{step.goal}</p>
        {detail.critical?.map((line) => <p className="de-step__warn" key={line}>{line}</p>)}
        {notes.length > 0 && <ul className="de-step__notes">{notes.map((line) => <li key={line}>{line}</li>)}</ul>}
        {detail.video && (
          <a className="de-step__video" href={detail.video.url} target="_blank" rel="noreferrer">{videoText(detail.video)}</a>
        )}
      </div>
      {refs.length > 0 && <div className="de-step__facts"><Refs refs={refs} stepId={step.id} /></div>}
    </li>
  );
}

export default function MainGuide() {
  useHashFocus();
  return (
    <div className="flat-guide de-guide">
      {acts.map((act) => (
        <div className="de-act" key={act.id}>
          {act.name && (
            <p className="de-act__name" id={act.id}>
              <span className="de-act__banner" aria-hidden="true"><BowSigil bow={act.sigil} className="de-act__sigil" /></span>
              <span>{act.name}</span>
            </p>
          )}
          <ol className="de-steps" start={act.start} aria-labelledby={act.name ? act.id : undefined}>
            {act.steps.map((step, index) => <Step step={step} number={act.start + index} key={step.id} />)}
          </ol>
        </div>
      ))}
      <div className="de-guide__end">
        <CompleteEasterEgg mapId="der-eisendrache" />
        <p className="de-guide__more">
          <Link to="/side-easter-eggs/de">Side Easter Egg video</Link>
          {SIDE_QUESTS.map(({ label, url }) => <a key={url} href={url} target="_blank" rel="noreferrer">{label}</a>)}
        </p>
      </div>
    </div>
  );
}
