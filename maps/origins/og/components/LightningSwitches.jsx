import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SwitchDial, { gameStartAngle, isSet } from '../../src/components/SwitchDial';
import { playSet, playTurn } from '../../src/components/switchSounds';
import SkullIcon from '../../src/assets/images/Skull.png';
import { useSpeedrunUnlock } from '../../src/components/speedrunUnlock';
import { originsLightningSwitches } from '../../../../shared/data/originsLightning';
import '../Styles/ComponentStyles/LightningSwitches.css';

// The page's order and names. Directions are where the rounded end points, as in the red arrows on the reference picture.
const SWITCHES = [
  ['spawn', 'Spawn'],
  ['gen-2', 'Gen 2'],
  ['gen-4', 'Gen 4'],
  ['gen-5', 'Gen 5'],
  ['excavation', 'Excavation'],
  ['church-basement', 'Downstairs Church'],
  ['church-upstairs', 'Upstairs Church'],
].map(([id, label]) => ({ ...originsLightningSwitches.find((item) => item.id === id), label }));

// Every switch starts where the game starts it, so each needs exactly the game's presses; Reset goes back there.
const startAngles = () => SWITCHES.map(gameStartAngle);

export default function LightningSwitches({ id }) {
  const { unlocked, unlock } = useSpeedrunUnlock();
  const [angles, setAngles] = useState(startAngles);
  const [sound, setSound] = useState(true);
  const setCount = SWITCHES.filter((item, index) => isSet(item, angles[index])).length;

  const turn = (index) => {
    const next = angles.map((angle, i) => (i === index ? angle + 90 : angle));
    setAngles(next);
    if (!unlocked && SWITCHES.every((item, i) => isSet(item, next[i]))) unlock();
    if (!sound) return;
    if (isSet(SWITCHES[index], next[index])) playSet();
    else playTurn();
  };

  return (
    <section id={id} className="lightning-switches" aria-labelledby="lightning-switches-title">
      <div className="lightning-switches__head">
        <h2 id="lightning-switches-title"><img src={SkullIcon} className="revive-icon" alt="" /> Switches</h2>
        <span role="status">{setCount} / {SWITCHES.length} set</span>
      </div>

      <ul className="lightning-switches__grid">
        {SWITCHES.map((item, index) => {
          const set = isSet(item, angles[index]);
          return (
            <li key={item.id}>
              <button
                type="button"
                className={`lightning-switch${set ? ' is-set' : ''}`}
                aria-label={`${item.label}: ${item.direction}. ${set ? 'Set' : 'Not set'}. Turn clockwise.`}
                onClick={() => turn(index)}
              >
                <span className="lightning-switch__dial">
                  <SwitchDial angle={angles[index]} size={56} />
                  {!set && <span className="lightning-switch__spark" aria-hidden="true" />}
                </span>
                <strong>{item.label}</strong>
                <span className="lightning-switch__target">{item.arrow} {item.direction}</span>
              </button>
            </li>
          );
        })}
        <li className="lightning-switches__controls">
          <button type="button" onClick={() => setAngles(startAngles())}>Reset</button>
          <button type="button" aria-pressed={sound} onClick={() => setSound(!sound)}>Sound</button>
        </li>
      </ul>

      <div role="status">
        {unlocked && (
          <Link to="/maps/origins/speed-run" className="lightning-switches__unlocked">
            <span aria-hidden="true">🔓 </span>Speed Run unlocked →
          </Link>
        )}
      </div>

      <p className="lightning-switches__note">Match the red arrow (rounded end). Any order, from round 1. Ignore the 8th panel in the Workshop.</p>
    </section>
  );
}
