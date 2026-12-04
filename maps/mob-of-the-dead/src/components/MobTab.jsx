import React from 'react';
import Marked from './Marked';
import '../styles/MobTab.css';

/*
 * One specialist tab: a title and plain panels at their natural height (Bryen, 2026-12-03: "Panels are sized
 * naturally around their content", no forced equal cards, no boxes around tools). Each tab places its panels on a
 * desktop grid through data-area; phones stack them in reading order.
 */
export function MobTabPage({ title, layout, children }) {
  return (
    <div className={`mob-tab-page mob-tab-page--${layout}`}>
      <h2 className="mob-tab-page__title">{title}</h2>
      <div className="mob-tab-page__grid">{children}</div>
    </div>
  );
}

export function Block({ id, title, area, children }) {
  return (
    <section className="mob-block" id={id} data-area={area} aria-labelledby={`${id}-title`}>
      <h3 className="mob-block__title" id={`${id}-title`}>{title}</h3>
      {children}
    </section>
  );
}

function Ref({ item }) {
  const label = item.label ? <p className="mob-ref__label">{item.label}</p> : null;
  if (item.type === 'list') {
    return (
      <>
        {label}
        <ul className={`mob-list${item.layout === 'row' ? ' mob-list--row' : ''}`}>{item.items.map((line) => <li key={line}><Marked text={line} /></li>)}</ul>
      </>
    );
  }
  if (item.type === 'sequence') {
    return (
      <>
        {label}
        <ol className="mob-seq">{item.items.map((line) => <li key={line}><Marked text={line} /></li>)}</ol>
        {item.note && <p className="mob-detail__line mob-detail__line--note"><Marked text={item.note} /></p>}
      </>
    );
  }
  if (item.type === 'facts') {
    const List = item.ordered ? 'ol' : 'ul';
    return (
      <>
        {label}
        <List className={`mob-facts${item.ordered ? ' mob-facts--ordered' : ''}`}>
          {item.items.map(({ k, v }) => (
            <li key={k}>
              <span className="mob-facts__k">{k}</span>
              <span className="mob-facts__v"><Marked text={v} /></span>
            </li>
          ))}
        </List>
      </>
    );
  }
  return null;
}

// A step's how-to (stepDetails.js) in the order the panel needs. Notes (problems) stay plain text.
export function Detail({ entry, order = ['critical', 'refs', 'how', 'problems'] }) {
  return order.map((part) => {
    if (part === 'critical') return entry.critical?.map((line) => <p key={line} className="mob-detail__key"><Marked text={line} /></p>);
    if (part === 'how') return entry.how?.map((line) => <p key={line} className="mob-detail__line"><Marked text={line} /></p>);
    if (part === 'refs') return entry.refs?.map((item, index) => <Ref key={`${entry.id}-ref-${index}`} item={item} />);
    if (part === 'problems' && entry.problems?.length) {
      return <ul key="notes" className="mob-notes">{entry.problems.map((line) => <li key={line}>{line}</li>)}</ul>;
    }
    return null;
  });
}
