import React from 'react';
import { Link } from 'react-router-dom';
import SpeedRunSwitchMap from '../../components/SpeedRunSwitchMap';
import originsSpeedRun from '../../../../../shared/data/originsSpeedRun';
import { originsLightningSwitchRoute as switches, originsLightningSwitchVerification as verification } from '../../../../../shared/data/originsLightning';

const hildaless = originsSpeedRun.hildalessLightning;

export default function SpeedRunLightning() {
  return (
    <div className="speedrun-lightning">
      <div className="speedrun-lightning__grid">
        <SpeedRunSwitchMap />
        <section className="speedrun-card">
          <div className="speedrun-card__heading"><h2>Route order</h2><span>Match-start turns</span></div>
          <ol className="speedrun-switch-order">
            {switches.map((item, i) => <li key={item.id}>
              <details>
                <summary>
                  <span className="speedrun-order-index">{String(i + 1).padStart(2, '0')}</span>
                  <strong>{item.shortLabel}</strong>
                  <span className="speedrun-order-target">{item.arrow} {item.direction} <b>×{item.turnsFromUntouched}</b></span>
                </summary>
                <p>{item.location}. {item.speedrunNote}</p>
              </details>
            </li>)}
          </ol>
          <p className="speedrun-fineprint">{verification.clickRule}</p>
          <Link className="speedrun-callout" to="/maps/origins/lightning-staff">Lightning Staff guide →</Link>
        </section>
      </div>
      <section className="speedrun-card speedrun-card--alt">
        <div className="speedrun-card__heading"><h2>{hildaless.title}</h2><a href={hildaless.videoUrl} target="_blank" rel="noreferrer">Watch demo ↗</a></div>
        <p>{hildaless.summary}</p>
        <details className="speedrun-alt-details"><summary>Movement &amp; timing</summary>
          <ol className="speedrun-panel__steps">{hildaless.steps.map(step => <li key={step}>{step}</li>)}</ol>
          <p>{hildaless.warning}</p>
        </details>
      </section>
      <p className="speedrun-fineprint">{verification.note}</p>
    </div>
  );
}
