import React from 'react';
import ZoomImage from '../../../../shared/ui/ZoomImage';
import useBowNote from '../data/useBowNote';
import { bonfires, dragons, firePaths, paintingRooms, paintings, skulls } from '../data/ritualScenes';
import '../styles/components/BowFieldReference.css';

type Bow = 'base' | 'storm' | 'fire' | 'wolf' | 'void';
type Mode = 'hearth' | 'souls' | 'charged' | 'claim';
function useLookup(bow: Bow, size: number) {
  const [stored, save] = useBowNote('zh-de-bow-lookup-' + bow);
  const index = Number.isInteger(stored) && stored >= 0 && stored < size ? stored : 0;
  return [index as number, save] as const;
}

function useMarks(key: string, size: number) {
  const [stored, save] = useBowNote(key);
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

const circleNames = firePaths.map(path => path.circle.replace(' circle', ''));

function FireHearth() {
  const [recorded, record] = useBowNote('zh-de-fire-burning-ring');
  const selected = firePaths.find(path => path.circle === recorded);
  return (
    <div className="bow-hearth">
      <fieldset>
        <legend>Which ring is still burning?</legend>
        {firePaths.map((path, i) => (
          <label key={path.circle}>
            <input type="radio" name="burning-ring" checked={selected === path}
              onChange={() => record(path.circle)} aria-label={circleNames[i] + ' is still burning'} />
            <span>{circleNames[i]}</span><span aria-hidden="true">→</span><strong>{path.room}</strong>
          </label>
        ))}
      </fieldset>
      <div className="bow-hearth__result" aria-live="polite">
        {selected ? <>
          <span>{selected.landmark}</span>
          <ZoomImage key={selected.circle} src={selected.hearth} alt={selected.fireplace} triggerLabel="See fireplace" />
        </> : <span>Choose the lit ring to save this run’s route.</span>}
      </div>
    </div>
  );
}

function FireRings({ feeding }: { feeding: boolean }) {
  const [i, select] = useLookup('fire', firePaths.length);
  const [stored, save] = useBowNote('zh-de-fire-ring-progress');
  // A filled ring has also been hit in flight. Players can start recording at either step.
  const phases = firePaths.map((_, slot) => {
    const value = Array.isArray(stored) ? stored[slot] : 0;
    return value === 1 || value === 2 ? value : 0;
  });
  const setPhase = (slot: number, value: number) => save(phases.map((previous, j) => j === slot ? value : previous));
  if (feeding) return (
    <fieldset className="bow-souls">
      <legend>Rings filled <span>{phases.filter(phase => phase === 2).length} / 3</span></legend>
      {circleNames.map((place, slot) => <label key={place}>
        <input type="checkbox" aria-label={place + ' ring filled'} checked={phases[slot] === 2}
          onChange={e => setPhase(slot, e.target.checked ? 2 : 1)} />
        {place}
      </label>)}
    </fieldset>
  );
  const path = firePaths[i];
  return (
    <div className="bow-field">
      <Choices label="Ritual circle" options={circleNames} selected={i} onSelect={select}
        marked={phases.map(phase => phase > 0)} markedLabel="lit" />
      <div className="bow-field__view">
        <ZoomImage src={path.ring} alt={path.circle} width={920} height={540} />
        <div className="bow-field__clue">
          <strong>{'Launch from the ' + path.sphere}</strong>
          <p>{path.launchTip}</p>
          {path.alternateSphere && <p>Also reachable from the {path.alternateSphere}.</p>}
          {path.lineup && <details className="bow-field__lineup" key={path.circle}>
            <summary>Alternate shot from above Double Tap</summary>
            <p>{path.lineup.cue}</p>
            <a href={'https://www.codzombiesguides.com/content/der-eisendrache/de-fire-bow-' + path.lineup.photo + '-circle-lineup.webp'}
              target="_blank" rel="noreferrer" aria-label={'See ' + circleNames[i] + ' aiming photo (opens in a new tab)'}>See aiming photo ↗</a>
          </details>}
        </div>
        <label className="bow-field__mark bow-field__fire-mark">
          <input type="checkbox" aria-label={circleNames[i] + ' ring lit'} checked={phases[i] > 0}
            onChange={e => setPhase(i, e.target.checked ? 1 : 0)} />
          Ring burning <span className="bow-field__tally" role="status">{phases.filter(phase => phase > 0).length}/3 lit</span>
        </label>
      </div>
    </div>
  );
}

function Fire({ mode }: { mode?: Mode }) {
  return mode === 'hearth' ? <FireHearth /> : <FireRings feeding={mode === 'souls'} />;
}

function BowClaim({ bow }: { bow: Bow }) {
  const [claimed, save] = useBowNote('zh-de-bow-claimed-' + bow);
  return <label className="bow-field bow-field__mark">
    <input type="checkbox" checked={claimed === true} onChange={e => save(e.target.checked)} />
    Bow collected
  </label>;
}

function Wolf() {
  const [i, select] = useLookup('wolf', paintings.length);
  const [stored, save] = useBowNote('zh-de-wolf-painting-rooms');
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
            <span><b>{slot + 1}</b> {painting.clue}</span>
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
  if (mode === 'claim') return <BowClaim bow={bow} />;
  const Reference = references[bow];
  return <Reference mode={mode} dragonIndex={dragonIndex} />;
}
