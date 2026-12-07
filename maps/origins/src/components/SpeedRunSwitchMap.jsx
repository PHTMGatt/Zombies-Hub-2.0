import React, { useEffect, useState } from 'react';
import { IoShuffleOutline, IoVolumeMediumOutline, IoVolumeMuteOutline } from 'react-icons/io5';
import SwitchDial, { DIRECTION_ANGLE, gameStartAngle, isSet } from './SwitchDial';
import switchMap from '../assets/images/speedrun_switch_map.webp';
import { playSet, playTurn } from './switchSounds';
import { originsLightningSwitchRoute as switches } from '../../../../shared/data/originsLightning';
import { read, write } from '../../../../shared/storage';
import '../Styles/ComponentStyles/SwitchBoard.css';

// Centers of the dials on Bryen’s 1536 × 1152 map.
const SPOTS = {
  spawn: [457, 561], 'gen-2': [564, 784], 'gen-5': [1111, 789], 'gen-4': [511, 247],
  'church-basement': [1320, 518], 'church-upstairs': [1231, 258], excavation: [837, 562],
};
const KEY = 'zh-origins-speedrun-practice-angles';
const DIRECTIONS = ['right', 'down', 'left', 'up'];
const quarterTurns = degrees => ((degrees / 90) % 4 + 4) % 4;
const currentDirection = angle => DIRECTIONS[quarterTurns(angle)];
const matchStart = () => Object.fromEntries(switches.map(item => [item.id, gameStartAngle(item)]));
const shuffle = () => Object.fromEntries(switches.map(item => [
  item.id, DIRECTION_ANGLE[item.direction] - 90 * (1 + Math.floor(Math.random() * 3)),
]));
function initialAngles() {
  const saved = read(KEY, null);
  const valid = saved && switches.every(item => Number.isSafeInteger(saved[item.id]) && saved[item.id] % 90 === 0);
  return valid ? saved : shuffle();
}

export default function SpeedRunSwitchMap() {
  const [angles, setAngles] = useState(initialAngles);
  const [sound, setSound] = useState(true);
  const [inspected, setInspected] = useState(null);
  const turnsLeft = inspected ? quarterTurns(DIRECTION_ANGLE[inspected.direction] - angles[inspected.id]) : 0;
  const setCount = switches.filter(item => isSet(item, angles[item.id])).length;
  useEffect(() => { write(KEY, angles); }, [angles]);
  function reset(start) {
    setInspected(null);
    setAngles(start());
  }
  function turn(item) {
    setInspected(item);
    const angle = angles[item.id] + 90;
    setAngles({ ...angles, [item.id]: angle });
    if (sound) (isSet(item, angle) ? playSet : playTurn)();
  }
  return (
    <section className="switch-board speedrun-card" aria-label="Lightning Staff switches">
      <div className="switch-board__head speedrun-card__heading">
        <h2>Switch practice</h2>
        <p className="switch-board__count" role="status"><strong>{setCount} / {switches.length}</strong> {setCount === switches.length ? 'all set' : 'set'}</p>
      </div>
      <figure className="switch-board__map">
        <div className="switch-map">
          <img src={switchMap} width="1536" height="1152" decoding="sync" alt="Seven Lightning switches around the Excavation Site. Each marked dial turns clockwise when pressed." />
          {switches.map(item => {
            const done = isSet(item, angles[item.id]);
            const [x, y] = SPOTS[item.id];
            const current = currentDirection(angles[item.id]);
            return <button key={item.id} type="button" className={`switch-map__dial${done ? ' is-set' : ''}`}
              style={{ left: `${(x / 1536) * 100}%`, top: `${(y / 1152) * 100}%` }}
              aria-label={`${item.shortLabel}: pointing ${current}, target ${item.direction.toLowerCase()}. ${done ? 'Set' : 'Not set'}. Turn clockwise.`}
              onFocus={() => setInspected(item)} onClick={() => turn(item)}>
              <SwitchDial angle={angles[item.id]} size="100%" className={done ? 'is-set' : ''} />
            </button>;
          })}
        </div>
        <figcaption className="speedrun-dial-reading">
          {inspected ? <>
            <strong>{inspected.shortLabel}</strong>
            <span>Facing {currentDirection(angles[inspected.id])} · Target {inspected.direction.toLowerCase()}</span>
            <b data-set={turnsLeft === 0}>{turnsLeft ? `${turnsLeft} ${turnsLeft === 1 ? 'turn' : 'turns'} left` : '✓ Set'}</b>
          </> : 'Tap a dial to turn it clockwise. Point the rounded inner end toward the mound.'}
        </figcaption>
      </figure>
      <div className="switch-board__controls">
        <button type="button" onClick={() => reset(shuffle)}><IoShuffleOutline aria-hidden="true" /> Shuffle dials</button>
        <button type="button" onClick={() => reset(matchStart)}>Match start</button>
        <button type="button" aria-pressed={sound} onClick={() => setSound(!sound)}>{sound ? <IoVolumeMediumOutline aria-hidden="true" /> : <IoVolumeMuteOutline aria-hidden="true" />} Sound {sound ? 'on' : 'off'}</button>
      </div>
    </section>
  );
}
