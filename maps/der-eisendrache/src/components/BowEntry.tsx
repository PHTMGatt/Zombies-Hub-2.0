import React from 'react';
import { Link } from 'react-router-dom';
import { upgrades } from '../data/armory';
import { bowLandmarks, bowLookups } from '../data/bowLandmarks';
import useBowNote, { useBowStage } from '../data/useBowNote';

type Entry = (typeof upgrades)[number];

export default function BowEntry({ item, to, compact = false }: { item: Entry; to: string; compact?: boolean }) {
  const { path, art, guide } = item;
  const stage = useBowStage(guide.id, path);
  const [claimed] = useBowNote('zh-de-bow-claimed-' + guide.id);
  const status = claimed === true ? 'Collected' : stage ? 'Resume · ' + bowLandmarks[stage] : '';
  const caption = React.useId();
  const entry = <Link to={stage ? to + '#bow-' + stage : to}
    aria-label={guide.shortName} aria-describedby={status ? caption : undefined}
    className={compact ? undefined : 'castle-armory__item'} data-element={guide.id}
    data-step-link={compact ? '' : undefined}>
    <img src={art} alt="" width={compact ? 100 : 145} height={compact ? 62 : 76} />
    <span><strong>{guide.shortName}</strong>{status && <small id={caption}>{status}</small>}</span>
    {!compact && <span className="castle-arrow" aria-hidden="true">→</span>}
  </Link>;
  if (compact) return entry;
  const lookup = to + (to.includes('?') ? '&' : '?') + 'lookup=1';
  return <div className="castle-armory__row" data-element={guide.id}>
    {entry}
    <div className="castle-armory__lookups" role="group" aria-label={guide.shortName + ' quick references'}>
      {bowLookups[path].map(id => <Link key={id} to={lookup + '#bow-' + id}
        aria-label={bowLandmarks[id] + ' for ' + guide.shortName}>{bowLandmarks[id]}</Link>)}
    </div>
  </div>;
}
