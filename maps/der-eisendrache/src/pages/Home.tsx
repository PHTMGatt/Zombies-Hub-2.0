import React, { useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import { stepLinkHref } from '../../../../shared/guide/stepLinks';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import SafeCodeNote from '../components/SafeCodeNote';
import TerminalMemory from '../components/TerminalMemory';
import { DragonPhotos, KeeperPhotos, TintKey, WispHits } from '../components/QuestTools';
import { bowLobbyRule } from '../data/bowReferences';
import { upgrades } from '../data/armory';
import BowEntry from '../components/BowEntry';
import { useBowStage } from '../data/useBowNote';
import deGuideSteps from '../data/deGuideSteps';
import { pyramidTileRule } from '../data/deGuide';
import useQuestRun from '../data/questRun';
import '../styles/pages/HomeFlat.css';

const base = '/maps/der-eisendrache';
type Cue = { title: string; action: string; goal: string; link?: { to: string; label: string; section?: string } };
const cues: Record<string, Cue> = {
  'base-bow': { title: 'Wrath of the Ancients', action: 'Feed the three dragons.', goal: 'Collect the bow in the Family Crypt.',
    link: { to: base + '/bows/base', label: 'Dragon locations' } },
  'upgrade-bow': { title: 'Upgrade the bow', action: 'Choose your upgrade path.', goal: bowLobbyRule,
    link: { to: base + '/bows', label: 'Bow upgrades' } },
  gear: { title: 'Prime the Death Ray', action: 'Activate the Death Ray once.', goal: 'Build a Ragnarok DG-4 for each player before the boss.',
    link: { to: base + '/parts', section: 'ragnarok-build', label: 'Ragnarok parts' } },
  'first-wisps': { title: 'First wisp cycle', action: 'Shoot four active wisps with an upgraded bow this round.', goal: 'Take the purple teleporter together.',
    link: { to: base + '/wisps', section: 'de-wisp-objects', label: '8 wisp locations' } },
  'past-lab-1': { title: 'Past lab · Groph’s code', action: 'Record the safe symbols from top to bottom.', goal: 'Take the blue canister and small fuses.' },
  'death-ray-safe': { title: 'Death Ray · open the safe', action: 'Fit the fuses. Set Protect and enter the code at Clock Tower this round.', goal: 'Take the key card, fit both coils and set Destroy.' },
  'simon-vril': { title: 'Simon Says terminals', action: 'Set the Death Ray to Destroy.', goal: 'Match each top symbol to the lower screen that first showed it. Keep going until the console shuts down.' },
  'second-wisps': { title: 'Second wisp cycle · Keeper Stone', action: 'Listen for the next-round growl and shoot four active wisps with an upgraded bow.', goal: 'Use the key card beside the Kronorium, then take the stone.',
    link: { to: base + '/wisps', section: 'de-wisp-objects', label: 'Second-trip wisps' } },
  'keeper-ritual': { title: 'Charge the Keeper circles', action: 'Place Vril beneath the crypt knight.', goal: 'Stand in each circle and use the bow matching the screen tint. Slot the stone at Double Tap.',
    link: { to: base + '/step-details', section: 'step-9', label: 'Ritual sites' } },
  'mpd-prep': { title: 'Enter the MPD', action: 'Fit the canister in the empty MPD corner.', goal: pyramidTileRule },
  'keeper-boss': { title: 'Break the Keeper’s shield', action: 'Plant a Ragnarok in the ground orb.', goal: 'Hit the open chest, retrieve the Ragnarok and recharge on Panzers. Repeat for three damage phases.',
    link: { to: base + '/boss', section: 'de-window-title', label: 'Keeper damage loop' } },
  ending: { title: 'Deliver the Summoning Key', action: 'Use the blue MPD interface twice.', goal: 'Carry the key to the Clock Tower terminal.' },
};
const steps = deGuideSteps.map(({ id }) => ({ id, ...cues[id] }));
const number = (index: number) => String(index + 1).padStart(2, '0');
const places: Record<string, string> = {
  'upgrade-bow': 'Family Crypt · Elemental altars',
  gear: 'Bastion · Death Ray',
  'past-lab-1': 'First visit · Groph’s laboratory',
  'death-ray-safe': 'Clock Tower · Teleporter room',
  'simon-vril': 'Clock Tower · Rocket Platform',
  'second-wisps': 'Second visit · Groph’s laboratory',
  'keeper-ritual': 'Family Crypt · Four ritual sites',
  'mpd-prep': 'Undercroft · Pyramid',
  ending: 'Undercroft · Clock Tower',
};
const inPlace = { inPlaceSelection: true };

export default function Home() {
  const { run, toggleStep, bookmarkStep, recordHit, undoHit, retryHunt, selectTint, selectTerminal, changeLayout, resetRun } = useQuestRun();
  const { hash, search, state } = useLocation();
  const navigate = useNavigate();
  const navigationType = useNavigationType();
  const [showIndex, setShowIndex] = useState(false);
  const indexButton = useRef<HTMLButtonElement>(null);
  const resetDialog = useRef<HTMLDialogElement>(null);
  // Preserve the step associated with the unfragmented entry when Back returns to it.
  const entryStep = useRef(run.bookmark ?? run.last);
  const anchor = hash.slice(1);
  const current = steps.find(step => step.id === anchor) ?? steps.find(step => step.id === entryStep.current) ?? steps[0];
  const index = steps.indexOf(current);
  const { id, title, action, goal, link } = current;
  const baseBowStage = useBowStage('base', 'base');
  const reference = link && id === 'base-bow' && baseBowStage ? { ...link, section: 'bow-' + baseBowStage } : link;
  const previous = steps[index - 1];
  const next = steps[index + 1];
  const done = run.done.includes(id);
  const target = (stepId: string) => ({ pathname: base, search, hash: '#' + stepId });
  useHashFocus(navigationType === 'POP' || state?.questStepPicker !== true);
  const visit = id === 'first-wisps' ? 'first' : id === 'second-wisps' ? 'second' : null;
  const primeHunt = visit === 'first' && run.first.length === 0;
  const leaveHunt = visit && run[visit].length === 4;
  const chart = visit ? <WispHits visit={visit} {...{run, recordHit, undoHit, retryHunt}} />
    : id === 'base-bow' ? <DragonPhotos />
    : id === 'keeper-boss' ? <KeeperPhotos />
    : id === 'upgrade-bow' ? <nav className="dq-bows" aria-label="Bow upgrade guides">
        {upgrades.map(item => <BowEntry key={item.path} item={item} compact
          to={stepLinkHref({ to: base + '/bows/' + item.path }, id)} />)}
      </nav>
    : id === 'past-lab-1' ? <SafeCodeNote />
    : id === 'death-ray-safe' ? <SafeCodeNote readOnly />
    : id === 'simon-vril' ? <TerminalMemory {...{run, selectTerminal, changeLayout}} />
    : id === 'keeper-ritual' ? <TintKey {...{run, selectTint}} /> : null;
  const full = { to: base + '/step-details', section: 'step-' + (index + 1) };
  const showFull = link?.to !== full.to || link.section !== full.section;

  return <section className="de-home-page dq-sheet" id="quest-route" aria-labelledby="de-quest-title">
    <article id={id} tabIndex={-1} className="dq-current" aria-labelledby="dq-current-title">
      <header className="dq-head">
        <h2 id="de-quest-title" className="dq-sr">Main quest</h2>
        <button type="button" className="dq-index-toggle" ref={indexButton} aria-expanded={showIndex}
          aria-controls="dq-step-index" onClick={() => setShowIndex(!showIndex)}>Quest steps</button>
        {next && <nav className="dq-turn" aria-label="Adjacent quest steps">
          <Link rel="next" to={target(next.id)} state={inPlace} preventScrollReset><span>Next</span> {next.title} →</Link>
        </nav>}
      </header>
      <nav id="dq-step-index" className="dq-step-index" aria-label="Quest steps" hidden={!showIndex}>
        <Link to={target('death-ray-safe')} state={inPlace} preventScrollReset onClick={() => setShowIndex(false)}>
          Returned with Groph’s fuses → Open the safe
        </Link>
        {steps.map((step, i) => <Link key={step.id} to={target(step.id)}
          state={{ ...inPlace, questStepPicker: true }} preventScrollReset
          aria-current={step.id === id ? 'step' : undefined}
          onClick={event => {
            if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            setShowIndex(false);
            indexButton.current?.focus({ preventScroll: true });
          }}>
          <span aria-hidden="true">{number(i)}</span>{step.title}
          {run.done.includes(step.id) && <small aria-label="Complete">✓</small>}
        </Link>)}
      </nav>
      <div className="dq-brief" data-chart={Boolean(chart)}>
        <div className="dq-instruction">
          <h3 id="dq-current-title" aria-live="polite"><span aria-hidden="true">{number(index)} / 12</span><span className="dq-sr">Step {index + 1}: </span>{title}</h3>
          <p className="dq-action">{leaveHunt ? 'Take the purple teleporter together.' : action}</p>
          {primeHunt && <p className="dq-follow">Before the hunt, prime all six teleporter prongs with uncharged base-bow shots.</p>}
        </div>
        {chart && <div key={id} className="dq-tool">{chart}</div>}
        <div className="dq-notes">
          {places[id] && <p className="dq-place">{places[id]}</p>}
          {!(id === 'first-wisps' && leaveHunt) && <p className="dq-goal">{goal}</p>}
          {id === 'base-bow' && <p className="dq-qualification">One kill wakes each dragon. Feed it seven zombies, waiting for each bite. Its head crumbles when it’s full.</p>}
          {id === 'past-lab-1' && <p className="dq-qualification">Repeating the hunt? Read Groph’s new code on this visit.</p>}
          {id === 'keeper-ritual' && <p className="dq-qualification">The Keeper turns solid after the fourth site and returns to the pyramid.</p>}
          {id === 'mpd-prep' && <p className="dq-qualification">Refill ammo and repair shields first. Planting the Ragnaroks starts the boss fight.</p>}
          {id === 'simon-vril' && <div className="dq-after-terminal">
            <p><strong>Both coils glowing?</strong> Press the green Death Ray button. Pick up the Vril Generator in the snow beside the rocket debris. There’s no pickup prompt.</p>
            <p>Missed the second terminal? Replay both this round. You can collect Vril and the Keeper Stone in either order.</p>
          </div>}
          <div className="dq-references">
            {reference && <Link className="dq-link" data-step-link={reference.section ?? ''} to={stepLinkHref(reference, id)}
              aria-label={reference.label + ', step ' + (index + 1) + ': ' + title}>{reference.label}</Link>}
            {showFull && <Link className="dq-link" to={stepLinkHref(full, id)} data-step-link={full.section}
              aria-label={'Full instructions for ' + title}>Full instructions</Link>}
          </div>
        </div>
      </div>
      <div className="dq-progress">
        <label><input type="checkbox" checked={done} onChange={() => toggleStep(id)}
          aria-label={'Step ' + (index + 1) + ' complete'} />Step complete</label>
        <span className="dq-count" role="status">{run.done.length} / 12 complete</span>
        {id === 'ending' && <CompleteEasterEgg mapId="der-eisendrache" />}
        {previous && <Link rel="prev" to={target(previous.id)} state={inPlace} preventScrollReset aria-label={'Previous step: ' + previous.title}>← Previous</Link>}
      </div>
    </article>
    <ol className="dq-print-guide">
      {steps.map(step => <li key={step.id}>
        <strong>{step.title}</strong>
        <p>{step.action} {step.goal}</p>
      </li>)}
    </ol>
    <footer className="dq-foot">
      <Link to="/side-easter-eggs/de">Der side Easter eggs</Link>
      <details className="dq-run">
        <summary>Run options</summary>
        <div>
          {id !== run.bookmark && <button type="button" onClick={() => bookmarkStep(id)}>Rejoin my run here</button>}
          {run.bookmark && id !== run.bookmark && <Link to={target(run.bookmark)}>Resume · {cues[run.bookmark].title}</Link>}
          {id === run.bookmark && <span role="status">Run bookmarked here</span>}
          <button type="button" onClick={() => resetDialog.current?.showModal()}>New run</button>
        </div>
      </details>
    </footer>
    <dialog className="dq-reset" ref={resetDialog} aria-labelledby="dq-reset-title">
      <h3 id="dq-reset-title">Start a new run?</h3>
      <p>Clear this run’s steps, bow notes and lookups, Ragnarok parts, Wisp hits, safe code, terminal layouts and ritual tint. Earned achievements stay saved.</p>
      <form method="dialog"><button autoFocus>Keep this run</button><button onClick={() => {
        resetRun();
        entryStep.current = steps[0].id;
        navigate(target(steps[0].id), { replace: true });
      }}>Start new run</button></form>
    </dialog>
  </section>;
}
