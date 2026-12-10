import React from 'react';
import { Link } from 'react-router-dom';
import { upgrades } from '../data/armory';
import { bowLandmarks } from '../data/bowLandmarks';
import useBowNote, { useBowStage } from '../data/useBowNote';

type Entry = (typeof upgrades)[number];

export default function BowEntry({ item, to, compact = false }: { item: Entry; to: string; compact?: boolean }) {
  const { path, art, guide } = item;
  const stage = useBowStage(guide.id, path);
  const [claimed] = useBowNote('zh-de-bow-claimed-' + guide.id);
  const status = claimed === true ? 'Collected' : stage ? 'Resume · ' + bowLandmarks[stage] : '';
  const caption = React.useId();
  return <Link to={stage ? to + '#bow-' + stage : to}
    aria-label={guide.shortName} aria-describedby={status ? caption : undefined}
    className={compact ? undefined : 'castle-armory__item'} data-element={guide.id}
    data-step-link={compact ? '' : undefined}>
    <img src={art} alt="" width={compact ? 100 : 145} height={compact ? 62 : 76} />
    <span><strong>{guide.shortName}</strong>{status && <small id={caption}>{status}</small>}</span>
  </Link>;
}
