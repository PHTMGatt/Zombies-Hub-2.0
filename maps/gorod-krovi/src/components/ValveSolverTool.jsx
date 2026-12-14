import React, { useRef, useState } from 'react';
import { FiMaximize2 } from 'react-icons/fi';
import ZoomImage, { PhotoDialog } from './ZoomImage';
import valveSolutions from '../data/valveSolutions';
import map from '../assets/GK_Map.webp';
import command from '../assets/gk-dragon-command-valve.webp';
import infirmary from '../assets/gk-infirmary-valve.webp';
import armory from '../assets/gk-armory-valve.webp';
import store from '../assets/gk-department-store-valve.webp';
import supply from '../assets/gk-supply-depot-valve.webp';
import tank from '../assets/gk-tank-factory-valve.webp';
import '../styles/ValveSolver.css';

const stations = [
  { name: 'Dragon Command', hint: 'Upstairs, turn right, opposite S.O.P.H.I.A.', x: 54.8, y: 14.8, image: command },
  { name: 'Infirmary', hint: 'Middle level, next to the bunk bed.', x: 43.2, y: 48.7, image: infirmary },
  { name: 'Armory', hint: 'Top floor, opposite the 500-point bridge.', x: 57.5, y: 45.2, image: armory },
  { name: 'Department Store', hint: 'Top floor, next to the staircase.', x: 45.4, y: 67.7, image: store },
  { name: 'Supply Depot', hint: 'Ground floor, under the balcony.', x: 79.5, y: 52.6, image: supply },
  { name: 'Tank Factory', hint: 'Ground floor, opposite the metal walkways.', x: 6.5, y: 63.2, image: tank },
];
export const VALVE_LOCATIONS = stations.map(station => station.name);
export const VALVE_HINTS = Object.fromEntries(stations.map(station => [station.name, station.hint]));
const sessionKey = 'zh-gorod-valve-pair';
const empty = { green: '', cylinder: '', station: '' };

function readRun() {
  try {
    const saved = JSON.parse(window.sessionStorage.getItem(sessionKey));
    const known = location => VALVE_LOCATIONS.includes(location) ? location : '';
    const green = known(saved?.green);
    const cylinder = saved?.cylinder === green ? '' : known(saved?.cylinder);
    return { green, cylinder, station: known(saved?.station) };
  } catch { return empty; }
}

function dialLabel(value, endpoint) {
  if (endpoint) return 'Cylinder · leave untouched';
  return value ? 'Dial ' + value : 'Setting pending';
}

