import React, { useLayoutEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

// Both the monitor and the arena are linkable by their original section IDs.
export default function RouteTabs({ tabs, fallback = 0, label, children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const buttons = useRef([]);
  const index = tabs.findIndex(tab => '#' + tab.id === location.hash);
  const routeTab = index < 0 ? fallback : index;
  const [active, setActive] = useState(routeTab);
  useLayoutEffect(() => setActive(routeTab), [routeTab]);
  function select(i) {
    if (i === active) return;
    setActive(i);
    navigate({ pathname: location.pathname, search: location.search, hash: tabs[i].id },
      { state: { inPlaceSelection: true }, preventScrollReset: true });
  }
  function move(event) {
    const keys = { ArrowLeft: (active + tabs.length - 1) % tabs.length, ArrowRight: (active + 1) % tabs.length, Home: 0, End: tabs.length - 1 };
    if (!(event.key in keys)) return;
    event.preventDefault();
    select(keys[event.key]);
    buttons.current[keys[event.key]]?.focus();
  }
  return <>
    <div className="gk-switches" role="tablist" aria-label={label} onKeyDown={move}>
      {tabs.map((tab,i) => <button key={tab.id} ref={node => { buttons.current[i] = node; }}
        type="button" id={'tab-' + tab.id} role="tab" aria-controls={tab.id} aria-selected={i === active}
        tabIndex={active === i ? 0 : -1} onClick={() => select(i)}>{tab.label}</button>)}
    </div>
    {tabs.map((tab,i) => <section key={tab.id} role="tabpanel" id={tab.id} tabIndex={0}
      aria-labelledby={'tab-' + tab.id} hidden={active !== i}>{children[i]}</section>)}
  </>;
}
