import React, { useMemo, useState } from 'react';
import { GiValve } from 'react-icons/gi';
import valveSolutions from '../data/valveSolutions';

export const VALVE_LOCATIONS = [
  'Dragon Command',
  'Infirmary',
  'Armory',
  'Department Store',
  'Supply Depot',
  'Tank Factory',
];

// Where each valve sits, as labelled on the valve map legend (GK_Map.webp).
export const VALVE_HINTS = {
  'Dragon Command': 'Up stairs, turn right, opposite S.O.P.H.I.A.',
  Infirmary: 'Middle level, next to the bunk bed',
  Armory: 'Top floor, opposite the 500-point bridge',
  'Department Store': 'Top floor, next to the staircase',
  'Supply Depot': 'Ground floor, under the balcony',
  'Tank Factory': 'Ground floor, opposite the metal walkways',
};

// The map legend's own marker colours (GK_Map.webp), so a result row matches its dot on the map.
export const VALVE_COLORS = {
  'Dragon Command': '#ff3045',
  Armory: '#ff9c22',
  'Supply Depot': '#ffe42a',
  Infirmary: '#2fbf57',
  'Tank Factory': '#33d9f0',
  'Department Store': '#9a5cff',
};

const SETTINGS = [1, 2, 3];
const dot = (location) => (location ? { '--valve': VALVE_COLORS[location] } : undefined);

/*
 * The valve solver: pick where the green light starts and where the Master Code Cylinder is, get the five
 * valve settings. Each result row shows the valve's three positions with its setting lit in the valve's map
 * colour; the cylinder's own (whistling) valve is listed last as the one to leave alone.
 */
export default function ValveSolverTool() {
  const [greenValve, setGreenValve] = useState('');
  const [cylinderLocation, setCylinderLocation] = useState('');

  const solution = useMemo(() => {
    if (!greenValve || !cylinderLocation) return null;
    return valveSolutions.find((entry) => entry.start === greenValve && entry.end === cylinderLocation) || null;
  }, [greenValve, cylinderLocation]);

  const reset = () => {
    setGreenValve('');
    setCylinderLocation('');
  };

  return (
    <div className="gorod-valve-tool">
      {/* Just the two inputs on this row, so each select keeps the room to show "Department Store";
          Reset sits with the result it clears. */}
      <div className="gorod-valve-controls">
        <div className="gorod-valve-fields">
          <label className="gorod-valve-field is-green" style={dot(greenValve)}>
            <span>Green light starts at</span>
            <select
              value={greenValve}
              onChange={(e) => {
                setGreenValve(e.target.value);
                if (e.target.value === cylinderLocation) setCylinderLocation('');
              }}
            >
              <option value="">Choose location</option>
              {VALVE_LOCATIONS.map((loc) => <option key={loc} value={loc}>{loc}</option>)}
            </select>
          </label>

          <label className="gorod-valve-field is-cylinder" style={dot(cylinderLocation)}>
            <span>Master Cylinder is at</span>
            <select value={cylinderLocation} onChange={(e) => setCylinderLocation(e.target.value)}>
              <option value="">Choose location</option>
              {/* The cylinder is never behind the green-lit valve, so that pair has no solution. */}
              {VALVE_LOCATIONS.map((loc) => <option key={loc} value={loc} disabled={loc === greenValve}>{loc}</option>)}
            </select>
          </label>
        </div>
      </div>

      {!greenValve || !cylinderLocation ? (
        <div className="gorod-valve-empty">
          {/* Shown only where the empty box fills the column beside the map (ValveSolver.css). */}
          <GiValve className="gorod-valve-empty__icon" aria-hidden="true" focusable="false" />
          <strong>Select both locations.</strong>
          <span>Your five valve settings appear here.</span>
        </div>
      ) : solution ? (
        <div className="gorod-valve-solution" aria-live="polite">
          <div className="gorod-valve-solution__head">
            <p className="gorod-valve-solution__route">
              <span style={dot(greenValve)}>{greenValve}</span> → <span style={dot(cylinderLocation)}>{cylinderLocation}</span>
            </p>
            <button type="button" className="gorod-valve-reset" onClick={reset}>Reset</button>
          </div>
          <ol className="gorod-valve-setting-grid">
            {Object.entries(solution.valves).map(([location, setting]) => (
              <li className="gorod-valve-setting" key={location} style={dot(location)}>
                <span className="gorod-valve-setting__location">
                  {location}
                  {VALVE_HINTS[location] && <small>{VALVE_HINTS[location]}</small>}
                </span>
                <span className="gorod-valve-dial" aria-label={`Setting ${setting}`} role="img">
                  {SETTINGS.map((position) => (position === setting
                    ? <strong key={position} aria-hidden="true">{position}</strong>
                    : <span key={position} aria-hidden="true">{position}</span>))}
                </span>
              </li>
            ))}
            <li className="gorod-valve-setting is-cylinder" style={dot(cylinderLocation)}>
              <span className="gorod-valve-setting__location">
                {cylinderLocation}
                {VALVE_HINTS[cylinderLocation] && <small>{VALVE_HINTS[cylinderLocation]}</small>}
              </span>
              <span className="gorod-valve-leave">Leave it: whistling valve</span>
            </li>
          </ol>
        </div>
      ) : (
        <div className="gorod-valve-empty is-error" aria-live="polite">
          <strong>No stored solution for that combination.</strong>
          <span>Double-check the two locations before changing valves in-game.</span>
          <button type="button" className="gorod-valve-reset" onClick={reset}>Reset</button>
        </div>
      )}
    </div>
  );
}
