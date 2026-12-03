import React from 'react';
import { Link } from 'react-router-dom';
import LightningSwitchBoard from '../../components/LightningSwitchBoard';
import SwitchDial, { DIRECTION_ANGLE } from '../../components/SwitchDial';
import originsSpeedRun from '../../../../../shared/data/originsSpeedRun';
import { originsLightningSwitchRoute } from '../../../../../shared/data/originsLightning';
import { SWITCH_PRESSES, SWITCH_PRESS_RULE } from '../../data/lightningSwitchPresses';
import { switchWhen } from './routePlan';

const hildaless = originsSpeedRun.hildalessLightning;

export default function SpeedRunLightning() {
  return (
    <div className="speedrun-lightning">
      {/* A group, so its name is read: ARIA does not allow naming a plain paragraph. */}
      <p className="speedrun-glance" role="group" aria-label="All seven switches at a glance">
        {originsLightningSwitchRoute.map((item) => (
          <span key={item.id}>
            {item.shortLabel} <strong>×{SWITCH_PRESSES[item.id]} {item.arrow}</strong>
          </span>
        ))}
      </p>

      <LightningSwitchBoard
        extraSlot={(
          <Link to="/maps/origins/lightning-staff">
            <strong>Lightning Staff guide →</strong>
            <small>Parts, piano code, Excavation rings</small>
          </Link>
        )}
      />

      <section className="speedrun-card">
        <h2>Route order</h2>
        <ol className="speedrun-panel__steps speedrun-switch-order">
          {originsLightningSwitchRoute.map((item) => (
            <li key={item.id}>
              <div className="speedrun-step__head">
                <strong>{item.shortLabel} {item.arrow}</strong>
                {switchWhen[item.id] && <em>{switchWhen[item.id]}</em>}
              </div>
              <p>{item.speedrunNote}</p>
              <SwitchDial angle={DIRECTION_ANGLE[item.direction]} size={34} />
            </li>
          ))}
        </ol>
        <p className="speedrun-fineprint">{SWITCH_PRESS_RULE}</p>
      </section>

      <section className="speedrun-card speedrun-card--alt">
        <span className="speedrun-kicker">Advanced alternate</span>
        <h2>{hildaless.title}</h2>
        <p className="speedrun-panel__summary">{hildaless.summary}</p>
        <ol className="speedrun-panel__steps">
          {hildaless.steps.map((step) => <li key={step}>{step}</li>)}
        </ol>
        <div className="speedrun-alt-foot">
          <a href={hildaless.videoUrl} target="_blank" rel="noreferrer">Watch the hildaless demo ↗</a>
          <p>{hildaless.warning}</p>
        </div>
      </section>
    </div>
  );
}
