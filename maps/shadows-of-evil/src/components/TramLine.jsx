import React from 'react';
import { Link } from 'react-router-dom';

export const SHORT = { rituals: 'Rituals', sword: 'Sword', pap: 'Pack-a-Punch', upgrade: 'Red circles', flag: 'Flag', shadowman: 'Shadowman', finale: 'Train finale' };

// The Morg City tram runs the quest: each stop is a step, and the car rides to the one you are on.
export default function TramLine({ steps, index, stop, label = 'Quest steps' }) {
  return (
    <nav className="soe-line" aria-label={label} style={{ '--at': (index + .5) / steps.length, '--n': steps.length }}>
      <svg className="soe-line__tram" viewBox="0 0 92 40" aria-hidden="true">
        <path d="M30 4h32l5 5H25z" fill="#4b2a2c" /><rect x="5" y="9" width="82" height="24" rx="5" fill="#8d3a35" /><path d="M5 25h82v3H5z" fill="#e3b06c" />
        <path d="M12 13h12v9H12zM28 13h12v9H28zM44 13h12v9H44zM60 13h12v9H60z" fill="#ffe2a1" /><path d="M76 13h7v9h-7z" fill="#fff6d8" />
        <circle cx="22" cy="34" r="4.5" fill="#191316" stroke="#b98a62" /><circle cx="70" cy="34" r="4.5" fill="#191316" stroke="#b98a62" />
      </svg>
      <ol>
        {steps.map((step, i) => (
          <li key={step.id} data-past={i < index || undefined}>
            <Link {...stop(i)} aria-current={i === index ? 'step' : undefined} aria-description={'Step ' + (i + 1) + ': ' + step.title}>{step.label ?? SHORT[step.id]}</Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
