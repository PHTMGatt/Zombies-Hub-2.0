import React from 'react';
import { Link } from 'react-router-dom';

// The step line at the foot (the Shadows tram, Bryen 2026-12-14). In Gorod a small ember, dragon-egg orange, rides to the step you are on.
export default function StepLine({ steps, index, stop }) {
  return (
    <nav className="gks-line" aria-label="Quest steps" style={{ '--at': (index + .5) / steps.length, '--n': steps.length }}>
      <span className="gks-line__ember" aria-hidden="true" />
      <ol>
        {steps.map((step, i) => (
          <li key={step.id} data-past={i < index || undefined}>
            <Link {...stop(i)} aria-current={i === index ? 'step' : undefined} aria-description={'Step ' + (i + 1) + ': ' + step.title}>{step.label}</Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
