import React, { useRef, useState } from 'react';
import { FiCheck, FiRotateCcw } from 'react-icons/fi';
import ZoomImage from '../../../../shared/ui/ZoomImage';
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
const blankPair = { green: '', cylinder: '' };

function readPair() {
  try {
    const pair = JSON.parse(window.sessionStorage.getItem(sessionKey));
    const green = VALVE_LOCATIONS.includes(pair?.green) ? pair.green : '';
    const cylinder = VALVE_LOCATIONS.includes(pair?.cylinder) && pair.cylinder !== green ? pair.cylinder : '';
    return { green, cylinder };
  } catch { return blankPair; }
}

export default function ValveSolverTool() {
  const [{ green, cylinder }, setPair] = useState(readPair);
  const [stationName, setStation] = useState(green || cylinder || stations[0].name);
  const reportHeading = useRef(null);
  function inspectSetting(location) {
    setStation(location);
    reportHeading.current?.focus({ preventScroll: true });
    reportHeading.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }
  const station = stations.find(item => item.name === stationName);
  const solution = valveSolutions.find(entry => entry.start === green && entry.end === cylinder);
  function selectPair(green, cylinder) {
    const next = { green, cylinder: cylinder === green ? '' : cylinder };
    setPair(next);
    try {
      if (next.green || next.cylinder) window.sessionStorage.setItem(sessionKey, JSON.stringify(next));
      else window.sessionStorage.removeItem(sessionKey);
    } catch { /* Inputs remain usable without storage. */ }
  }
  return <div className="gorod-valve-tool">
    <div className="gk-valve-inputs">
      <div className="gorod-valve-fields">
        <label><span><i className="gk-lamp" />Green light starts at</span>
          <select className="gk-select" value={green} onChange={event => { selectPair(event.target.value, cylinder); if (event.target.value) setStation(event.target.value); }}>
            <option value="">Choose location</option>{VALVE_LOCATIONS.map(loc => <option key={loc}>{loc}</option>)}
          </select>
        </label>
        <label><span><i className="gk-lamp is-cylinder" />Master Cylinder is at</span>
          <select className="gk-select" value={cylinder} onChange={event => { selectPair(green, event.target.value); if (event.target.value) setStation(event.target.value); }}>
            <option value="">Choose location</option>{VALVE_LOCATIONS.map(loc => <option key={loc} disabled={loc === green}>{loc}</option>)}
          </select>
        </label>
      </div>
      <button type="button" className="gk-action" disabled={!green && !cylinder} onClick={() => selectPair('', '')}><FiRotateCcw aria-hidden="true" />Reset</button>
    </div>
    <section className="gk-setting-bank" aria-label="Valve settings" aria-live="polite" aria-atomic="true">
      <header><h3>Valve settings</h3><span>{solution ? '5 settings' : 'Awaiting locations'}</span></header>
      {solution ? <div className="gk-dials">{Object.entries(solution.valves).map(([location, value]) =>
        <button type="button" className="gorod-valve-setting" key={location}
          aria-label={location + ', setting ' + value + '. Show valve location'} aria-pressed={location === stationName}
          onClick={() => inspectSetting(location)}>
          <span className="gk-dial" style={{ '--turn': (value - 2) * 48 + 'deg' }}><strong>{value}</strong></span><span>{location}</span>
        </button>)}</div>
        : <p>Select both locations. Your five valve settings appear here.</p>}
      <p className="gk-cylinder-rule">Leave the whistling valve untouched. It holds the Master Code Cylinder.</p>
    </section>
    <div className="gk-station-layout">
      <section className="gk-station-atlas">
        <header><h3>Valve locations</h3><span>Select a station</span></header>
        <div className="gk-city-plan" aria-label="Stalingrad valve stations" role="group">
          {stations.map((item,i) => <button type="button" key={item.name} className="gk-plan-pin"
            style={{ left: item.x + '%', top: item.y + '%' }} aria-label={'Inspect ' + item.name}
            title={item.name} aria-pressed={station === item} onClick={() => setStation(item.name)}><span aria-hidden="true">{i + 1}</span></button>)}
        </div>
        <ZoomImage className="gk-full-map" src={map} alt="Gorod Krovi map with the six valve locations marked" width={1600} height={1040} />
      </section>
      <section className="gk-station-report" aria-label="Selected valve location">
        <header><span className="gk-label">Valve {String(stations.indexOf(station)+1).padStart(2,'0')} / 06</span><h3 ref={reportHeading} tabIndex={-1}>{station.name}</h3></header>
        <ZoomImage key={station.name} className="gk-figure" src={station.image} alt={'Marked valve at ' + station.name} width={850} height={500} />
        <p>{station.hint}</p>
        <div className="gk-station-actions">
          <button className="gk-action" type="button" aria-pressed={green === station.name} onClick={() => selectPair(station.name, cylinder)}>
            {green === station.name && <FiCheck aria-hidden="true" />}Green light here
          </button>
          <button className="gk-action" type="button" aria-pressed={cylinder === station.name} disabled={green === station.name} onClick={() => selectPair(green, station.name)}>
            {cylinder === station.name && <FiCheck aria-hidden="true" />}Cylinder here
          </button>
        </div>
      </section>
    </div>
  </div>;
}
