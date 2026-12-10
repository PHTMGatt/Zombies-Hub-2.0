import React, { useEffect, useReducer } from 'react';
import ZoomImage from '../../../../shared/ui/ZoomImage';
import { read, write } from '../../../../shared/storage';
import { bonfires, dragons, firePaths, paintingRooms, paintings, skulls } from '../data/ritualScenes';
import '../styles/components/BowFieldReference.css';

type Bow = 'base' | 'storm' | 'fire' | 'wolf' | 'void';
type Mode = 'hearth' | 'charged';
const noteChanged = 'zh-de-bow-note-change';

// Two references can share a value on the same route (the circle and its hearth).
function useNote(key: string) {
  const [, refresh] = useReducer((revision: number) => revision + 1, 0);
  useEffect(() => {
    const local = (event: Event) => {
      if ((event as CustomEvent<string>).detail === key) refresh();
    };
    const external = (event: StorageEvent) => {
      if (event.key === key || event.key === null) refresh();
    };
    window.addEventListener(noteChanged, local);
    window.addEventListener('storage', external);
    return () => {
      window.removeEventListener(noteChanged, local);
      window.removeEventListener('storage', external);
    };
  }, [key]);
  const save = (value: unknown) => {
    write(key, value);
    window.dispatchEvent(new CustomEvent(noteChanged, { detail: key }));
  };
  return [read(key, null), save] as const;
}

function useLookup(bow: Bow, size: number) {
  const [stored, save] = useNote('zh-de-bow-lookup-' + bow);
  const index = Number.isInteger(stored) && stored >= 0 && stored < size ? stored : 0;
  return [index as number, save] as const;
}

function useMarks(key: string, size: number) {
  const [stored, save] = useNote(key);
  const marks = Array.from({ length: size }, (_, i) => Array.isArray(stored) && stored[i] === true);
  const mark = (index: number, checked: boolean) => {
    save(marks.map((previous, i) => i === index ? checked : previous));
  };
  return [marks, mark] as const;
}

type ChoicesProps = {
  label: string;
  options: string[];
  selected: number;
  onSelect: (index: number) => void;
  marked?: boolean[];
  markedLabel?: string;
};

function Choices({ label, options, selected, onSelect, marked, markedLabel = 'collected' }: ChoicesProps) {
  return (
    <div className="bow-field__choices" role="group" aria-label={label}>
      {options.map((option, index) => (
        <button key={option} type="button" aria-pressed={selected === index} onClick={() => onSelect(index)}>
          {option}{marked?.[index] && <span aria-label={markedLabel}> ✓</span>}
        </button>
      ))}
    </div>
  );
}

function Dragons({ dragonIndex }: { dragonIndex?: number }) {
  const [marks, mark] = useMarks('zh-de-dragons-fed', dragons.length);
  if (dragonIndex !== undefined && dragons[dragonIndex]) {
    const { name } = dragons[dragonIndex];
    return (
      <div className="bow-field">
        <label className="bow-field__mark">
          <input type="checkbox" aria-label={name + ' dragon fed'} checked={marks[dragonIndex]}
            onChange={event => mark(dragonIndex, event.target.checked)} />
          Head crumbled
        </label>
      </div>
    );
  }
  return (
    <div className="bow-field bow-field__dragons" role="group" aria-label="Dragons fed">
      {dragons.map(({ name, clue }, i) => (
        <label key={name}>
          <input type="checkbox" aria-label={name + ' dragon fed'} checked={marks[i]}
            onChange={event => mark(i, event.target.checked)} />
          <span><strong>{name}</strong><small>{clue}</small></span>
        </label>
      ))}
    </div>
  );
}

function Storm({ mode }: { mode?: Mode }) {
  const [i, select] = useLookup('storm', bonfires.length);
  const charged = mode === 'charged';
  const result = charged ? 'electrified' : 'lit';
  const [marks, mark] = useMarks(charged ? 'zh-de-storm-charged' : 'zh-de-storm-lit', bonfires.length);
  const shot = bonfires[i];
  return (
    <div className="bow-field">
      <Choices label="Shooting position" options={bonfires.map(spot => spot.post)} selected={i} onSelect={select}
        marked={marks} markedLabel={result} />
      <div className="bow-field__view">
        <ZoomImage src={shot.image} alt={shot.target + ' circled from ' + shot.post} width={920} height={shot.height} />
        <div className="bow-field__clue">
          <strong>{shot.target}</strong>
          <p>{shot.line}</p>
          {mode === 'charged' && <p><b>Charge here</b> {shot.urn}</p>}
        </div>
        <label className="bow-field__mark bow-field__fire-mark">
          <input type="checkbox" checked={marks[i]} aria-label={shot.post + ' bonfire ' + result}
            onChange={event => mark(i, event.target.checked)} />
          {charged ? 'Lightning around the fire' : 'Fire lit'}
          <span className="bow-field__tally" role="status">{marks.filter(Boolean).length}/3 {result}</span>
        </label>
      </div>
    </div>
  );
}

