import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { kinoReelRooms, kinoSteps } from '../data/sideEE/Kino';
import useHashLanding from '../../../../shared/guide/useHashLanding';

const [reels, radios] = kinoSteps;
const reelTasks = reels.tasks.slice(0, 3);
const storageKey = 'zh-kino-reels';

function readReels() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey));
    return new Set(reelTasks.filter(task => saved?.includes(task.id)).map(task => task.id));
  } catch {
    return new Set();
  }
}

export default function KinoProjection() {
  useHashLanding(['reels', 'radios']);
  const [found, setFound] = useState(readReels);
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
        <p>Black Ops · Side Easter Eggs</p>
        <nav aria-label="Kino side secrets"><Link to="#reels">Film reels</Link><Link to="#radios">Hidden radios</Link></nav>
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
        <h2 id="kino-radios">{radios.title}</h2>
        <p>{radios.goal}</p>
        <dl className="kino-radio-locations">{radios.tasks.map(task => <div key={task.id}><dt>{task.label}</dt><dd>{task.hint}</dd></div>)}</dl>
      </aside>
    </div>
  );
}