export default function ValveSolverTool() {
  const [run, setRun] = useState(readRun);
  const [roomOpen, setRoomOpen] = useState(false);
  const dialog = useRef(null);
  const { green, cylinder } = run;
  const solution = valveSolutions.find(entry => entry.start === green && entry.end === cylinder);
  const selected = stations.find(station => station.name === run.station);
  function save(next) {
    setRun(next);
    try {
      if (next.green || next.cylinder || next.station) window.sessionStorage.setItem(sessionKey, JSON.stringify(next));
      else window.sessionStorage.removeItem(sessionKey);
    } catch { /* Keep this visit usable if browser storage is unavailable. */ }
  }
  function observe(start, end) {
    save({ ...run, green: start, cylinder: start === end ? '' : end });
  }
  function inspect(station) {
    save({ ...run, station: station.name });
    setRoomOpen(true);
  }
  let message = 'Find the green light and the whistling cylinder.';
  if (solution) message = 'Five settings ready.';
  else if (green) message = 'Find the whistling cylinder and select its room.';
  else if (cylinder) message = 'Find the green light and select its room.';
  return <div className="gorod-valve-tool">
    <div className="gk-observations">
      <div className="gorod-valve-fields">
        <label><span><i className="gk-observation-light" />Green light starts at</span>
          <select className="gk-select" value={green} onChange={event => observe(event.target.value, cylinder)}>
            <option value="">Choose location</option>{VALVE_LOCATIONS.map(name => <option key={name}>{name}</option>)}
          </select>
        </label>
        <label><span><i className="gk-observation-cylinder" />Master Cylinder is at</span>
          <select className="gk-select" value={cylinder} onChange={event => observe(green, event.target.value)}>
            <option value="">Choose location</option>{VALVE_LOCATIONS.map(name => <option key={name} disabled={name === green}>{name}</option>)}
          </select>
        </label>
      </div>
      <button className="gk-reset-valves" type="button" disabled={!green && !cylinder && !selected} onClick={() => save(empty)}>Reset</button>
    </div>
    <div className="gk-valve-spread">
      <section className="gk-valve-register" aria-label="Valve settings">
        <header><h3>Valve settings</h3><span role="status">{message}</span></header>
        <ul aria-label="Station settings and marked photos">{stations.map(station => {
          const value = solution?.valves[station.name];
          const endpoint = cylinder === station.name;
          return <li key={station.name}>
            <button type="button" className={'gk-valve-line' + (value ? ' gorod-valve-setting' : '')}
              aria-label={station.name + ', ' + dialLabel(value, endpoint) + '. Show marked photo'}
              aria-haspopup="dialog" data-last={run.station === station.name} onClick={() => inspect(station)}>
              <span className="gk-station-name">{station.name}<small>{station.hint}</small></span>
              <span className="gk-line-value" data-end={endpoint}>
                {endpoint ? 'Cylinder' : value || '—'}
              </span>
              <FiMaximize2 aria-hidden="true" />
            </button>
          </li>;
        })}</ul>
        <p className="gk-cylinder-cue">{cylinder ? <>Leave <strong>{cylinder}</strong> untouched.</> : 'Leave the whistling valve untouched.'} Take the pink cylinder to S.O.P.H.I.A. when it releases.</p>
      </section>
      <section className="gk-valve-atlas" aria-label="Valve location map">
        <div className="gk-city-plan" role="group" aria-label="Stalingrad valve stations">
          {stations.map(station => {
            const value = solution?.valves[station.name];
            const endpoint = cylinder === station.name;
            return <button type="button" className="gk-map-pin" key={station.name}
              data-end={endpoint} data-start={green === station.name} data-last={run.station === station.name}
              style={{ left: station.x + '%', top: station.y + '%' }}
              aria-label={'Inspect ' + station.name + ', ' + dialLabel(value, endpoint)}
              aria-haspopup="dialog" title={station.name + ' · ' + dialLabel(value, endpoint)} onClick={() => inspect(station)}>
              <span aria-hidden="true">{endpoint ? 'C' : value || '·'}</span>
            </button>;
          })}
        </div>
        <div className="gk-map-key"><span><b>C</b> Cylinder</span>
          <ZoomImage triggerLabel="Enlarge full map" src={map} alt="Gorod Krovi map with the six valve locations marked" width={1600} height={1040} />
        </div>
      </section>
    </div>
    {roomOpen && selected && <PhotoDialog className="gk-room-photo" dialog={dialog} openOnMount
      onDismiss={() => setRoomOpen(false)} src={selected.image} alt={'Marked valve at ' + selected.name} width={850} height={500}>
      <div className="gk-room-caption">
        <div><h3>{selected.name}</h3><p>{selected.hint}</p></div>
        <strong role="status">{dialLabel(solution?.valves[selected.name], selected.name === cylinder)}</strong>
      </div>
      <div className="gk-room-actions">
        <button type="button" className="gk-action" aria-pressed={green === selected.name} onClick={() => observe(selected.name, cylinder)}>Green light here</button>
        <button type="button" className="gk-action" aria-pressed={cylinder === selected.name} disabled={green === selected.name}
          onClick={() => observe(green, selected.name)}>Cylinder here</button>
      </div>
    </PhotoDialog>}
  </div>;
}
