import React, { useEffect, useReducer } from 'react';
import PickTool from '../../../../shared/guide/PickTool';
import ZoomImage from '../../../../shared/ui/ZoomImage';
import { read, write } from '../../../../shared/storage';
import { districts } from '../data/districts';
import '../styles/MainGuideFlat.css';
import '../styles/ArchOvumCircles.css';

const pickChanged = 'zh-pick-tool-change';
const circleChanged = 'zh-soe-circle-change';
const keyPrefix = 'zh-soe-arch-ovum-';

function clearedAt(key) {
  const saved = key && read(key, []);
  return districts.map(({ name }) => Array.isArray(saved) && saved.includes(name));
}

export default function ArchOvumCircles(picker) {
  const { storageKey, options } = picker;
  const [, refresh] = useReducer(version => version + 1, 0);
  const pickedId = read(storageKey, null);
  const character = options.find(({ id }) => id === pickedId);
  const key = character && keyPrefix + character.id;
  const cleared = clearedAt(key);
  const count = cleared.filter(Boolean).length;

  useEffect(() => {
    function picked({ detail }) {
      if (detail?.key === storageKey) refresh();
    }
    function marked({ detail }) {
      if (detail?.key === key) refresh();
    }
    function external({ key: changed }) {
      if (changed === storageKey || changed === null) {
        // Notify the original Keeper picker too, including a second open copy in the reference dialog.
        window.dispatchEvent(new CustomEvent(pickChanged, { detail: { key: storageKey } }));
      } else if (changed === key) refresh();
    }
    window.addEventListener(pickChanged, picked);
    window.addEventListener(circleChanged, marked);
    window.addEventListener('storage', external);
    return () => {
      window.removeEventListener(pickChanged, picked);
      window.removeEventListener(circleChanged, marked);
      window.removeEventListener('storage', external);
    };
  }, [key, storageKey]);

  function setCleared(index, checked) {
    if (!key) return;
    const marks = clearedAt(key);
    marks[index] = checked;
    write(key, districts.filter((_, i) => marks[i]).map(({ name }) => name));
    window.dispatchEvent(new CustomEvent(circleChanged, { detail: { key } }));
  }

  function clear() {
    if (!key || !count) return;
    write(key, []);
    window.dispatchEvent(new CustomEvent(circleChanged, { detail: { key } }));
  }

  return (
    <>
      <PickTool {...picker} />
      <fieldset className="soe-circle-record">
        <legend>Red circles</legend>
        <p>Mark a circle after its Margwas fall. If you go down, place the egg again.</p>
        <div className="soe-circle-record__locations">
          {districts.map(({ name, circle, photo, photoHeight }, i) => (
            <div key={name}>
              <ZoomImage className="soe-landmark" src={photo} width={960} height={photoHeight} alt={name + ' Arch-Ovum circle.'} />
              <label>
                <input type="checkbox" checked={cleared[i]} disabled={!character}
                  aria-label={name + ' circle cleared'} onChange={event => setCleared(i, event.target.checked)} />
                <span><strong>{name}</strong><small>{circle}</small></span>
              </label>
            </div>
          ))}
        </div>
        <div className="soe-circle-record__foot">
          <p role="status">{character
            ? count === districts.length
              ? 'All four cleared. Return to ' + character.answer + ' and exchange your egg and sword with your Keeper.'
              : count + ' of 4 cleared for ' + character.label + (count ? '. On a new round, use an unmarked circle.' : '. Place your egg at any circle.')
            : 'Choose your character above to record clears.'}</p>
          {character && <button type="button" aria-disabled={count === 0} aria-label={'Clear circles for ' + character.label} onClick={clear}>Clear marks</button>}
        </div>
      </fieldset>
    </>
  );
}
