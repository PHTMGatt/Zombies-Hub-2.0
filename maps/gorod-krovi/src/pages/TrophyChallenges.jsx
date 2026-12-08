import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { FiCheck, FiRotateCcw } from 'react-icons/fi';
import ZoomImage from '../../../../shared/ui/ZoomImage';
import RouteTabs from '../components/RouteTabs';
import useRunList from '../components/useRunList';
import { gorodChallenges, gorodTrophies } from '../data/gorodRun';
import valkyrie from '../assets/gk-valkryie-drone-trophy.webp';
import gersh from '../assets/gk-gersh-trophy.webp';
import bomb from '../assets/gk-bomb-trophy.webp';
import mangler from '../assets/gk-mangler-trophy.webp';
import group from '../assets/gk-group-935-trophy.webp';
import groph from '../assets/gk-groph-pod-trophy.webp';
import orb from '../assets/gk-gersh-challenge.webp';
import terminal from '../assets/gk-armory-bomb.webp';
import escort from '../assets/gk-mangler-challenge.webp';
import drone from '../assets/gk-valkyrie-drone-challenge.webp';
import moduleDrop from '../assets/gk-groph-pod-challenge.webp';
import download from '../assets/gk-information-download.webp';
import '../styles/TrophyChallenges.css';

const views = [{ id: 'trophy-list', label: 'Six Trophies' }, { id: 'challenge-list', label: 'S.O.P.H.I.A. Challenges' }];
const specimens = [
  { name: 'Valkyrie drone', image: valkyrie, alt: 'Shield blast hitting the pipe at Double Tap' },
  { name: 'Gersh', image: gersh, alt: 'The trophy on the raised hand of the Dragon Command statue' },
  { name: 'Nuke', image: bomb, alt: 'Marked puddle outside Supply Depot for the Dragon Strike' },
  { name: 'Mangler', image: mangler, alt: 'Mangler trophy exposed by the Supply Depot laser trap' },
  { name: 'Group 935', image: group, alt: 'Red sewer light on the ride out of the Hatchery' },
  { name: 'Groph pod', image: groph, alt: 'Locked trophy safe in the Operations Bunker' },
];
const challengePhotos = [
  [orb, 'Gersh orb during the Dragon Command challenge'],
  [terminal, 'Location of the Armory bomb terminal'],
  [escort, 'Mangler during the escort challenge'],
  [drone, 'The injured Valkyrie during its escort'],
  [moduleDrop, 'Groph module during the drop challenge'],
  [download, 'The keycard download terminal at the Hatchery'],
];
const trophyNames = specimens.map(item => item.name);
const challengeNames = gorodChallenges.map(item => item.title);
const bombStations = ['Dragon Command', 'Infirmary', 'Armory', 'Tank Factory', 'Supply Depot', 'Department Store'];

function BombRecorder() {
  const [order, save] = useRunList('zh-gorod-bomb-order', bombStations);
  return <section className="gk-bomb-recorder">
    <h4>Record the slow flash order</h4>
    <div className="gk-bomb-options">{bombStations.map(name => <button type="button" className="gk-action" key={name}
      disabled={order.includes(name)} onClick={() => save([...order, name])}>{name}</button>)}</div>
    <ol aria-label="Recorded terminal sequence" aria-live="polite">
      {Array.from({length: 6},(_,i) => <li key={i}><b>{i+1}</b>{order[i] || '—'}</li>)}
    </ol>
    <div className="gk-bomb-options">
      <button type="button" disabled={!order.length} className="gk-action" onClick={() => save(order.slice(0,-1))}>Undo last</button>
      <button type="button" disabled={!order.length} className="gk-action" onClick={() => save([])}>Clear sequence</button>
    </div>
  </section>;
}

