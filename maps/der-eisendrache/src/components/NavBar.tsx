import React from 'react';
import { NavLink } from 'react-router-dom';
import BowSigil from './BowSigil';
import { bowList } from '../data/bowGuides';

/*
 * Five tabs, from the egg (Bryen 2026-11-17: max 5): the Main Guide and the four bow quests. Each bow tab is a
 * hanging banner in that bow's own code colour with its own sigil; the Main Guide banner is snow.
 * Old tabs (/bows, /wisps, /parts, /boss, /step-details) redirect to their step on the Main Guide.
 */
const BASE = '/maps/der-eisendrache';

const TABS = [
  { id: 'main', label: 'Main Guide', short: 'Guide', to: BASE, tone: undefined },
  ...bowList.map((bow) => ({ id: bow.id, label: bow.shortName, short: bow.label, to: `${BASE}/bows/${bow.path}`, tone: bow.tone })),
] as const;

const NavBar: React.FC = () => (
  <nav className="de-tabs" aria-label="Der Eisendrache guide navigation">
    <ul className="de-tabs__row">
      {TABS.map(({ id, label, short, to, tone }) => (
        <li key={id}>
          <NavLink
            to={to}
            end={id === 'main'}
            className="de-tab"
            style={tone ? ({ '--tab': tone } as React.CSSProperties) : undefined}
          >
            <BowSigil bow={id} className="de-tab__sigil" />
            <span className="de-tab__full">{label}</span>
            <span className="de-tab__short">{short}</span>
          </NavLink>
        </li>
      ))}
    </ul>
  </nav>
);

export default NavBar;
