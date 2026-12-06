import React from 'react';
import { Link } from 'react-router-dom';
import { GiBattleMech, GiTrophyCup, GiValve } from 'react-icons/gi';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import { stepLinkHref } from '../../../../shared/guide/stepLinks';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import '../../../../shared/guide/guide.css';
import gorodGuideSteps from '../data/gorodGuideSteps';
import { gorodPrerequisites } from '../data/gorodRun';
import '../styles/MainGuide.css';

/*
 * Love and War main guide: every step in order as bold step + one line, then what you need at a glance
 * (part areas, cylinder colours, the egg sequence, KRONOS, trophy spots, the challenge list). A step that
 * has a tab (Valves, Trophies + Challenges, Boss Fight) links there for its how-to; the rest carry their
 * own short how-to here. Desktop flows the list into two balanced columns.
 */
const TAB_LOOK = {
  valves: { tone: 'valve', Icon: GiValve },
  trophies: { tone: 'silver', Icon: GiTrophyCup },
  boss: { tone: 'amber', Icon: GiBattleMech },
};

const isCode = (items) => items.every((item) => item.length === 1);

function Ref({ entry }) {
  if (entry.type === 'chips') {
    return (
      <div className="gk-ref">
        {entry.label && <p className="gk-ref__label">{entry.label}</p>}
        <ul className="gk-chips">{entry.items.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
    );
  }
  if (entry.type === 'sequence') {
    const code = isCode(entry.items);
    return (
      <div className="gk-ref">
        {entry.label && <p className="gk-ref__label">{entry.label}</p>}
        {code ? (
          <p className="gk-code" aria-label={entry.items.join('')}>
            {entry.items.map((letter, index) => <span key={`${letter}${index}`} aria-hidden="true">{letter}</span>)}
          </p>
        ) : (
          <ol className="gk-seq">{entry.items.map((item) => <li key={item}>{item}</li>)}</ol>
        )}
      </div>
    );
  }
  if (entry.type === 'facts' && entry.ordered) {
    return (
      <div className="gk-ref">
        {entry.label && <p className="gk-ref__label">{entry.label}</p>}
        <ol className="gk-route">
          {entry.items.map((item) => (
            <li key={item.k}><strong>{item.k}</strong>{item.v && <span className="gk-route__detail">{item.v}</span>}</li>
          ))}
        </ol>
      </div>
    );
  }
  if (entry.type === 'facts') {
    return (
      <div className="gk-ref">
        {entry.label && <p className="gk-ref__label">{entry.label}</p>}
        <dl className="gk-facts">
          {entry.items.map((item) => (
            <div key={item.k} className={item.tone ? 'has-tone' : undefined} style={item.tone ? { '--tone': item.tone } : undefined}>
              <dt>{item.k}</dt>
              <dd>{item.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    );
  }
  return null;
}

function Step({ step, number }) {
  const onTab = Boolean(step.tab);
  return (
    <li className="guide-seq__step gk-step" id={step.id}>
      <span className="gk-step__num" aria-hidden="true">{number}</span>
      <div className="gk-step__body">
        <h2 className="gk-step__title"><span className="flat-guide__sr">Step {number}: </span>{step.title}</h2>
        <p className="gk-step__goal">{step.goal}</p>
        {step.critical?.map((line) => <p className="gk-critical" key={line}>{line}</p>)}
        {step.refs?.map((entry, index) => <Ref entry={entry} key={`${entry.type}${index}`} />)}
        {!onTab && step.how?.length > 0 && (
          <ul className="gk-how">{step.how.map((line) => <li key={line}>{line}</li>)}</ul>
        )}
        {!onTab && step.problems?.map((line) => <p className="gk-note" key={line}>{line}</p>)}
        {step.links?.map((link) => {
          const { tone, Icon } = TAB_LOOK[step.tab] ?? TAB_LOOK.valves;
          return (
            <Link
              key={`${link.to}#${link.section ?? ''}`}
              className={`gk-step__link gk-tone--${tone}`}
              to={stepLinkHref(link, step.id)}
              data-step-link={link.section ?? ''}
              aria-label={`${link.label}, step ${number}: ${step.title}`}
            >
              <Icon aria-hidden="true" focusable="false" />
              <span>{link.label}</span>
            </Link>
          );
        })}
      </div>
    </li>
  );
}

export default function MainGuide() {
  useHashFocus();
  return (
    <section className="guide gk-guide gorod-main-guide">
      <ul className="gk-before" aria-label="Before you start">
        {gorodPrerequisites.map((line) => <li key={line}>{line}</li>)}
      </ul>
      <ol className="gk-steps" aria-label="Love and War">
        {gorodGuideSteps.map((step, index) => <Step step={step} number={index + 1} key={step.id} />)}
      </ol>
      <div className="gk-guide__end">
        <CompleteEasterEgg mapId="gorod-krovi" />
        <Link className="gk-guide__video" to="/side-easter-eggs/gk">Side Easter Egg video</Link>
      </div>
    </section>
  );
}
