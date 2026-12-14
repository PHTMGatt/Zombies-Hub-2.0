import React, { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { IoClose } from 'react-icons/io5';
import GuideReferences from './GuideReferences';
import './quest-reference.css';

// Preserve the original link for bookmarks, modified clicks and browsers without native dialogs.
export default function QuestReferenceLink({ reference, photo, map, ...link }) {
  const [open, setOpen] = useState(false);
  const dialog = useRef(null);
  const trigger = useRef(null);
  const titleId = useId();
  useEffect(() => {
    if (!open) return;
    const node = dialog.current;
    node.showModal();
    return () => { if (node.open) node.close(); };
  }, [open]);

  function read(event) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey ||
        typeof window.HTMLDialogElement?.prototype.showModal !== 'function') return;
    event.preventDefault();
    trigger.current = event.currentTarget;
    setOpen(true);
  }

  function dismiss() {
    dialog.current?.close();
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }

  if (!reference) return <Link {...link} />;
  const refs = reference.refs ?? [];
  const mainRefs = refs.filter(ref => ref.label !== 'Checklist');
  const visibleRefs = mainRefs.length ? mainRefs : refs;
  const primary = visibleRefs.slice(0, 3);
  const additional = visibleRefs.slice(3);
  return <>
    <Link {...link} aria-haspopup="dialog" onClick={read} />
    {open && createPortal(
      <dialog ref={dialog} className="quest-reference" data-map={map} aria-labelledby={titleId}
        onCancel={event => { event.preventDefault(); dismiss(); }}
        onClick={event => { if (event.target === dialog.current) dismiss(); }}>
        <article>
          <header><h2 id={titleId}>{reference.title}</h2>
            <button type="button" onClick={dismiss} aria-label="Close step reference" autoFocus><IoClose aria-hidden="true" /></button>
          </header>
          <div className="quest-reference__scroll">
            {photo && <img className="quest-reference__photo" src={photo.src} alt={photo.alt} />}
            {reference.goal && <p className="quest-reference__goal">{reference.goal}</p>}
            {reference.critical?.map(text => <p className="quest-reference__caution" key={text}>{text}</p>)}
            {primary.length ? <GuideReferences refs={primary} /> : reference.how?.length > 0 &&
              <ol>{reference.how.map(line => <li key={line}>{line}</li>)}</ol>}
            {additional.length > 0 && <details className="quest-reference__extra">
              <summary>More on this step</summary><GuideReferences refs={additional} />
            </details>}
            <Link className="quest-reference__source" to={link.to}>Full instructions <span aria-hidden="true">→</span></Link>
          </div>
        </article>
      </dialog>, document.body
    )}
  </>;
}
