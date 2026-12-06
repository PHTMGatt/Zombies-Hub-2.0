import React from 'react';
import ValveSolverTool from '../components/ValveSolverTool';
import GKMap from '../assets/GK_Map.webp';
import gorodGuideSteps from '../data/gorodGuideSteps';
import '../styles/ValveSolver.css';

const valves = gorodGuideSteps.find((step) => step.id === 'valves');
// how: [generator, timer, whistling valve, cylinder → Dragon Command] (gorodRun.js "Solve the Valve Network").
const [generator, timer, whistling, cylinder] = valves.how;

/*
 * Valves tab, in the order you play it: power the generator, read the two inputs, set the five valves,
 * take the cylinder. On wide screens the map and the last two lines sit beside the solver, and the two
 * columns finish together: before you pick, the empty result box fills the solver's column; with settings
 * showing, the solver is about the map column's height. The map legend already names each valve spot, so
 * the result rows show those hints only when the map is not beside them.
 */
export default function ValveSolver() {
  return (
    <div className="gk-page gk-valves gorod-valve-page">
      <header className="gk-page__head">
        <h2>Valve Solver</h2>
        <p>{valves.goal}</p>
      </header>

      <ol className="gk-valves__steps">
        <li>{generator} {timer}</li>
        {/* CoD Wiki (2026-11-26): the whistling valve holds the cylinder; the green one is where the light starts. */}
        <li>Note which valve is lit green. {whistling}</li>
      </ol>

      <div className="gk-valves__grid">
        <ValveSolverTool />
        <div className="gk-valves__side">
          <figure className="gk-valves__map">
            <img
              src={GKMap}
              alt="Gorod Krovi map with the six valve locations marked"
              width="1600"
              height="1040"
            />
          </figure>
          <p className="gk-valves__after">{cylinder}</p>
          {valves.problems.map((line) => <p className="gk-valves__note" key={line}>{line}</p>)}
        </div>
      </div>
    </div>
  );
}
