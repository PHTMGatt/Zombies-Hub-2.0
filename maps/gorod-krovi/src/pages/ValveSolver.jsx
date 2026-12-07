import React from 'react';
import ValveSolverTool from '../components/ValveSolverTool';
import generatorPhoto from '../assets/gk-power-generator.webp';
import ZoomImage from '../../../../shared/ui/ZoomImage';
import { gorodRun } from '../data/gorodRun';
import '../styles/ValveSolver.css';

const generator = gorodRun.find(step => step.title === 'Solve the Valve Network');

export default function ValveSolver() {
  return <div className="gorod-valve-page gk-paper">
    <header className="gk-sheet-head"><p className="gk-label">Dragon Command · Step 05</p><h2>Valve solver</h2>
      <p>Power the Hatchery generator, then match the green light and the whistling cylinder to their locations.</p>
    </header>
    <ValveSolverTool />
    <details className="gk-generator"><summary>Hatchery generator instructions</summary>
      <div><ZoomImage className="gk-figure" src={generatorPhoto} alt="Covered generator in the Hatchery basement" width={850} height={500} />
        <ol>{[generator.details[0],generator.details[1],generator.details[3]].map(line => <li key={line}>{line}</li>)}</ol>
      </div>
    </details>
  </div>;
}
