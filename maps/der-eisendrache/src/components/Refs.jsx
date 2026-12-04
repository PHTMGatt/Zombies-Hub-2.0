import React from 'react';
import { Link } from 'react-router-dom';
import { stepLinkHref } from '../../../../shared/guide/stepLinks';
import BowSigil from './BowSigil';
import SafeCodeNote, { SafeCodeReadout } from './SafeCodeNote';

/*
 * The facts beside a step (Main Guide) or beside a bow quest (bow tabs): one plain slab, the reference types the
 * guide data uses. Every string stays one text node, so the content-preservation smoke can still find it.
 * Bow colours appear only where a bow is meant (the quest rows, the circle tint key). Labels are plain text, not
 * headings: a step's only heading is its title (search and deep links read it).
 */
const toneStyle = (tone) => (tone ? { '--tone': tone } : undefined);

function Facts({ refItem, stepId }) {
  return (
    <dl className="de-kv">
      {refItem.items.map((item) => (
        <div className={`de-kv__row${item.tone ? ' is-toned' : ''}`} key={`${item.k}-${item.v}`} style={toneStyle(item.tone)}>
          <dt>
            {item.sigil && <BowSigil bow={item.sigil} className="de-kv__sigil" />}
            {item.k}
          </dt>
          <dd>
            {item.to
              ? <Link to={stepLinkHref({ to: item.to }, stepId)} data-step-link="">{item.v}</Link>
              : item.v}
            {item.note && <span className="de-kv__note">{item.note}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

// "Upgrade your bow": one row per quest, each opening its bow tab (and offering "Back to step 2" there).
function Quests({ refItem, stepId }) {
  return (
    <ul className="de-quests">
      {refItem.tabs.map((tab) => {
        const facts = tab.refs.find((r) => r.type === 'facts')?.items ?? [];
        const fact = (k) => facts.find((item) => item.k === k)?.v;
        const link = tab.links[0];
        return (
          <li key={tab.id} style={toneStyle(tab.tone)}>
            <Link className="de-quest" to={stepLinkHref(link, stepId)} data-step-link={link.section ?? ''}>
              <BowSigil bow={tab.id} className="de-quest__sigil" />
              <span className="de-quest__name">{tab.label}</span>
              <span className="de-quest__start">{fact('Start')}</span>
              <span className="de-quest__level">{fact('Difficulty')}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function Spots({ refItem }) {
  return (
    <ul className="de-list de-list--spots">
      {refItem.items.map((item) => (
        <li key={item}>
          <span className="de-list__place">{item}</span>
          <ul className="de-spots">{refItem.spots[item].map((spot) => <li key={spot}>{spot}</li>)}</ul>
        </li>
      ))}
    </ul>
  );
}

const CUSTOM = {
  'safe-code': SafeCodeNote,
  'safe-code-readout': SafeCodeReadout,
};

export function Ref({ refItem, stepId }) {
  const { type, label } = refItem;
  let body = null;
  if (type === 'facts') body = <Facts refItem={refItem} stepId={stepId} />;
  else if (type === 'tabs') body = <Quests refItem={refItem} stepId={stepId} />;
  else if ((type === 'chips' || type === 'list') && refItem.spots) body = <Spots refItem={refItem} />;
  else if (type === 'chips' || type === 'list') {
    // A list may carry a sigil on every item (step 1's three dragons carry the dragon head).
    body = (
      <ul className={`de-list${refItem.sigil ? ' de-list--sigil' : ''}`}>
        {refItem.items.map((item) => (
          <li key={item}>{refItem.sigil && <BowSigil bow={refItem.sigil} className="de-list__sigil" />}{item}</li>
        ))}
      </ul>
    );
  }
  else if (type === 'sequence') {
    body = (
      <>
        <ol className="de-seq">{refItem.items.map((item, index) => <li key={`${index}-${item}`}>{item}</li>)}</ol>
        {refItem.note && <p className="de-seq__note">{refItem.note}</p>}
      </>
    );
  } else if (type === 'custom') {
    const Custom = CUSTOM[refItem.key];
    return Custom ? <div className="de-ref de-ref--tool"><Custom /></div> : null;
  }
  if (!body) return null;
  return (
    <div className={`de-ref de-ref--${type}`}>
      {label && type !== 'tabs' && <p className="de-ref__label">{label}</p>}
      {body}
    </div>
  );
}

export default function Refs({ refs, stepId }) {
  return refs.map((refItem, index) => <Ref refItem={refItem} stepId={stepId} key={`${refItem.type}-${refItem.label ?? refItem.key ?? index}`} />);
}
