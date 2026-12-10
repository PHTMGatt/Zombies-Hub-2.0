import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { stepLinkHref, stepOrigin } from '../../../../shared/guide/stepLinks';
import originsGuide from '../data/originsGuide';
import { elementTabs } from './elementTabs';
import '../Styles/ComponentStyles/Nav.css';

export default function Nav() {
  const { pathname, hash, search } = useLocation();
  const guidePath = '/maps/origins';
  const current = pathname.replace(/\/$/, '');
  const selected = elementTabs.findIndex(tab => current === guidePath + (tab.path && '/' + tab.path));
  // A staff opened on its own has no quest return. A named step survives staff-to-staff navigation.
  const origin = current === guidePath && hash === '#upgrade-staffs'
    ? 'upgrade-staffs' : selected > 0 && stepOrigin(search, originsGuide)?.step.id;
  const mainLink = origin ? guidePath + '#' + origin : guidePath;
  const railStyle = selected < 0 ? undefined : {
    '--selected': selected,
    '--rail-light': `var(--origins-${elementTabs[selected].id})`,
  } as React.CSSProperties;

  return <nav className="element-rail origins-width" aria-label="Origins guide navigation" style={railStyle}>
    {elementTabs.map(({ id, path, label, suffix, Icon }) => (
      <NavLink key={id} end to={path ? stepLinkHref({ to: guidePath + '/' + path }, origin) : mainLink}
        aria-label={`${label} ${suffix}`} style={{ '--element': `var(--origins-${id})` } as React.CSSProperties}>
        <Icon aria-hidden="true" /><span>{label}<span className="element-suffix"> {suffix}</span></span>
      </NavLink>
    ))}
    {selected >= 0 && <span className="element-rail__contact" aria-hidden="true" />}
  </nav>;
}
