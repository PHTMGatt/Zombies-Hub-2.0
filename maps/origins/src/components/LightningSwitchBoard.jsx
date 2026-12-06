import React, { useState } from 'react';
import SwitchDial, { DIRECTION_ANGLE, gameStartAngle, isSet } from './SwitchDial';
import switchMap from '../assets/images/speedrun_switch_map.webp';
import { playSet, playTurn } from './switchSounds';
import {
  originsLightningSwitchRoute,
  originsLightningSwitchVerification,
} from '../../../../shared/data/originsLightning';
import '../Styles/ComponentStyles/SwitchBoard.css';

// The centre of each painted dial on Bryen's 1536 x 1152 map.
const SPOTS = {
  spawn: [457, 561],
  'gen-2': [564, 784],
  'gen-5': [1111, 789],
  'gen-4': [511, 247],
  'church-basement': [1320, 518],
  'church-upstairs': [1231, 258],
  excavation: [837, 562],
};

// Every dial starts where the match starts it, so each takes exactly the presses shown above the map; Reset goes back there.
const startAngles = () => Object.fromEntries(originsLightningSwitchRoute.map((item) => [item.id, gameStartAngle(item)]));

/*
 * Speed Run's switches: Bryen's map as one big interactive picture, with a working dial over each painted one.
 * Dials start in the game's fixed match-start positions (Bryen 2026-12-03: same starts as the Lightning Staff page),
 * and each tap turns one 90 degrees clockwise until it points the right way. The painted arrows beside the switches are removed; only each dial has a pointer.
 * The map is for Speed Run only (Bryen, 2026-11-29). Speed Run itself is unlocked on the Lightning Staff page
 * (LightningSwitches.jsx). Below the map: every final position as text, which also covers small phones.
 */
export default function LightningSwitchBoard({ extraSlot = null, showLocations = false, id }) {
  const [angles, setAngles] = useState(startAngles);
  const [sound, setSound] = useState(true);
  const total = originsLightningSwitchRoute.length;
  const setCount = originsLightningSwitchRoute.filter((item) => isSet(item, angles[item.id])).length;

  const turn = (item) => {
    const angle = angles[item.id] + 90;
    setAngles({ ...angles, [item.id]: angle });
    if (!sound) return;
    if (isSet(item, angle)) playSet();
    else playTurn();
  };

  return (
    <section id={id} className="switch-board" aria-label="Lightning Staff switches">
      <div className="switch-board__head">
        <h3>Switch Positions</h3>
        <p className="switch-board__count" role="status">
          <strong>{setCount} / {total}</strong> set{setCount === total && ' · All set'}
        </p>
        <div className="switch-board__controls">
          <button type="button" aria-pressed={sound} onClick={() => setSound(!sound)}>{sound ? 'Sound on' : 'Sound off'}</button>
          <button type="button" onClick={() => setAngles(startAngles())}>Reset</button>
        </div>
      </div>

      <figure className="switch-board__map">
        <div className="switch-map">
          <img
            src={switchMap}
            width="1536"
            height="1152"
            decoding="async"
            alt="Map of the 7 Lightning switches around the Excavation Site mound. Each switch is a button, and its final position is listed below the map."
          />
          {originsLightningSwitchRoute.map((item) => {
            const done = isSet(item, angles[item.id]);
            const [x, y] = SPOTS[item.id];
            return (
              <button
                key={item.id}
                type="button"
                className={`switch-map__dial${done ? ' is-set' : ''}`}
                style={{ left: `${(x / 1536) * 100}%`, top: `${(y / 1152) * 100}%` }}
                aria-label={`${item.shortLabel}: ${item.direction}. ${done ? 'Set' : 'Not set'}. Turn clockwise.`}
                onClick={() => turn(item)}
              >
                <SwitchDial angle={angles[item.id]} size="100%" className={done ? 'is-set' : ''} />
              </button>
            );
          })}
        </div>
        <figcaption>Tap a switch to turn it. Point every one toward the mound.</figcaption>
      </figure>

      <h4 className="switch-board__sub">Final positions</h4>
      <p className="switch-board__help"><strong>Arrow = where the rounded inner end points.</strong> The flat handle sticks out of the ring on the opposite side.</p>
      <ul className="switch-board__grid">
        {originsLightningSwitchRoute.map((item) => (
          <li key={item.id} className="switch-card">
            <div className="switch-card__static">
              <SwitchDial angle={DIRECTION_ANGLE[item.direction]} size={44} />
              <span className="switch-card__copy">
                <strong>{item.shortLabel}</strong>
                <span className="switch-card__dir">{item.arrow} {item.direction}</span>
                {showLocations && <small>{item.location}</small>}
              </span>
            </div>
          </li>
        ))}
      </ul>

      {extraSlot && <div className="switch-board__extra">{extraSlot}</div>}
      <p className="switch-board__note">{originsLightningSwitchVerification.note}</p>
    </section>
  );
}
