import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FiCheck, FiRotateCcw } from 'react-icons/fi';
import ZoomImage from '../components/ZoomImage';
import RouteTabs from '../components/RouteTabs';
import useRunList from '../components/useRunList';
import { read, write } from '../../../../shared/storage';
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
const bombLandmarks = {
  'Dragon Command': 'Left side of the balcony.',
  Infirmary: 'On the brick column.',
  Armory: 'Bottom floor, by the Wunderfizz.',
  'Tank Factory': 'Top room, by the GobbleGum machine.',
  'Supply Depot': 'Beside the wall map.',
  'Department Store': 'First floor, behind the stairs.',
};
const bombStations = Object.keys(bombLandmarks);
const attemptKey = 'zh-gorod-bomb-attempt';

function validAttempt(saved) {
  const list = Array.isArray(saved?.order) ? saved.order : [];
  const order = [...new Set(list.filter(station => bombStations.includes(station)))];
  const complete = order.length === bombStations.length && list.length === order.length;
  const defused = complete && Number.isInteger(saved.defused) && saved.defused >= 0 && saved.defused <= order.length
    ? saved.defused : 0;
  return { order, defused };
}

function readLegacyItem(key) {
  try { return JSON.parse(window.sessionStorage.getItem(key)); } catch { return null; }
}

function readAttempt() {
  const saved = read(attemptKey, undefined);
  if (saved !== undefined) return validAttempt(saved);
  const order = readLegacyItem('zh-gorod-bomb-order');
  const cursor = readLegacyItem('zh-gorod-bomb-defuses');
  const matching = Array.isArray(order) && cursor?.sequence === order.join('|');
  return validAttempt({ order, defused: matching ? cursor.count : 0 });
}