function Fire({ mode }: { mode?: Mode }) {
  const [i, select] = useLookup('fire', firePaths.length);
  const path = firePaths[i];
  const hearth = mode === 'hearth';
  return (
    <div className="bow-field">
      <Choices label="Ritual circle" options={firePaths.map(spot => spot.circle.replace(' circle', ''))} selected={i} onSelect={select} />
      <div className="bow-field__view">
        <ZoomImage src={hearth ? path.hearth : path.ring} alt={hearth ? path.fireplace : path.circle} width={920} height={540} />
        <div className="bow-field__clue">
          <strong>{hearth ? path.fireplace : 'Launch from the ' + path.sphere}</strong>
          {!hearth && path.alternateSphere && <p>Also reachable from the {path.alternateSphere}.</p>}
          <p>{hearth ? 'Use the fireplace that matches the Clock Tower symbol.' : 'Shoot the floor ring during the flight.'}</p>
        </div>
      </div>
    </div>
  );
}

function Wolf() {
  const [i, select] = useLookup('wolf', paintings.length);
  const [stored, save] = useNote('zh-de-wolf-painting-rooms');
  const rooms = paintings.map((_, slot) =>
    Array.isArray(stored) && paintingRooms.includes(stored[slot]) ? stored[slot] : ''
  );
  const selected = paintings[i];
  function assign(room: string) {
    save(rooms.map((previous, slot) => slot === i ? room : previous === room ? '' : previous));
  }
  return (
    <div className="bow-field">
      <div className="bow-field__paintings" role="group" aria-label="Paintings in story order">
        {paintings.map((painting, slot) => (
          <button key={painting.title} type="button" aria-pressed={i === slot}
            aria-label={`Painting ${slot + 1}. ${painting.clue}${rooms[slot] ? '. ' + rooms[slot] : ''}`}
            onClick={() => select(slot)}>
            <img src={painting.image} alt="" width={slot === 3 ? 300 : slot === 2 ? 217 : 232} height={slot === 3 ? 300 : 375} />
            <span><b>{slot + 1}</b> {painting.title}</span>
            {rooms[slot] && <small>{rooms[slot]}</small>}
          </button>
        ))}
      </div>
      <div className="bow-field__room">
        <label>Room for {selected.title.toLowerCase()}
          <select aria-label={'Room for ' + selected.title} value={rooms[i]} onChange={event => assign(event.target.value)}>
            <option value="">Unrecorded</option>
            {paintingRooms.map(room => <option key={room} value={room}>{room}</option>)}
          </select>
        </label>
        <ZoomImage src={selected.image} alt={selected.clue} triggerLabel="Inspect painting" />
      </div>
    </div>
  );
}

function Void() {
  const [i, select] = useLookup('void', skulls.length);
  const [marks, mark] = useMarks('zh-de-void-skulls', skulls.length);
  const skull = skulls[i];
  return (
    <div className="bow-field">
      <Choices label="Skull locations" options={skulls.map(spot => spot.name)} selected={i} onSelect={select} marked={marks} />
      <div className="bow-field__view">
        <ZoomImage src={skull.image} alt={'Circled skull pickup at ' + skull.name} width={480} height={282} />
        <div className="bow-field__clue">
          <p>{skull.clue}</p>
          <label className="bow-field__mark">
            <input type="checkbox" aria-label={skull.name + ' skull collected'} checked={marks[i]}
              onChange={event => mark(i, event.target.checked)} />
            Collected here
          </label>
        </div>
      </div>
    </div>
  );
}

const references = { base: Dragons, storm: Storm, fire: Fire, wolf: Wolf, void: Void };

export default function BowFieldReference({ bow, mode, dragonIndex }: { bow: Bow; mode?: Mode; dragonIndex?: number }) {
  const Reference = references[bow];
  return <Reference mode={mode} dragonIndex={dragonIndex} />;
}
