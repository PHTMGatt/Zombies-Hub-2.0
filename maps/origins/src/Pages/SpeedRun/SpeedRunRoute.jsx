import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import originsSpeedRun, { originsSpeedRunVideo } from '../../../../../shared/data/originsSpeedRun';
import { originsLightningSwitchRoute } from '../../../../../shared/data/originsLightning';
import { checkpointPlan, TAGS, UNPINNED_SWITCHES } from './routePlan';

const route = originsSpeedRun.route;

const formatTimestamp = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

const findSwitches = (ids) => originsLightningSwitchRoute.filter((item) => ids.includes(item.id));

/*
 * The light on each checkpoint card: the colours of the staffs its own title or summary names
 * (Ice blue, Wind yellow, Lightning purple, Fire red). Checkpoints that name no staff are snow white.
 * Colour only: it adds no fact and changes no order.
 */
const ICE = '#7cc9ff';
const WIND = '#f2d64b';
const LIGHTNING = '#b99cff';
const FIRE = '#ff6a3d';
const SNOW = '#e3eef6';
const LIGHT = {
  opening: [SNOW],
  'wind-cycle': [ICE, WIND],
  lightning: [LIGHTNING],
  'dupe-one': [ICE, WIND],
  templars: [FIRE, LIGHTNING],
  upgrades: [FIRE, LIGHTNING, ICE, WIND],
  ending: [SNOW],
  'afd-skip': [FIRE, ICE],
};
const lightOf = (id) => {
  const colours = LIGHT[id] ?? [SNOW];
  return { '--c1': colours[0], '--glow': `linear-gradient(90deg, ${[...colours, ...(colours.length === 1 ? colours : [])].join(', ')})` };
};

function Chips({ label, items, tone }) {
  if (!items?.length) return null;
  return (
    <div className={`speedrun-need${tone ? ` speedrun-need--${tone}` : ''}`}>
      <strong>{label}</strong>
      <ul>
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
}

function SwitchRow({ label, items }) {
  if (!items.length) return null;
  return (
    <div className="speedrun-switches">
      <strong>{label}</strong>
      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.shortLabel} <b>{item.arrow}</b></li>
        ))}
      </ul>
    </div>
  );
}

