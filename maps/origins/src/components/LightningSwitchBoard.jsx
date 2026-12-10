import React, { useState } from 'react';
import { IoRefreshOutline, IoVolumeMediumOutline, IoVolumeMuteOutline } from 'react-icons/io5';
import { Link } from 'react-router-dom';
import SwitchDial, { gameStartAngle, isSet } from './SwitchDial';
import { playSet, playTurn } from './switchSounds';
import { useSpeedrunUnlock } from './speedrunUnlock';
import { originsLightningSwitches } from '../../../../shared/data/originsLightning';
import '../Styles/ComponentStyles/LightningSwitches.css';

// The page's order and names. Directions are where the rounded end points, as in the red arrows on the reference picture.
const SWITCHES = [
  ['spawn', 'Spawn'],
  ['gen-2', 'Gen 2'],
  ['gen-4', 'Gen 4'],
  ['gen-5', 'Gen 5'],
  ['excavation', 'Excavation'],
  ['church-basement', 'Lower Church'],
  ['church-upstairs', 'Upper Church'],
].map(([id, label]) => ({ ...originsLightningSwitches.find((item) => item.id === id), label }));

// Every switch starts where the game starts it, so each needs exactly the game's presses; Reset goes back there.
const startAngles = () => SWITCHES.map(gameStartAngle);
const sessionKey = 'zh-origins-lightning-panel';

function readPanel() {
  const fresh = { angles: startAngles(), sound: true };
  try {
    const saved = JSON.parse(window.sessionStorage.getItem(sessionKey));
    if (!Array.isArray(saved?.angles) || saved.angles.length !== SWITCHES.length ||
        !saved.angles.every(angle => Number.isSafeInteger(angle) && angle % 90 === 0)) return fresh;
    return { angles: saved.angles, sound: saved.sound !== false };
  } catch { return fresh; }
}

export default function LightningSwitchBoard({ id }) {
  const { unlocked, unlock } = useSpeedrunUnlock();
  const [panel, setPanel] = useState(readPanel);
  const { angles, sound } = panel;
  const setCount = SWITCHES.filter((item, index) => isSet(item, angles[index])).length;

  function remember(next) {
    setPanel(next);
    try { window.sessionStorage.setItem(sessionKey, JSON.stringify(next)); }
    catch { /* Controls still work for this visit when storage is unavailable. */ }
  }

  const turn = (index) => {
    const next = angles.map((angle, i) => (i === index ? angle + 90 : angle));
    remember({ angles: next, sound });
    if (SWITCHES.every((item, i) => isSet(item, next[i]))) unlock();
    if (!sound) return;
    if (isSet(SWITCHES[index], next[index])) playSet();
    else playTurn();
  };

  return (
    <section id={id} className="lightning-switches origins-surface" aria-labelledby="lightning-switches-title">
      <div className="lightning-switches__head">
        <h3 id="lightning-switches-title">Electrical switches</h3>
        <div className="lightning-meter">
          <div className="lightning-meter__lamps" aria-hidden="true">
            {SWITCHES.map((item, index) => <i key={item.id} className={isSet(item, angles[index]) ? 'lit' : ''} />)}
          </div>
          <span role="status">{setCount} / {SWITCHES.length} set</span>
        </div>
      </div>

      <ul className="lightning-switches__grid">
        {SWITCHES.map((item, index) => {
          const set = isSet(item, angles[index]);
          const current = ['Right', 'Down', 'Left', 'Up'][((angles[index] / 90) % 4 + 4) % 4];
          return (
            <li key={item.id} className={item.id === 'excavation' ? 'lightning-switches__mound' : undefined}>
              <button
                type="button"
                data-switch={item.id} className={`lightning-switch${set ? ' is-set' : ''}`}
                aria-label={`${item.label}: pointing ${current.toLowerCase()}, target ${item.direction.toLowerCase()}. ${set ? 'Set' : 'Not set'}. Turn clockwise.`}
                onClick={() => turn(index)}
              >
                <span className="lightning-switch__dial">
                  <SwitchDial angle={angles[index]} size={46} />
                </span>
                <span className="lightning-switch__label"><strong>{item.label}</strong>
                  <span className="lightning-switch__target">{set ? '✓ Set' : `${item.arrow} ${item.direction}`}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="lightning-switches__foot">
        <p className="lightning-switches__note">Turn the red pointer clockwise to each target. Any order, from round 1. Skip the Workshop panel.</p>
        <div className="lightning-switches__controls">
          <button type="button" onClick={() => remember({ angles: startAngles(), sound })}><IoRefreshOutline aria-hidden="true" />Reset</button>
          <button type="button" aria-pressed={sound} onClick={() => remember({ angles, sound: !sound })}>
            {sound ? <IoVolumeMediumOutline aria-hidden="true" /> : <IoVolumeMuteOutline aria-hidden="true" />}
            {sound ? 'Sound on' : 'Sound off'}
          </button>
        </div>
      </div>
      <div role="status">
        {unlocked && (
          <Link to="/side-easter-eggs" className="lightning-switches__unlocked">
            Speed Run unlocked · Side Easter Eggs →
          </Link>
        )}
      </div>

    </section>
  );
}
