import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { dragons } from '../data/ritualScenes';

export default function DragonOpening() {
  const [dragon, setDragon] = useState(dragons[0]);
  const [closeUp, setCloseUp] = useState(true);
  const frame = dragon.frame;

  return (
    <section className="de-dragon-opening" aria-labelledby="de-opening-title">
      <div className="de-opening-brief">
        <p className="de-caption">My Brother’s Keeper · Step 01</p>
        <h2 id="de-opening-title">Feed the three dragons</h2>
        <p className="de-opening-task"><strong>Wake the stone head with a kill beneath it.</strong> Once it moves, feed it one zombie at a time. Wait for each bite to finish.</p>
        <p className="de-opening-finish">The mount glows orange as the dragon feeds. When all three heads crumble, take the Wrath of the Ancients from the Family Crypt above the Undercroft.</p>
        <div className="de-opening-links"><Link className="de-text-link" to="/maps/der-eisendrache/bows/base?from=base-bow">Base bow guide <span aria-hidden="true">→</span></Link><a href="#quest-route">Quest route ↓</a></div>
      </div>
      <div className="de-opening-atlas">
        <div className="de-dragon-rooms" role="group" aria-label="Dragon location">
          {dragons.map((item) => (
            <button type="button" key={item.name} aria-pressed={dragon === item}
              onClick={() => { setDragon(item); setCloseUp(true); }}>{item.name}</button>
          ))}
        </div>
        <figure id="dragon-locations">
          <div className="de-dragon-photo">
            <div className="de-dragon-frame" style={{
              transform: closeUp ? 'scale(2.15)' : undefined,
              transformOrigin: `${frame.x}% ${frame.y}%`,
            }}>
              <img src={dragon.image} width="920" height="540"
                alt={`Stone dragon head in ${dragon.name}. ${dragon.clue}`} />
              <span hidden={closeUp} className="de-dragon-sight" aria-hidden="true" style={{
                left: `${frame.x}%`, top: `${frame.y}%`, width: `${frame.width}%`, height: `${frame.height}%`,
              }} />
            </div>
            <button className="de-dragon-zoom" type="button" onClick={() => setCloseUp(!closeUp)}>{closeUp ? 'See full room' : 'Inspect carving'}</button>
          </div>
          <figcaption aria-live="polite">
            <span className="de-dragon-identification">
              <span className={closeUp ? "de-room-thumbnail" : "de-carving-detail"} aria-hidden="true">
                <img src={dragon.image} alt="" style={{
                  transform: closeUp ? undefined : `translate(-${frame.x}%, -${frame.y}%)`,
                }} />
              </span>
              <span><strong>{dragon.name}</strong> {dragon.clue}</span>
            </span>
            <a href="https://codzombiesguides.com/main-quests/black-ops-3/der-eisendrache" target="_blank" rel="noreferrer">COD Zombies Guides</a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
