import React from 'react';
import ValveSolverTool from '../components/ValveSolverTool';
import GKMap from '../assets/GK_Map.webp';
import { gorodRun } from '../data/gorodRun';
import '../styles/ValveSolver.css';

const generator = gorodRun.find(step => step.title === 'Solve the Valve Network');

export default function ValveSolver() {
  return (
    <div className="gorod-valve-page">
      <header className="gk-sheet-head">
        <p className="gk-label">Dragon Command · Step 05</p>
        <h2>Valve Solver</h2>
        <p>Choose where the green light starts and where the Master Code Cylinder is located. The solver returns the five valve settings for that game.</p>
      </header>
      <div className="gorod-valve-workspace">
        <ValveSolverTool />
        <section className="gorod-valve-map-wrap" aria-label="Valve locations and generator">
          <a href={GKMap} target="_blank" rel="noreferrer" className="gorod-plan-link" aria-label="Open the full-size valve map in a new tab">
            <img src={GKMap} alt="Gorod Krovi map with the six valve locations marked" width="1600" height="1040" className="gorod-valve-map" />
            <span>Full-size map ↗</span>
          </a>
          <div className="gorod-generator">
            <h3>Hatchery generator</h3>
            <p>{generator.details[0]}</p>
            <p>{generator.details[1]}</p>
            <p>{generator.details[3]}</p>
          </div>
        </section>
      </div>
    </div>
  );
}