export default function SpeedRunRoute() {
  const [index, setIndex] = useState(0);
  const railRef = useRef(null);
  const panelRef = useRef(null);
  const shown = useRef(0);
  const walked = useRef(false);

  const phase = route[index];
  const plan = checkpointPlan[phase.id];
  const previous = route[index - 1];
  const next = route[index + 1];
  const pinned = findSwitches(plan?.switches ?? []);
  const unpinned = plan?.unpinned ? findSwitches(UNPINNED_SWITCHES) : [];
  const hasKit = Boolean(plan?.needs?.length || plan?.leave?.length || pinned.length || unpinned.length);

  const go = (to) => setIndex(to);
  // Previous / Next move focus to the new checkpoint: a screen reader hears its title, and focus never
  // drops to the page when the button it was on turns disabled at the first or last checkpoint.
  const walk = (to) => {
    walked.current = true;
    go(to);
  };

  useEffect(() => {
    // Only when the checkpoint really changed (not on first load, and not on a repeated effect run).
    if (shown.current === index) return;
    shown.current = index;
    const panel = panelRef.current;
    if (walked.current) {
      walked.current = false;
      panel?.focus({ preventScroll: true });
    }

    // Upright phones: the checkpoint opens in place under its row, and the one that was open folds away,
    // so the page moves. Bring the picked row back to the top of the screen if it ended up off it.
    const rail = railRef.current;
    const active = rail?.querySelector('.speedrun-checkpoint.active');
    if (rail && active && getComputedStyle(rail).display === 'contents') {
      const top = active.getBoundingClientRect().top;
      const pinned = parseFloat(getComputedStyle(active).scrollMarginTop) || 0;
      if (top < pinned || top > window.innerHeight * 0.5) {
        const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        active.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
        return;
      }
    }

    // After Previous/Next from the bottom of a long checkpoint, bring its start back into view, clear of
    // the pinned hub bar (its scroll-margin-top).
    const clear = panel ? parseFloat(getComputedStyle(panel).scrollMarginTop) || 0 : 0;
    if (panel && panel.getBoundingClientRect().top < clear) {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      panel.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
  }, [index]);

  return (
    // --i is the current checkpoint. Wide screens: the list on the left, its briefing on the right. Upright
    // phones: one line, and the briefing opens in place under its own row (SpeedRun.css orders it by --i).
    <div className="speedrun-route" style={{ '--i': index, ...lightOf(phase.id) }}>
      {/* The checkpoint's record, half out from behind the panel: Origins' staff records, in the staff colours. */}
      <div key={phase.id} className="speedrun-disc" aria-hidden="true"><span>{index + 1}</span></div>
      <div className="speedrun-route__grid">
      <nav className="speedrun-rail" aria-label="Origins speed run checkpoints">
        {/* The times are places in the walkthrough video, not target run times. */}
        <div className="speedrun-rail__head" aria-hidden="true">
          <span>Checkpoint</span>
          <span>Video time</span>
        </div>
        <ol ref={railRef}>
          {route.map((item, itemIndex) => (
            <li key={item.id} style={{ '--o': itemIndex, ...lightOf(item.id) }}>
              <button
                type="button"
                className={`speedrun-checkpoint${itemIndex === index ? ' active' : ''}${itemIndex < index ? ' past' : ''}`}
                aria-current={itemIndex === index ? 'step' : undefined}
                onClick={() => go(itemIndex)}
              >
                <span className="speedrun-checkpoint__num">{itemIndex + 1}</span>
                <span className="speedrun-checkpoint__copy">
                  <strong>{item.title}</strong>
                  {Number.isFinite(item.timestamp) && <small>{formatTimestamp(item.timestamp)}</small>}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </nav>

        <article className="speedrun-panel" ref={panelRef} id={`speedrun-${phase.id}`} tabIndex={-1} aria-labelledby="speedrun-panel-title">
          {/* Keyed by checkpoint, so each one arrives as a new briefing. */}
          <div key={phase.id} className="speedrun-panel__card">
            <div className="speedrun-panel__top" data-n={String(index + 1).padStart(2, '0')}>
              <div className="speedrun-panel__meta">
                <span>Checkpoint {index + 1} of {route.length}</span>
                {Number.isFinite(phase.timestamp) && (
                  <a href={originsSpeedRunVideo.timestampUrl(phase.timestamp)} target="_blank" rel="noreferrer">
                    Watch at {formatTimestamp(phase.timestamp)} <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>

              <h2 id="speedrun-panel-title">{phase.title}</h2>
              <p className="speedrun-panel__summary">{phase.summary}</p>
            </div>

            <div className={`speedrun-panel__body${hasKit ? '' : ' speedrun-panel__body--solo'}`}>
              <Chips label="Need first" items={plan?.needs} />

              <ol className="speedrun-panel__steps">
                {phase.details.map((detail, detailIndex) => {
                  const step = plan?.steps[detailIndex];
                  return (
                    <li key={detail} className={step?.tag ? `speedrun-step--${step.tag}` : undefined}>
                      {step && (
                        <div className="speedrun-step__head">
                          <strong>{step.cue}</strong>
                          {step.tag && <em>{TAGS[step.tag]}</em>}
                        </div>
                      )}
                      <p>{detail}</p>
                    </li>
                  );
                })}
              </ol>

              {(pinned.length > 0 || unpinned.length > 0 || plan?.leave?.length > 0) && (
                <div className="speedrun-panel__after">
                  <SwitchRow label="Lightning switches on this pass" items={pinned} />
                  <SwitchRow label="Set before the Lightning piano step" items={unpinned} />
                  <Chips label="Leave with" items={plan?.leave} tone="leave" />
                </div>
              )}
            </div>

            {phase.id === 'lightning' && (
              <Link className="speedrun-callout" to="lightning">
                <strong>Lightning Switches →</strong>
                <span>Interactive dials for all seven switches, plus the hildaless first-piece route.</span>
              </Link>
            )}

            <div className="speedrun-panel__nav">
              <button type="button" aria-label={previous ? `Previous checkpoint: ${previous.title}` : 'Previous checkpoint'} disabled={!previous} onClick={() => walk(index - 1)}>
                <small>← Previous</small>
                <span>{previous ? previous.title : 'Start of the run'}</span>
              </button>
              <button type="button" aria-label={next ? `Next checkpoint: ${next.title}` : 'Next checkpoint'} disabled={!next} onClick={() => walk(index + 1)}>
                <small>Next →</small>
                <span>{next ? next.title : 'End of the route'}</span>
              </button>
            </div>
          </div>
        </article>
      </div>

      <p className="speedrun-hint">
        First run? Read <Link to="prep">Prep &amp; Rules</Link> before you load in.
      </p>
    </div>
  );
}
