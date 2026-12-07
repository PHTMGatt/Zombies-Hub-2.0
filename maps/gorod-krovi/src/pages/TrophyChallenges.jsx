import React, { useLayoutEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { gorodChallenges, gorodTrophies } from '../data/gorodRun';
import '../styles/TrophyChallenges.css';

const views = [
  { id: 'trophy-list', label: 'Six Trophies' },
  { id: 'challenge-list', label: 'S.O.P.H.I.A. Challenges' },
];

export default function TrophyChallenges() {
  const location = useLocation();
  const navigate = useNavigate();
  const buttonRefs = useRef([]);
  const origin = new URLSearchParams(location.search).get('from');
  const routeView = location.hash === '#challenge-list' || (!location.hash && origin === 'challenges') ? 1 : 0;

  const [active, setActive] = useState(routeView);
  useLayoutEffect(() => setActive(routeView), [routeView]);

  const select = (index) => {
    if (active === index) return;
    setActive(index);
    navigate(
      { pathname: location.pathname, search: location.search, hash: views[index].id },
      { state: { inPlaceSelection: true }, preventScrollReset: true },
    );
  };
  const move = (event) => {
    const keys = { ArrowLeft: 1 - active, ArrowRight: 1 - active, Home: 0, End: 1 };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const index = keys[event.key];
    select(index);
    buttonRefs.current[index]?.focus();
  };

  return (
    <div className="gorod-trophies-page gk-paper">
      <header className="gk-sheet-head">
        <p className="gk-label">Dragon Command · Challenge Board</p>
        <h2 className="zh-guide-title">Trophies + S.O.P.H.I.A. Challenges</h2>
      </header>
      <div className="gorod-reference-toggle" role="tablist" aria-label="Gorod Krovi reference type" onKeyDown={move}>
        {views.map((view, index) => (
          <button type="button" key={view.id} ref={element => { buttonRefs.current[index] = element; }}
            role="tab" id={'tab-' + view.id} aria-selected={active === index} aria-controls={view.id}
            tabIndex={active === index ? 0 : -1} onClick={() => select(index)}>{view.label}</button>
        ))}
      </div>
      <section role="tabpanel" id="trophy-list" aria-labelledby="tab-trophy-list" hidden={active !== 0}>
        <p className="gk-board-rule">After KRONOS, gather the full set and place the trophies into the Dragon Command challenge board.</p>
        <ol className="gk-board-list">
          {gorodTrophies.map((trophy, i) => (
            <li key={trophy.location}><span aria-hidden="true" className="gk-socket">{String(i+1).padStart(2, '0')}</span><div>
              <h3>{trophy.location}</h3><p>{trophy.method}</p>
            </div></li>
          ))}
        </ol>
      </section>
      <section role="tabpanel" id="challenge-list" aria-labelledby="tab-challenge-list" hidden={active !== 1}>
        <p className="gk-board-rule">The first five challenge types can appear in a different order. The Group 935 keycard lockdown always comes last after those five are complete.</p>
        <ul className="gk-board-list is-challenges">
          {gorodChallenges.map(challenge => (
            <li key={challenge.title}><div>
              <h3>{challenge.title}</h3>
              <p>{challenge.objective}</p>
              {challenge.rules.map(rule => <p className="gk-board-rule-line" key={rule}>{rule}</p>)}
              {!challenge.tip.includes('always comes last') && <p className="gk-board-tip">{challenge.tip}</p>}
            </div></li>
          ))}
        </ul>
      </section>
    </div>
  );
}
