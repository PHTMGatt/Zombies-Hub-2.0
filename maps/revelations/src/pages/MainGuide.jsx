import React, { useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import { read, write } from '../../../../shared/storage';
import stepReferences from '../data/stepDetails';
import { stepLinkHref } from '../../../../shared/guide/stepLinks';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import steps from '../data/revGuideSteps';
import godMaskPortrait from '../assets/mannequins/apothicon.webp';
import '../styles/MainGuide.css';

const base = '/maps/revelations';
const resumeKey = 'zh-rev-quest-step';
const stepUrl = step => base + '#' + step.id;
const selectionState = { inPlaceSelection: true };
const number = index => String(index + 1).padStart(2, '0');
const tombstones = stepReferences.find(step => step.id === 'engines').refs.find(ref => ref.type === 'sequence');

export default function MainGuide() {
  const { hash, key, pathname, search, state } = useLocation();
  const arrivalKey = useRef(key);
  // Returning from a reference focuses the article. The index and picker keep focus during local selection.
  useHashFocus(key === arrivalKey.current || !state?.inPlaceSelection);
  const navigate = useNavigate();
  const guideRef = useRef(null);
  const legacyRef = new URLSearchParams(search).get('ref');
  const requested = hash.slice(1) || legacyRef || state?.revQuestStep || read(resumeKey, null);
  const matchedIndex = steps.findIndex(item => item.id === requested);
  const index = Math.max(0, matchedIndex);
  const step = steps[index];
  const refs = stepReferences.find(item => item.id === step.id)?.refs ?? [];
  const sequence = step.id === 'engines' && tombstones;
  const note = refs.find(ref => ref.type === 'custom');

  // Next onto the last step and Previous onto the first remove the link the keyboard was on.
  // Focus then falls to the page, so hand it to the step that just opened.
  useEffect(() => {
    if (!state?.inPlaceSelection || document.activeElement !== document.body) return;
    const article = document.getElementById(step.id);
    if (!article) return;
    if (!article.hasAttribute('tabindex')) {
      article.setAttribute('tabindex', '-1');
      article.style.outline = 'none';
    }
    article.focus({ preventScroll: true });
  }, [state, step.id]);

  useEffect(() => {
    if (legacyRef) return; // The app converts the old ?ref link to an explicit step fragment.
    if (!hash && state?.revQuestStep !== step.id) {
      // Remember what this bare URL showed so Back restores it even after another step was saved.
      navigate({ pathname, search }, { replace: true, state: { ...state, revQuestStep: step.id } });
    } else if (matchedIndex !== -1) {
      write(resumeKey, step.id);
    }
  }, [hash, legacyRef, matchedIndex, navigate, pathname, search, state, step.id]);

  useEffect(() => {
    const guide = guideRef.current;
    const release = () => guide.style.removeProperty('min-height');
    const releaseAtTop = () => { if (window.scrollY === 0) release(); };
    window.addEventListener('resize', release);
    window.addEventListener('scroll', releaseAtTop, { passive: true });
    return () => {
      window.removeEventListener('resize', release);
      window.removeEventListener('scroll', releaseAtTop);
    };
  }, []);

  // At the foot of a long step the browser would clamp scrollY when a shorter step replaces it.
  // Retain only the space already visible below the cursor, allowing longer articles to grow normally.
  function keepVisibleSpace() {
    if (window.scrollY === 0) return;
    const guide = guideRef.current;
    const outsideGuide = document.documentElement.scrollHeight - guide.offsetHeight;
    const required = window.scrollY + document.documentElement.clientHeight - outsideGuide;
    guide.style.minHeight = Math.max(0, Math.ceil(required) + 1) + 'px';
  }

  return (
    <div className="rev-page rev-main-guide" ref={guideRef}>
      <header className="rev-intro">
        <h2>For The Good Of All</h2>
        <p>Summon S.O.P.H.I.A. and defeat the Shadowman.
          {' '}Complete the earlier Black Ops III main quests to also earn <em>“A Better Tomorrow.”</em></p>
      </header>
      <div className="rev-quest">
        <aside className="rev-quest-rail">
          <nav className="rev-quest-index" aria-label="Quest steps">
            {steps.map((item, i) => (
              <Link key={item.id} to={stepUrl(item)} state={selectionState} onClick={keepVisibleSpace} aria-current={i === index ? 'step' : undefined}>
                <span>{number(i)}</span>{item.title}
              </Link>
            ))}
          </nav>
          <select className="rev-quest-select" aria-label="Quest step" value={step.id}
            onChange={event => {
              keepVisibleSpace();
              navigate(base + '#' + event.target.value, { state: selectionState });
            }}>
            {steps.map((item, i) => <option key={item.id} value={item.id}>{number(i)} · {item.title}</option>)}
          </select>
        </aside>
        <div className="rev-quest-focus">
          <article className="rev-current-step" id={step.id} style={{ '--quest-progress': ((index + 1) / steps.length) * 100 + '%' }} aria-labelledby="rev-current-heading">
            <div className="rev-step-art" key={step.id}>
              <span className="rev-step-count">Step {number(index)} / {steps.length}</span>
              <h3 id="rev-current-heading" aria-label={'Step ' + (index + 1) + ': ' + step.title}>{step.title}</h3>
            </div>
            <div className="rev-step-copy">
              <p className="rev-step-lead">{step.goal}</p>
              {sequence && <p className="rev-sequence" role="group" aria-label={'Tombstone order ' + sequence.items.join(', ')}>
                {sequence.items.map(value => <span key={value} aria-hidden="true">{value}</span>)}
              </p>}
              {sequence && <p className="rev-step-cue">{sequence.note}</p>}
              <ul className="rev-step-actions">{step.actions.map(action => <li key={action}>{action}</li>)}</ul>
              {step.cue && <p className="rev-step-tip">{step.cue}</p>}
              {note?.render()}
              {step.links?.map(link => <Link className="rev-step-reference" key={link.to} to={stepLinkHref(link, step.id)} data-step-link={link.section ?? ''}>
                {link.label}<span aria-hidden="true"> ↗</span>
              </Link>)}
              {step.id === 'boss' && <CompleteEasterEgg mapId="revelations" />}
            </div>
            <div className="rev-step-turn">
              {index > 0 && <Link to={stepUrl(steps[index - 1])} state={selectionState} onClick={keepVisibleSpace} rel="prev">← Previous</Link>}
              {index < steps.length - 1 && <Link to={stepUrl(steps[index + 1])} state={selectionState} onClick={keepVisibleSpace} rel="next">Next <span>· {steps[index + 1].title}</span> →</Link>}
            </div>
          </article>
          <Link className="rev-headgear-link" to={stepLinkHref({ to: base + '/helmets' }, step.id)}>
            <span className="rev-headgear-portrait">
              <img src={godMaskPortrait} width="48" height="48" alt="" />
            </span>
            <span><b>Masks &amp; Helmets</b><small>God Mask &amp; seven more</small></span>
            <span className="rev-headgear-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
      <ol className="rev-print-guide">
        {steps.map(item => <li key={item.id}>
          <strong>{item.title}</strong>
          <p>{item.goal} {item.id === 'engines' && tombstones.items.join(' → ')}</p>
          {item.actions.map(action => <p key={action}>{action}</p>)}
          {item.cue && <p>{item.cue}</p>}
        </li>)}
      </ol>
    </div>
  );
}
