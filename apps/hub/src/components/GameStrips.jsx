import React, { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';

// One collapsible colour strip per game, with Black Ops 3's Zombies Chronicles remasters in a sub-strip
// (Bryen, 2026-12-19: the group strip is the design rule for every hub list and guide).
export const CHRONICLES = 'Zombies Chronicles';
export const eraId = game => game.toLowerCase().replaceAll(' ', '-');
const eraTerm = { 'Black Ops 1': 'bo1', 'Black Ops 2': 'bo2', 'Black Ops 3': 'bo3' };
const plural = (count, one, many = one + 's') => `${count} ${count === 1 ? one : many}`;

export default function GameStrips({ games, items, renderCard, noun = 'release', subNoun = 'remastered map', isChronicles = item => item.dlc === CHRONICLES, gridClassName = 'maps-grid allmaps-art-grid' }) {
  const [closed, setClosed] = useState({});
  const toggle = key => setClosed(now => ({ ...now, [key]: !now[key] }));
  return games.map(game => {
    const section = items.filter(item => item.game === game);
    if (!section.length) return null;
    const id = eraId(game);
    const parts = [
      { key: id, list: section.filter(item => !isChronicles(item)) },
      { key: id + '-chronicles', list: section.filter(isChronicles), title: CHRONICLES },
    ].filter(part => part.list.length);
    return (
      <section className={`game-section maps-era maps-era--${eraTerm[game] ?? 'bo1'}`} id={id} key={game}>
        <header className="maps-strip">
          <h2 className="game-title">{game}</h2>
          <span className="game-count">{plural(section.length, noun)}</span>
          <button type="button" className="maps-fold" aria-expanded={!closed[id]} aria-controls={parts.map(part => part.key + '-list').join(' ')}
            aria-label={(closed[id] ? 'Expand ' : 'Collapse ') + game} onClick={() => toggle(id)}><FiChevronDown aria-hidden="true" /></button>
        </header>
        {parts.map(({ key, list, title }) => (
          <div key={key} id={key + '-list'} hidden={closed[id]} className={title ? 'maps-sub' : undefined}>
            {title && <header className="maps-strip maps-strip--sub">
              <h3 className="game-title">{title}</h3>
              <span className="game-count">{plural(list.length, subNoun)}</span>
              <button type="button" className="maps-fold" aria-expanded={!closed[key]} aria-controls={key + '-grid'}
                aria-label={(closed[key] ? 'Expand ' : 'Collapse ') + title} onClick={() => toggle(key)}><FiChevronDown aria-hidden="true" /></button>
            </header>}
            <div id={key + '-grid'} hidden={Boolean(title && closed[key])}>
              <div className={gridClassName}>{list.map(renderCard)}</div>
            </div>
          </div>
        ))}
      </section>
    );
  });
}
