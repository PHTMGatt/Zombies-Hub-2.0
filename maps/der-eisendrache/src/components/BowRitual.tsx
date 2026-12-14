import React, { useState } from 'react';
import ZoomImage from '../../../../shared/ui/ZoomImage';
import FieldPhoto from './FieldPhoto';
import { read, write } from '../../../../shared/storage';
import { bonfires, dragons, firePaths, paintingRooms, paintings, skulls } from '../data/ritualScenes';
import { armory } from '../data/armory';
import '../styles/pages/BowRitual.css';

function useMarks(key: string, size: number) {
  const storageKey = `zh-de-${key}`;
  const [marked, setMarked] = useState<boolean[]>(() => {
    const stored = read(storageKey, []);
    return Array.from({ length: size }, (_, i) => Array.isArray(stored) && stored[i] === true);
  });
  function toggle(index: number) {
    const next = marked.map((value, i) => (index === i ? !value : value));
    setMarked(next);
    write(storageKey, next);
  }
  return { marked, toggle, count: marked.filter(Boolean).length };
}

function Dragons() {
  const { marked, toggle, count } = useMarks('dragons-fed', dragons.length);
  return (
    <>
      <header>
        <h3>The three dragons</h3>
        <p>Wake the head with a nearby kill. Feed it one corpse at a time until the stone crumbles, then mark the room.</p>
      </header>
      <div className="de-dragons">
        {dragons.map(({ name, image, clue }, i) => (
          <div key={name} className="de-dragon-check">
            <FieldPhoto src={image} alt={`Dragon head in the ${name}. ${clue}`} focus={[dragons[i].frame.x, dragons[i].frame.y, 1.8]} />
            <label>
              <span>
                <strong>{name}</strong>
                <small>{clue}</small>
              </span>
              <input
                type="checkbox"
                checked={marked[i]}
                onChange={() => toggle(i)}
                aria-label={`${name} dragon fed`}
              />
            </label>
          </div>
        ))}
      </div>
      <p className="de-count" aria-live="polite">
        {count === 3 ? 'All three fed. The bow is waiting in the Family Crypt.' : `${count} / 3 dragons fed`}
      </p>
    </>
  );
}

