import React from 'react';
import { BASE, IslandReferenceLink, cogRoutes } from './IslandField';
import { useIslandRun } from './IslandRun';

export function CollectCog({ index }) {
  const { cogs, toggleCog } = useIslandRun();
  return <button type="button" className="cog-collect" aria-pressed={cogs[index]} aria-label={`Collect ${cogRoutes[index].name} cog`} onClick={() => toggleCog(index)}>
    <span className="cog-check" aria-hidden="true">{cogs[index] ? '✓' : '+'}</span><span>{cogs[index] ? 'Collected' : 'Collect'}</span>
  </button>;
}

export default function CogRack() {
  const { cogs, rounds } = useIslandRun();
  const found = cogs.filter(Boolean).length;
  const shellFound = rounds.slice(0, 3).includes(4);
  const requirements = ['Anywhere But Here!', shellFound ? 'Shell harvested · load cannon' : 'Blue-water shell plant', 'Trials + electrified shield'];
  return <section className="cog-rack" aria-labelledby="elevator-cogs">
    <div className="cog-rack-heading"><h2 id="elevator-cogs">Elevator cogs</h2><span>Any order</span></div>
    <div className="cog-rack-list">{cogRoutes.map((cog, i) => <div className="cog-rack-row" key={cog.name}>
      <IslandReferenceLink fallbackOrigin="elevator-cogs" to={`${BASE}/cogs/${i + 1}`} aria-label={`${cog.name} cog guide`}>
        <span><small>{cog.place}</small><strong>{cog.name}</strong><em>{requirements[i]}</em></span>
      </IslandReferenceLink>
      <CollectCog index={i} />
    </div>)}</div>
    <div className="cog-inventory"><strong aria-live="polite">{found}/3 recovered</strong>
      <IslandReferenceLink fallbackOrigin="elevator-cogs" to={BASE + (found === 3 ? '/elevator-battle' : '/reveal-blueprint')}>{found === 3 ? 'Elevator descent' : 'Reveal the machinery'} <span aria-hidden="true">→</span></IslandReferenceLink>
    </div>
  </section>;
}
