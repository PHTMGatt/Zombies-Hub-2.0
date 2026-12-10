import React, { useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import { stepLinkHref } from '../../../../shared/guide/stepLinks';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import SafeCodeNote from '../components/SafeCodeNote';
import TerminalMemory from '../components/TerminalMemory';
import { TintKey, WispHits } from '../components/QuestTools';
import { bowLobbyRule } from '../data/bowReferences';
import deGuideSteps from '../data/deGuideSteps';
import useQuestRun from '../data/questRun';
import '../styles/pages/HomeFlat.css';

const base = '/maps/der-eisendrache';
type Cue = { title: string; goal: string; link?: { to: string; label: string; section?: string } };
const cues: Record<string, Cue> = {
  'base-bow': { title: 'Wrath of the Ancients', goal: 'Feed the three dragons. Collect the bow in the Family Crypt.',
    link: { to: base + '/bows/base', label: 'Dragon locations' } },
  'upgrade-bow': { title: 'Upgrade the bow', goal: bowLobbyRule,
    link: { to: base + '/bows', label: 'Bow upgrades' } },
  gear: { title: 'Prime the Death Ray', goal: 'Activate the Death Ray once. Build a Ragnarok DG-4 for each player before the boss.',
    link: { to: base + '/parts', section: 'ragnarok-build', label: 'Ragnarok parts' } },
  'first-wisps': { title: 'First wisp cycle', goal: 'Use uncharged base-bow shots on the six prongs. Hit four sparks with an upgraded bow this round. Take the purple teleporter together.',
    link: { to: base + '/wisps', section: 'de-wisp-objects', label: '8 wisp locations' } },
  'past-lab-1': { title: 'Past lab · Groph’s code', goal: 'Take the blue canister and small fuses. Record the safe symbols from top to bottom.' },
  'death-ray-safe': { title: 'Death Ray · open the safe', goal: 'Fit the fuses. Set Protect and enter the code at Clock Tower this round. Take the key card, fit both coils and set Destroy.' },
  'simon-vril': { title: 'Simon Says terminals', goal: 'Set the Death Ray to Destroy. Match each top symbol to the lower screen that first showed it. Keep going until the console shuts down.' },
  'second-wisps': { title: 'Second wisp cycle · Keeper Stone', goal: 'On the next-round growl, hit four sparks and teleport together. Use the key card beside the Kronorium, then take the stone.',
    link: { to: base + '/wisps', section: 'de-wisp-objects', label: 'Second-trip wisps' } },
  'keeper-ritual': { title: 'Charge the Keeper circles', goal: 'Place Vril beneath the crypt knight. Stand in each circle and use the bow matching the screen tint. Slot the stone at Double Tap.',
    link: { to: base + '/step-details', section: 'step-9', label: 'Ritual sites' } },
  'mpd-prep': { title: 'Enter the MPD', goal: 'Fit the canister in the empty MPD corner. Plant Ragnaroks together on separate tiles.' },
  'keeper-boss': { title: 'Break the Keeper’s shield', goal: 'Plant a Ragnarok in the ground orb. Hit the open chest, retrieve the Ragnarok and recharge on Panzers. Repeat for three damage phases.',
    link: { to: base + '/boss', section: 'de-window-title', label: 'Keeper damage loop' } },
  ending: { title: 'Deliver the Summoning Key', goal: 'Use the blue MPD interface twice. Carry the key to the Clock Tower terminal.' },
};
const steps = deGuideSteps.map(({ id }) => ({ id, ...cues[id] }));
const number = (index: number) => String(index + 1).padStart(2, '0');

export default function Home() {
  const { run, toggleStep, markVisit, recordHit, undoHit, retryHunt, selectTint, selectTerminal, changeLayout, resetRun } = useQuestRun();
  const { hash } = useLocation();
  const navigate = useNavigate();
  const resetDialog = useRef<HTMLDialogElement>(null);
  useHashFocus();
  const anchor = hash.slice(1);
  useEffect(() => {
    if (steps.some(step => step.id === anchor)) markVisit(anchor);
  }, [anchor, markVisit]);

  function jump(id: string) {
    if (id !== anchor) navigate('#' + id);
    else {
      const step = document.getElementById(id);
      step?.scrollIntoView({ block: 'start' });
      step?.focus({ preventScroll: true });
    }
  }
  return <section className="de-home-page dq-sheet" id="quest-route" aria-labelledby="de-quest-title">
    <header className="dq-head">
      <h2 id="de-quest-title">Main quest</h2>
      <div className="dq-run">
        <span className="dq-count" role="status"><strong>{run.done.length}</strong> / 12 complete</span>
        <select aria-label="Jump to step" value="" onChange={event => jump(event.target.value)}>
          <option value="" disabled>Jump to step</option>
          {(run.done.length > 0 || run.last !== steps[0].id) && <option value={run.last}>Resume · {cues[run.last].title}</option>}
          {steps.map((step, i) => <option key={step.id} value={step.id}>{number(i)} · {step.title}</option>)}
        </select>
      </div>
    </header>
    <ol className="dq-list" aria-label="My Brother’s Keeper">
      {steps.map(({ id, title, goal, link }, i) => {
        const done = run.done.includes(id);
        const hunt = id === 'first-wisps' || id === 'second-wisps';
        const tool = hunt
          ? <WispHits visit={id === 'first-wisps' ? 'first' : 'second'} {...{run, recordHit, undoHit, retryHunt}} />
          : id === 'past-lab-1' ? <SafeCodeNote />
          : id === 'death-ray-safe' ? <SafeCodeNote readOnly />
          : id === 'simon-vril' ? <TerminalMemory {...{run, selectTerminal, changeLayout}} />
          : id === 'keeper-ritual' ? <TintKey {...{run, selectTint}} /> : null;
        return <li key={id} id={id} tabIndex={-1} className="dq-step" data-done={done} data-tool={Boolean(tool)}
          onFocusCapture={event => { if (event.target !== event.currentTarget) markVisit(id); }}>
          <div className="dq-folio">
            <a href={'#' + id} aria-label={'Jump to step ' + (i + 1)}>{number(i)}</a>
            <label title={'Step ' + (i + 1) + ' complete'}>
              <input type="checkbox" checked={done} aria-label={'Step ' + (i + 1) + ' complete'} onChange={() => toggleStep(id)} />
            </label>
          </div>
          <div className="dq-copy">
            <h3><span className="dq-sr">Step {i + 1}: </span>{title}</h3>
            <p>{goal}</p>
            {link && <Link to={stepLinkHref(link, id)} className="dq-link" data-step-link={link.section ?? ''}
              aria-label={link.label + ', step ' + (i + 1) + ': ' + title}>{link.label}<span aria-hidden="true"> ↗</span></Link>}
          </div>
          {tool && <div className="dq-tool">{tool}</div>}
          {id === 'simon-vril' && <div className="dq-terminal-outcome">
            <p><strong>Both coils glowing?</strong> Press the green Death Ray button. Take the Vril Generator from the snow beside the crashed pod.</p>
            <p>Missed the second terminal? Replay both this round. You can collect Vril and the Keeper Stone in either order.</p>
          </div>}
        </li>;
      })}
    </ol>
    <footer className="dq-foot">
      <CompleteEasterEgg mapId="der-eisendrache" />
      <button type="button" onClick={() => resetDialog.current?.showModal()}>New run</button>
    </footer>
    <dialog className="dq-reset" ref={resetDialog} aria-labelledby="dq-reset-title">
      <h3 id="dq-reset-title">Start a new run?</h3>
      <p>Clear this run’s steps, bow notes and lookups, Wisp hits, safe code, terminal layouts and ritual tint. Earned achievements stay saved.</p>
      <form method="dialog"><button autoFocus>Keep this run</button><button onClick={() => {
        resetRun();
        navigate('#' + steps[0].id, { replace: true });
      }}>Start new run</button></form>
    </dialog>
  </section>;
}
