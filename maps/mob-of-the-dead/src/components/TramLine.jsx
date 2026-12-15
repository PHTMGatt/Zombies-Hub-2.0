import React from 'react';
import { Link } from 'react-router-dom';
import { FaPlane } from 'react-icons/fa';

// Icarus follows the selected stop, including jumps from an old bookmark.
export default function TramLine({ steps, index, stop }) {
  return (
    <nav className="mob-line" aria-label="Quest steps" style={{ '--at': (index + .5) / steps.length }}>
      <FaPlane className="mob-line__plane" aria-hidden="true" />
      <ol>
        {steps.map((step, i) => (
          <li key={step.id} data-past={i < index || undefined}>
            <Link {...stop(i)} aria-current={i === index ? 'step' : undefined}
              aria-description={'Step ' + (i + 1) + ': ' + step.title}>{step.label}</Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
