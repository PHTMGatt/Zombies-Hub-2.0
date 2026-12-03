import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { checkpoints, useCheckpoint } from './routeData';
import { createSoulBox } from './soulBoxStage';
import './InteractiveLook.css';

/*
 * Interactive 3D: walk around a soul box. Each checkpoint has a ring mark on it, and the current one lights up.
 * The box is a second way to pick a checkpoint. The buttons and text are real HTML and work without it.
 */
function SoulBox({ index, onPick }) {
  const canvas = useRef(null);
  const stage = useRef(null);
  const pick = useRef(onPick);
  const [missing, setMissing] = useState(false);

  useEffect(() => { pick.current = onPick; });
  useEffect(() => {
    const el = canvas.current;
    const leave = () => setMissing(true);
    el.addEventListener('webglcontextlost', leave);
    try {
      stage.current = createSoulBox(el, { index, onPick: (to) => pick.current(to) });
    } catch (error) {
      console.warn('The soul box could not be drawn.', error);
    }
    if (!stage.current) setMissing(true);
    return () => {
      el.removeEventListener('webglcontextlost', leave);
      stage.current?.destroy();
      stage.current = null;
    };
    // Built once. The effect below tells it about every later change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => { stage.current?.show(index); }, [index]);

  return <div className="sb-stage" hidden={missing}><canvas ref={canvas} aria-hidden="true" /></div>;
}

function Items({ label, items }) {
  if (!items.length) return null;
  return (
    <div className="sb-items">
      <strong>{label}</strong>
      <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
    </div>
  );
}

const switchWords = (items) => items.map((item) => `${item.shortLabel} ${item.arrow}`);

export default function InteractiveLook() {
  const { search } = useLocation();
  const { index, go, walk, panelRef, current, previous, next } = useCheckpoint();
  const button = (item, i) => (
    <button type="button" aria-current={i === index ? 'step' : undefined} onClick={() => go(i)}>
      <b>{item.number}</b>
      <span>{item.title}</span>
      {item.time && <small>{item.time}</small>}
    </button>
  );

  return (
    <div className="sb">
      {/* Phones: eight numbers across the top. The full list, with titles and times, is under the steps. */}
      <nav className="sb-strip" aria-label="Checkpoint numbers">
        <ol>{checkpoints.map((item, i) => <li key={item.id}>{button(item, i)}</li>)}</ol>
      </nav>

      <div className="sb-side">
        <SoulBox index={index} onPick={go} />
        <nav className="sb-index" aria-label="Origins speed run checkpoints">
          <p aria-hidden="true">Times are video times</p>
          <ol>{checkpoints.map((item, i) => <li key={item.id}>{button(item, i)}</li>)}</ol>
        </nav>
      </div>

      <article className="sb-brief" ref={panelRef} id={`speedrun-${current.id}`} tabIndex={-1} aria-labelledby="sb-title">
        <header>
          <p className="sb-where">
            <span>Checkpoint {current.number} of {checkpoints.length}</span>
            {current.watch && (
              <a href={current.watch} target="_blank" rel="noreferrer">Watch at {current.time} <span aria-hidden="true">↗</span></a>
            )}
          </p>
          <h2 id="sb-title">{current.title}</h2>
          <p className="sb-summary">{current.summary}</p>
        </header>

        <Items label="Need first" items={current.needs} />

        <ol className="sb-steps">
          {current.steps.map(({ detail, cue, tag, tagLabel }) => (
            <li key={detail} className={tag ? `sb-step--${tag}` : undefined}>
              {cue && <strong>{cue}</strong>}
              {tagLabel && <em>{tagLabel}</em>}
              <p>{detail}</p>
            </li>
          ))}
        </ol>

        <Items label="Lightning switches on this pass" items={switchWords(current.switches)} />
        <Items label="Set before the Lightning piano step" items={switchWords(current.stillToSet)} />
        <Items label="Leave with" items={current.leave} />

        {current.hasLightningPage && (
          <Link className="sb-more" to={{ pathname: 'lightning', search }}>
            <strong>Lightning Switches →</strong>
            <span>Interactive dials for all seven switches, plus the hildaless first-piece route.</span>
          </Link>
        )}

        <div className="sb-turn">
          <button type="button" aria-label={previous ? `Previous checkpoint: ${previous.title}` : 'Previous checkpoint'} disabled={!previous} onClick={() => walk(index - 1)}>
            <small>← Previous</small>
            <span>{previous ? previous.title : 'Start of the run'}</span>
          </button>
          <button type="button" aria-label={next ? `Next checkpoint: ${next.title}` : 'Next checkpoint'} disabled={!next} onClick={() => walk(index + 1)}>
            <small>Next →</small>
            <span>{next ? next.title : 'End of the route'}</span>
          </button>
        </div>
        <p className="sb-hint">First run? Read <Link to={{ pathname: 'prep', search }}>Prep &amp; Rules</Link> before you load in.</p>
      </article>
    </div>
  );
}
