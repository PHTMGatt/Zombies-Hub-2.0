import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { kinoReelRooms, kinoSteps } from '../data/sideEE/Kino';
import useHashLanding from '../../../../shared/guide/useHashLanding';

const [reels, radios] = kinoSteps;
const reelTasks = reels.tasks.slice(0, 3);
const sharedRadios = radios.tasks.filter(task => task.id !== 'monty');
const monty = radios.tasks.find(task => task.id === 'monty');

function readReels(storageKey) {
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey));
    return new Set(reelTasks.filter(task => Array.isArray(saved) && saved.includes(task.id)).map(task => task.id));
  } catch {
    return new Set();
  }
}

export default function KinoProjection({ game }) {
  const { search } = useLocation();
  const chronicles = game === 'Black Ops 3';
  const original = game === 'Black Ops 1';
  const storageKey = chronicles ? 'zh-kino-reels-bo3' : 'zh-kino-reels';
  useHashLanding(['reels', 'radios']);
  const [found, setFound] = useState(() => readReels(storageKey));
  function toggle(id) {
    const next = new Set(found);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setFound(next);
    try { sessionStorage.setItem(storageKey, JSON.stringify([...next])); } catch { /* Session-only controls remain usable. */ }
  }

  return (
    <div className="kino-desk">
      <div className="kino-program">
        <p>{chronicles ? 'Black Ops 3 · Zombies Chronicles' : original ? 'Black Ops 1' : 'Black Ops 1 and Black Ops 3'} · Side Easter Eggs</p>
        <nav aria-label="Kino side secrets"><Link to={{ search, hash: '#reels' }}>Film reels</Link><Link to={{ search, hash: '#radios' }}>Hidden radios</Link></nav>
      </div>
      <section id="reels" aria-labelledby="kino-reels">
        <header><h2 id="kino-reels">{reels.title}</h2><span aria-live="polite">{found.size} / 3</span></header>
        <p>{reels.goal}</p>
        <div className="kino-reels" role="group" aria-label="Collected reels">
          {reelTasks.map(task => <button type="button" key={task.id} aria-pressed={found.has(task.id)} onClick={() => toggle(task.id)}>
            <i aria-hidden="true" />{task.label}
          </button>)}
        </div>
        <h3>Teleport rooms</h3>
        <dl className="kino-rooms">{kinoReelRooms.map(({ k, v }) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <p className="kino-cooldown">{reels.problems[0]}</p>
        <dl className="kino-playback">{reels.tasks.slice(3).map(task => <div key={task.id}><dt>{task.label}</dt><dd>{task.hint}</dd></div>)}</dl>
      </section>
      <aside id="radios" aria-labelledby="kino-radios">
        <h2 id="kino-radios">{chronicles ? 'Three hidden radios' : radios.title}</h2>
        <p>{original ? radios.goal : 'Shoot the chandelier and tower radios, or hit each with an explosive.'}</p>
        <dl className="kino-radio-locations">{sharedRadios.map(task => <div key={task.id}><dt>{task.label}</dt><dd>{task.hint}</dd></div>)}</dl>
        {!original && <>
          <h3>{monty.label}</h3>
          <p>{monty.hint}</p>
        </>}
      </aside>
    </div>
  );
}