function Bonfires() {
  const [index, setIndex] = useState(0);
  const shot = bonfires[index];
  return (
    <>
      <header>
        <h3>Bonfire sightlines</h3>
        <p>Light the three bonfires in any order. Choose your position to see the distant target.</p>
      </header>
      <div className="de-shot-positions" aria-label="Shooting position" role="group">
        {bonfires.map(({ post }, i) => (
          <button key={post} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}>
            {post}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="de-storm-reference">
        <div className="de-storm-bearing"><span className="de-label">{shot.post}</span>
          <p className="de-storm-approach">{shot.line}</p>
        </div>
        <figure className="de-sightline">
          <img src={shot.image} alt={`The green ring marks the ${shot.target.toLowerCase()} from ${shot.post}.`} width="920" height={shot.height} />
          <figcaption>
            <span className="de-target-detail" aria-hidden="true">
              <img src={shot.image} alt="" style={{ transform: `translate(-${shot.centerX}%, -${shot.centerY}%)` }} />
            </span>
            <div><span className="de-label">Bonfire detail</span><strong>{shot.target}</strong></div>
          </figcaption>
        </figure>
        <ZoomImage src={shot.image} alt={`Full sightline from ${shot.post}`} triggerLabel="Inspect full sightline" />
        <p className="de-urn-location"><strong>Nearest urn</strong>{shot.urn}</p>
      </div>
      <p className="de-storm-note">On the return shot, draw beside a full urn to electrify the arrow, then hit the bonfire again.</p>
      <a className="de-text-link" href="https://codzombiesguides.com/main-quests/black-ops-3/der-eisendrache" target="_blank" rel="noreferrer">Gameplay photos · COD Zombies Guides</a>
    </>
  );
}

function FirePaths() {
  const [index, setIndex] = useState(0);
  const path = firePaths[index];
  return (
    <>
      <header>
        <h3>Circle to fireplace</h3>
        <p>
          Pick a circle for its launch point. After charging all three, use the one still burning to find your
          fireplace. Check the symbol against the Clock Tower clockwork.
        </p>
      </header>
      <div className="de-fire-choices" aria-label="Ritual circle" role="group">
        {firePaths.map(({ circle }, i) => (
          <button type="button" key={circle} aria-pressed={i === index} onClick={() => setIndex(i)}>
            {circle.replace(' circle', '')}
          </button>
        ))}
      </div>
      <div className="de-hearth-match" aria-live="polite">
        <FieldPhoto src={path.ring} alt={`Aerial view of the ${path.circle}`} caption={<>
            <span className="de-label">{path.circle}</span>
            <strong>Launch from the {path.sphere}</strong>
          </>} />
        <span className="de-hearth-arrow" aria-hidden="true">
          →
        </span>
        <FieldPhoto src={path.hearth} alt={path.fireplace} caption={<>
            <span className="de-label">Fireplace</span>
            <strong>{path.fireplace}</strong>
          </>} />
      </div>
    </>
  );
}

const roomsKey = 'zh-de-wolf-painting-rooms';

function Paintings() {
  const [index, setIndex] = useState(0);
  const [rooms, setRooms] = useState<string[]>(() => {
    const stored = read(roomsKey, []);
    return paintings.map((_, i) =>
      Array.isArray(stored) && paintingRooms.includes(stored[i]) ? stored[i] : ''
    );
  });
  const selected = paintings[index];
  function setRoom(room: string) {
    const next = rooms.map((place, i) => (i === index ? room : place === room ? '' : place));
    setRooms(next);
    write(roomsKey, next);
  }
  return (
    <>
      <header>
        <h3>The Wolf King’s paintings</h3>
        <p>
          Activate the paintings in numbered order. The rooms stay fixed. Which painting hangs in each room changes each game. Select a painting to record
          where you found it.
        </p>
      </header>
      <div className="de-gallery" role="group" aria-label="Paintings in story order">
        {paintings.map(({ title, image, clue }, i) => (
          <button
            key={title}
            type="button"
            aria-pressed={index === i}
            onClick={() => setIndex(i)}
            aria-label={`Painting ${i + 1}. ${clue}${rooms[i] ? `. ${rooms[i]}` : ''}`}
          >
            <span className="de-canvas">
              <img src={image} alt="" />
            </span>
            <span className="de-plate">
              <span>{['I', 'II', 'III', 'IV'][i]}</span>
              {title}
              {rooms[i] && <small>{rooms[i]}</small>}
            </span>
          </button>
        ))}
      </div>
      <div className="de-wolf-reader">
        <FieldPhoto src={selected.image} alt={selected.clue} className="de-selected-canvas" />
        <div className="de-painting-note">
          <p>
            <span className="de-label">Painting {index + 1} of 4</span>
            <strong>{selected.clue}</strong>
          </p>
          <label>
            Room found
            <select
              aria-label={`Room for ${selected.title}`}
              value={rooms[index]}
              onChange={(event) => setRoom(event.target.value)}
            >
              <option value="">Select room</option>
              {paintingRooms.map((room) => (
                <option key={room}>{room}</option>
              ))}
            </select>
          </label>
        </div>
      </div>
    </>
  );
}

function Skulls() {
  const [index, setIndex] = useState(0);
  const { marked, toggle, count } = useMarks('void-skulls', skulls.length);
  const selected = skulls[index];
  return (
    <>
      <header>
        <h3>The six skulls</h3>
        <p>Choose a hiding place to inspect the pickup. Collect them in any order.</p>
      </header>
      <div className="de-skull-board">
        <div className="de-skull-locations" role="group" aria-label="Skull locations">
          {skulls.map(({ name }, i) => (
            <button key={name} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}>
              <span aria-hidden="true">{marked[i] ? '✓' : String(i + 1).padStart(2, '0')}</span>
              {name}
              {marked[i] && <span className="de-sr"> collected</span>}
            </button>
          ))}
        </div>
        <div className="de-pickup-view">
          <FieldPhoto className="de-skull-clue" src={selected.image}
            alt={`Circled skull pickup at ${selected.name}`} focus={[selected.x, selected.y, 1.55]}
            caption={<><strong>{selected.name}</strong>{selected.clue}</>} />
          <div className="de-skull-status">
            <label>
              <input
                type="checkbox"
                checked={marked[index]}
                onChange={() => toggle(index)}
                aria-label={`${selected.name} skull collected`}
              />
              Collected here
            </label>
            <span aria-live="polite">{count} / 6 collected</span>
          </div>
        </div>
      </div>
    </>
  );
}

const puzzles = { base: Dragons, storm: Bonfires, fire: FirePaths, wolf: Paintings, void: Skulls };

export default function BowRitual({ bow }: { bow: keyof typeof armory }) {
  const Puzzle = puzzles[bow];
  return (
    <section id="bow-ritual" className={`de-ritual de-ritual--${bow}`} aria-label="Bow puzzle reference">
      <Puzzle />
      {bow === 'wolf' && <a className="de-photo-credit" href="https://callofduty.fandom.com/wiki/Wrath_of_the_Ancients/Kreeholo_lu_Kreemasaleet" target="_blank" rel="noreferrer">Paintings · Call of Duty Wiki</a>}
      {bow !== 'storm' && bow !== 'wolf' && <a className="de-photo-credit" href="https://codzombiesguides.com/main-quests/black-ops-3/der-eisendrache" target="_blank" rel="noreferrer">Bow references · COD Zombies Guides</a>}
    </section>
  );
}