function BombRecorder() {
  const [attempt, setAttempt] = useState(readAttempt);
  const [clearedAttempt, setClearedAttempt] = useState(null);
  const { order, defused } = attempt;
  const next = order[defused];
  const ready = order.length === bombStations.length;
  const heading = useRef(null);
  const focusHeading = useRef(false);
  useEffect(() => {
    // Import an older open tab on first visit. Even an explicitly cleared durable attempt wins.
    const current = readAttempt();
    if (current.order.length && read(attemptKey, undefined) === undefined) write(attemptKey, current);
    setAttempt(current);
    const sync = event => {
      if (event.key === null || event.key === attemptKey) {
        setClearedAttempt(null);
        setAttempt(readAttempt());
      }
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);
  useEffect(() => {
    if (focusHeading.current) {
      heading.current?.focus({ preventScroll: true });
      focusHeading.current = false;
    }
  }, [order.length, defused]);

  function saveAttempt(nextOrder, nextCount, rememberClear = false) {
    const latest = readAttempt();
    // A tap still showing the old terminal must not advance another tab’s newer route.
    if (latest.defused !== defused || latest.order.join('|') !== order.join('|')) {
      setClearedAttempt(null);
      setAttempt(latest);
      return;
    }
    if (ready !== (nextOrder.length === bombStations.length) || nextCount === bombStations.length) focusHeading.current = true;
    const updated = { order: nextOrder, defused: nextCount };
    write(attemptKey, updated);
    setClearedAttempt(rememberClear ? latest : null);
    setAttempt(updated);
  }
  function changeOrder(newOrder) {
    saveAttempt(newOrder, 0);
  }

  return <section className="gk-bomb-recorder" aria-label="Bomb sequence field notes">
    <div className="gk-bomb-callout" aria-live="polite" aria-atomic="true">
      <h4 ref={heading} tabIndex={-1}>{ready ? (next ? next : 'All six terminals defused') : 'Record the slow flash order'}</h4>
      {ready && next && <p><strong>Terminal {defused + 1} of 6</strong> · {bombLandmarks[next]}</p>}
      {ready && !next && <p>Return to the Dragon Command board for the next challenge.</p>}
    </div>
    {next === 'Armory' && ready && <details className="gk-bomb-photo"><summary>Armory terminal photo</summary>
      <ZoomImage className="gk-figure" src={terminal} alt={challengePhotos[1][1]} width={850} height={500} />
    </details>}
    {ready && next && <button type="button" className="gk-action gk-bomb-mark"
      aria-label={`Mark ${next} defused`} onClick={() => saveAttempt(order, defused + 1)}>Mark defused</button>}
    {!ready && <div className="gk-bomb-options gk-bomb-stations" role="group" aria-label="Slow flash locations">{bombStations.map(name =>
      <button type="button" className="gk-action" key={name} disabled={order.includes(name)}
        onClick={() => changeOrder([...order, name])}>{name}</button>)}</div>}
    <ol aria-label="Recorded terminal sequence" aria-live={ready ? 'off' : 'polite'}>
      {bombStations.map((_, i) => <li key={i} aria-current={ready && defused === i ? 'step' : undefined}>
        <b>{i + 1}</b><span>{order[i] || '—'}</span>{i < defused && <FiCheck role="img" aria-label="Defused" />}
      </li>)}
    </ol>
    <div className="gk-bomb-options">
      {clearedAttempt
        ? <button type="button" className="gk-action" onClick={() => saveAttempt(clearedAttempt.order, clearedAttempt.defused)}>Undo clear</button>
        : defused > 0
        ? <button type="button" className="gk-action" onClick={() => saveAttempt(order, defused - 1)}>Undo defuse</button>
        : <button type="button" disabled={!order.length} className="gk-action" onClick={() => changeOrder(order.slice(0,-1))}>Undo last flash</button>}
      <button type="button" disabled={!order.length} className="gk-action" onClick={() => saveAttempt([], 0, true)}>Clear sequence</button>
    </div>

  </section>;
}

function TrophyBoard() {
  const [collected, save] = useRunList('zh-gorod-trophy-collection', trophyNames);
  return <>
    <div className="gk-board-intro">
      <p>Collect trophies as you go. After KRONOS, place all six on the Dragon Command board and press the button below the monitor.</p>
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

function ChallengeBoard({ requested }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [saved, setSaved] = useState(() => {
    try { return challengeNames.indexOf(window.sessionStorage.getItem('zh-gorod-lit-challenge')); }
    catch { return -1; }
  });
  const current = requested >= 0 ? requested : saved;
  useEffect(() => {
    if (requested < 0 || location.hash === '#trophy-list') return;
    setSaved(requested);
    try { window.sessionStorage.setItem('zh-gorod-lit-challenge', challengeNames[requested]); }
    catch { /* Keep the current challenge in memory when storage is unavailable. */ }
  }, [requested, location.hash]);

  function selectChallenge(index) {
    const params = new URLSearchParams(location.search);
    params.set('challenge', gorodChallenges[index].id);
    navigate({ pathname: location.pathname, search: params.toString(), hash: 'challenge-list' },
      { replace: true, preventScrollReset: true, state: { ...location.state, inPlaceSelection: true } });
  }
  const [done, save] = useRunList('zh-gorod-challenges', challengeNames);
  const item = gorodChallenges[current];
  const [image, alt] = challengePhotos[current] ?? [];
  const complete = done.includes(item?.title);
  return <>
    <div className="gk-board-intro"><p>The first five tasks appear in random order. The Group 935 keycard lockdown always comes last. Press the button under the monitor to start each task.</p>
      <div className="gk-count"><strong aria-live="polite">{done.length} / 6 complete</strong><div className="gk-meter" aria-hidden="true">{challengeNames.map(name => <span className={done.includes(name) ? 'is-on' : ''} key={name} />)}</div></div>
    </div>
    <div className={item ? 'gk-task-monitor' : 'gk-task-picker'}>
      {!item && <h3 className="gk-label">Which trophy is lit?</h3>}
      <div className="gk-task-selector" role="group" aria-label="Choose the lit challenge">
        {gorodChallenges.map((task,i) => <button type="button" key={task.title} aria-pressed={i === current} onClick={() => selectChallenge(i)}>
          <i aria-hidden="true" /><span>{task.title}</span>{done.includes(task.title) && <FiCheck aria-label="Complete" />}</button>)}
      </div>
      {item && <article className="gk-task-readout"><p className="gk-label">{current === 5 ? 'Final lockdown' : 'Selected challenge'}</p><h3>{item.title}</h3>
        <p>{item.objective}</p>
        {current === 1 ? <BombRecorder />
          : <ZoomImage key={item.title} className="gk-figure" src={image} alt={alt} width={850} height={500} />}
        <ul>{item.rules.map(rule => <li key={rule}>{rule}</li>)}</ul>
        {current < 5 && current !== 1 && <p className="gk-task-tip">{item.tip}</p>}
        <button type="button" className="gk-action" aria-pressed={complete} onClick={() => save(complete ? done.filter(name => name !== item.title) : [...done,item.title])}>
          {complete && <FiCheck aria-hidden="true" />}{complete ? 'Challenge complete' : 'Mark challenge complete'}</button>
      </article>}
    </div>
  </>;
}

export default function TrophyChallenges() {
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const requested = gorodChallenges.findIndex(task => task.id === params.get('challenge'));
  const fallback = requested >= 0 || params.get('from') === 'challenges' ? 1 : 0;
  return <div className="gorod-trophies-page gk-paper">
    <header className="gk-sheet-head"><p className="gk-label">Dragon Command · Steps 07–08</p><h2 className="zh-guide-title">Trophies + S.O.P.H.I.A. Challenges</h2></header>
    <RouteTabs tabs={views} label="Gorod Krovi reference type" fallback={fallback}><TrophyBoard /><ChallengeBoard requested={requested} /></RouteTabs>
  </div>;
}
