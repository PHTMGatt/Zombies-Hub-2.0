import React from 'react';
import ValveSolverTool from '../components/ValveSolverTool';
import generatorPhoto from '../assets/gk-power-generator.webp';
import ZoomImage from '../components/ZoomImage';
import { gorodRun } from '../data/gorodRun';
import '../styles/ValveSolver.css';

const generator = gorodRun.find(step => step.title === 'Solve the Valve Network');

export default function ValveSolver() {
  return <div id="valve-network" className="gorod-valve-page">
    <header className="gk-valve-head"><h2>Valve solver</h2>
      <p>Destroy a Valkyrie beside the Hatchery generator. Find the green light and the whistling pink cylinder.</p></header>
    <ValveSolverTool />
    <details className="gk-generator"><summary>Power or restart the Hatchery generator</summary>
      <div><ZoomImage className="gk-figure" src={generatorPhoto} alt="Covered generator in the Hatchery basement" width={850} height={500} />
        <ol>{[generator.details[0],generator.details[1],generator.details[3]].map(line => <li key={line}>{line}</li>)}</ol>
      </div>
    </details>
  </div>;
}
