import React, { useEffect, useRef, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { IoPlay, IoClose, IoChevronForward, IoChevronBack, IoFlashOutline } from 'react-icons/io5';
import originsSpeedRun, { originsSpeedRunVideo } from '../../../../../shared/data/originsSpeedRun';
import { originsLightningSwitchRoute } from '../../../../../shared/data/originsLightning';

const route = originsSpeedRun.route;
const formatTimestamp = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

// Short labels for the index. The panel always renders every detail from the current route.
const checkpoints = {
  opening: { label: 'Opening generators', switches: ['spawn', 'gen-2'] },
  'wind-cycle': { label: 'Ice & Wind cycle', switches: ['gen-5'] },
  lightning: { label: 'Lightning pieces' },
  'dupe-one': { label: 'Ice & Wind dupe' },
  templars: { label: 'Templars & second dupe' },
  upgrades: { label: 'Staff upgrades' },
  ending: { label: 'Soul boxes' },
  'afd-skip': { label: 'Ascend from Darkness skip' },
};

// Keep the route text intact while bringing round numbers, time windows and soul counts forward.
const timingCue = /(\bround[ -]\d+(?:, \d+ or \d+)?|\b\d+:\d{2}|:45 mark|\b\d+(?:\.\d+|–\d+)? (?:s\b|(?:regular |additional )?zombies|souls|kills)|\b\d+-(?:cycle|soul need))/gi;

function TimingCues({ text }) {
  return text.split(timingCue).map((piece, i) => i % 2 ? <strong key={i}>{piece}</strong> : piece);
}

function CheckpointBriefing({ phase, index, selectCheckpoint, watching, setWatching }) {
  const start = phase.timestamp;
  const end = route.slice(index + 1).find(item => Number.isFinite(item.timestamp))?.timestamp;
  const clipId = `speedrun-clip-${phase.id}`;
  const sourceId = new URL(originsSpeedRunVideo.url).pathname.slice(1);
  const params = new URLSearchParams({ start, autoplay: '1', playsinline: '1', rel: '0' });
  if (Number.isFinite(end)) params.set('end', end);

  return (
    <div className="speedrun-panel__head">
      <div className="speedrun-panel__meta">
        <label className="speedrun-mobile-index">
          <span>Checkpoint</span>
          <select value={index} onChange={e => selectCheckpoint(Number(e.target.value))}>
            {route.map((item, n) => <option key={item.id} value={n}>{String(n + 1).padStart(2, '0')} · {checkpoints[item.id]?.label ?? item.title}</option>)}
          </select>
        </label>
        <span className="speedrun-panel__position">Checkpoint {String(index + 1).padStart(2, '0')} / {String(route.length).padStart(2, '0')}</span>
        {Number.isFinite(start) && <button type="button" aria-expanded={watching} aria-controls={watching ? clipId : undefined}
          onClick={() => setWatching(value => !value)}>
          {watching ? <><IoClose aria-hidden="true" /> Close clip</> : <><IoPlay aria-hidden="true" /> Watch at {formatTimestamp(start)}</>}
        </button>}
      </div>
      <h2 id="speedrun-panel-title">{phase.title}</h2>
      <p className="speedrun-panel__summary">{phase.summary}</p>
      {watching && <figure className="speedrun-clip" id={clipId}>
        <iframe title={`${phase.title} · Freckleston’s Origins walkthrough`}
          src={`https://www.youtube-nocookie.com/embed/${sourceId}?${params}`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin" />
        <figcaption>
          <span>{formatTimestamp(start)}{Number.isFinite(end) && ` – ${formatTimestamp(end)}`}</span>
          <a href={originsSpeedRunVideo.timestampUrl(start)} target="_blank" rel="noreferrer">Open on YouTube ↗</a>
        </figcaption>
      </figure>}
    </div>
  );
}

export default function SpeedRunRoute() {
  const { checkpoint: index, setCheckpoint, checkpointSearch } = useOutletContext();
  const [watching, setWatching] = useState(false);
  const panelRef = useRef(null);
  const previousIndex = useRef(index);
  const walk = useRef(false);
  const phase = route[index];
  const previous = route[index - 1];
  const next = route[index + 1];
  const switches = originsLightningSwitchRoute.filter(item => checkpoints[phase.id]?.switches?.includes(item.id));

  useEffect(() => {
    if (index === previousIndex.current) return;
    previousIndex.current = index;
    const panel = panelRef.current;
    if (!walk.current) return;
    walk.current = false;
    panel.focus({ preventScroll: true });
    const clear = parseFloat(getComputedStyle(panel).scrollMarginTop) || 0;
    if (panel.getBoundingClientRect().top < clear) {
      panel.scrollIntoView({ behavior: 'instant', block: 'start' });
    }
  }, [index]);

  function selectCheckpoint(to) {
    if (to === index) return;
    setWatching(false);
    setCheckpoint(to);
  }

  function step(to) {
    walk.current = true;
    selectCheckpoint(to);
  }

  return (
    <div className="speedrun-route">
      <div className="speedrun-route__grid">
        <nav className="speedrun-rail" aria-label="Origins speed run checkpoints">
          <div className="speedrun-rail__head"><h2>Checkpoints</h2><span>Video time</span></div>
          <ol>
            {route.map((item, n) => (
              <li key={item.id}>
                <button type="button" className={`speedrun-checkpoint${n === index ? ' active' : ''}`}
                  aria-label={`Checkpoint ${n + 1}: ${item.title}`} aria-current={n === index ? 'step' : undefined}
                  onClick={() => selectCheckpoint(n)}>
                  <span className="speedrun-checkpoint__num">{String(n + 1).padStart(2, '0')}</span>
                  <strong>{checkpoints[item.id]?.label ?? item.title}</strong>
                  {Number.isFinite(item.timestamp) && <small>{formatTimestamp(item.timestamp)}</small>}
                </button>
              </li>
            ))}
          </ol>
          <p>First run? Read <Link to={{ pathname: 'prep', search: checkpointSearch }}>Prep &amp; Rules</Link> before you load in.</p>
        </nav>
        <article className="speedrun-panel" ref={panelRef} id={`speedrun-${phase.id}`} tabIndex={-1} aria-labelledby="speedrun-panel-title">
          <CheckpointBriefing phase={phase} index={index} selectCheckpoint={selectCheckpoint}
            watching={watching} setWatching={setWatching} />
          {switches.length > 0 && <div className="speedrun-pass">
            <span><IoFlashOutline aria-hidden="true" /> Switches on this pass</span>
            {switches.map(item => <b key={item.id}>{item.shortLabel} <span role="img" aria-label={item.direction}>{item.arrow}</span> ×{item.turnsFromUntouched}</b>)}
          </div>}
          <ol className="speedrun-panel__steps">
            {phase.details.map(detail => <li key={detail}><span><TimingCues text={detail} /></span></li>)}
          </ol>
          {phase.id === 'lightning' && <Link className="speedrun-callout" to={{ pathname: 'lightning', search: checkpointSearch }}>
            Lightning switches &amp; hildaless first piece →
          </Link>}
          <div className="speedrun-panel__nav">
            <button type="button" aria-label={previous ? `Previous checkpoint: ${previous.title}` : 'Previous checkpoint'} disabled={!previous} onClick={() => step(index - 1)}>
              <IoChevronBack aria-hidden="true" /> Previous
            </button>
            <button type="button" aria-label={next ? `Next checkpoint: ${next.title}` : 'Next checkpoint'} disabled={!next} onClick={() => step(index + 1)}>
              Next checkpoint <IoChevronForward aria-hidden="true" />
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