function TrophyBoard() {
  const [collected, save] = useRunList('zh-gorod-trophy-collection', trophyNames);
  return <>
    <div className="gk-board-intro">
      <p>After KRONOS, collect all six silver trophies and place them into the Dragon Command challenge board.</p>
      <div className="gk-count"><strong aria-live="polite">{collected.length} / 6 collected</strong><div className="gk-meter" aria-hidden="true">{trophyNames.map(name => <span className={collected.includes(name) ? 'is-on' : ''} key={name} />)}</div></div>
    </div>
    <ul className="gk-specimens">{gorodTrophies.map((item,i) => {
      const { name, image, alt } = specimens[i];
      const done = collected.includes(name);
      return <li key={name} className={done ? 'is-collected' : ''}>
        <ZoomImage src={image} alt={alt} width={850} height={500} />
        <div className="gk-specimen-copy"><p className="gk-label">{item.location}</p><h3>{name}</h3><p>{item.method}</p></div>
        <button type="button" className="gk-collect" aria-pressed={done} aria-label={'Collected ' + name + ' trophy'}
          onClick={() => save(done ? collected.filter(trophy => trophy !== name) : [...collected, name])}><span>{done && <FiCheck aria-hidden="true" />}</span>{done ? 'Collected' : 'Mark collected'}</button>
      </li>;
    })}</ul>
    {collected.length > 0 && <button type="button" className="gk-action gk-reset-board" onClick={() => save([])}><FiRotateCcw aria-hidden="true" />Reset trophies</button>}
  </>;
}

function ChallengeBoard() {
  const [current, setCurrent] = useState(() => {
    try { return Math.max(0, challengeNames.indexOf(window.sessionStorage.getItem('zh-gorod-lit-challenge'))); }
    catch { return 0; }
  });
  function selectChallenge(index) {
    setCurrent(index);
    try { window.sessionStorage.setItem('zh-gorod-lit-challenge', challengeNames[index]); }
    catch { /* The monitor also works without storage. */ }
  }
  const [done, save] = useRunList('zh-gorod-challenges', challengeNames);
  const item = gorodChallenges[current];
  const [image, alt] = challengePhotos[current];
  const complete = done.includes(item.title);
  return <>
    <div className="gk-board-intro"><p>The first five tasks appear in random order. The Group 935 keycard lockdown always comes last. Press the button under the monitor to start each task.</p>
      <div className="gk-count"><strong aria-live="polite">{done.length} / 6 complete</strong><div className="gk-meter" aria-hidden="true">{challengeNames.map(name => <span className={done.includes(name) ? 'is-on' : ''} key={name} />)}</div></div>
    </div>
    <div className="gk-task-monitor">
      <div className="gk-task-selector" role="group" aria-label="Choose the lit challenge">
        {gorodChallenges.map((task,i) => <button type="button" key={task.title} aria-pressed={i === current} onClick={() => selectChallenge(i)}>
          <i aria-hidden="true" /><span>{task.title}</span>{done.includes(task.title) && <FiCheck aria-label="Complete" />}</button>)}
      </div>
      <article className="gk-task-readout"><p className="gk-label">{current === 5 ? 'Final lockdown' : 'Active challenge'}</p><h3>{item.title}</h3>
        <ZoomImage key={item.title} className="gk-figure" src={image} alt={alt} width={850} height={500} />
        <p>{item.objective}</p>
        <ul>{item.rules.map(rule => <li key={rule}>{rule.replace(/^[^:]+: /, '')}</li>)}</ul>
        {current < 5 && current !== 1 && <p className="gk-task-tip">{item.tip}</p>}
        {current === 1 && <BombRecorder />}
        <button type="button" className="gk-action" aria-pressed={complete} onClick={() => save(complete ? done.filter(name => name !== item.title) : [...done,item.title])}>
          {complete && <FiCheck aria-hidden="true" />}{complete ? 'Challenge complete' : 'Mark challenge complete'}</button>
      </article>
    </div>
  </>;
}

export default function TrophyChallenges() {
  const { search } = useLocation();
  const fallback = new URLSearchParams(search).get('from') === 'challenges' ? 1 : 0;
  return <div className="gorod-trophies-page gk-paper">
    <header className="gk-sheet-head"><p className="gk-label">Dragon Command · Steps 07–08</p><h2 className="zh-guide-title">Trophies + S.O.P.H.I.A. Challenges</h2></header>
    <RouteTabs tabs={views} label="Gorod Krovi reference type" fallback={fallback}><TrophyBoard /><ChallengeBoard /></RouteTabs>
  </div>;
}
