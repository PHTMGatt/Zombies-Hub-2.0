import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FiArrowLeft, FiArrowRight, FiClock, FiUser, FiUsers } from 'react-icons/fi';
import Landmark from '../components/Landmark';
import junctionPowerbox from '../assets/junction-powerbox.webp';
import stationBox from '../assets/station-box.webp';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import { readRun, boards, speedSources } from '../data/speedRun';
import '../styles/SpeedRun.css';

const BASE = '/maps/shadows-of-evil';
const RUN = BASE + '/speed-run';
const PLAYERS = ['Solo', 'Duo', 'Trio', 'Four players'];

function TimingBoard() {
  const [boardIndex, setBoardIndex] = useState(0);
  const board = boards[boardIndex];
  return (
    <section className="soe-rulebook" id="timing" aria-labelledby="soe-timing-title">
      <div className="soe-rulebook__heading">
        <div>
          <h2 id="soe-timing-title">Timing &amp; leaderboards</h2>
          <p>Verified board leaders as of <time dateTime="2026-12-07">7 December 2026</time>. Select a time to open its submitted run.</p>
        </div>
        <label className="soe-select">Category &amp; loadout
          <select value={boardIndex} onChange={(event) => setBoardIndex(Number(event.target.value))}>
            {boards.map((item, index) => <option key={item.label} value={index}>{item.label}</option>)}
          </select>
        </label>
      </div>
      <div aria-live="polite">
        <p className="soe-board-rule">{board.rule}</p>
        <ul className="soe-times" aria-label={board.label + ' board leaders'}>
          {board.records.map(([time, id], index) => (
            <li key={id}><a href={'https://www.speedrun.com/bo3zombies/runs/' + id} aria-label={PLAYERS[index] + ' ' + board.label + ' verified run, ' + time}>
              <span>{PLAYERS[index]}</span><strong>{time}</strong><span aria-hidden="true">↗</span>
            </a></li>
          ))}
        </ul>
      </div>
      <details className="soe-disclosure">
        <summary>Timing and submission rules</summary>
        <ul>
          <li><strong>Easter Egg timing.</strong> Start at fade-in. Stop at the end of the Shadowman fight for one to three players, or the start of the cutscene for four. In-game time pauses with the game.</li>
          <li><strong>Game version.</strong> Use the latest patch. The board lists exceptions for approved mod compatibility and autosplitter support. For Easter Egg runs, the BO3 Practice Mod is permitted and the BOIII client is banned. Check the linked rules before recording.</li>
          <li><strong>Easter Egg categories.</strong> Named bans include infinite Death Machine and extending special-weapon duration. Any% EE has its own allowances.</li>
          <li><strong>Recording.</strong> Co-op needs the host’s view. A top-three submission needs all players’ views plus unedited proof of resets or a fully streamed session.</li>
        </ul>
        <a href={speedSources.rules}>Open the BO3 Zombies board and rules ↗</a>
      </details>
    </section>
  );
}

function RunKit({ crew, search, detailsSearch }) {
  const [open, setOpen] = useState(() => window.matchMedia('(min-width: 741px)').matches);
  return (
    <aside className="soe-sidepanel soe-kit" aria-label={crew ? 'Team positions' : 'Solo setup'}>
      <details open={open} onToggle={(event) => setOpen(event.currentTarget.open)}>
        <summary><h3>{crew ? 'Tram positions' : 'Starting loadout'}</h3></summary>
        <Landmark src={crew ? stationBox : junctionPowerbox} height={crew ? 475 : 556} alt={crew ? 'Shock the electrical box above the station.' : 'The Junction power box in Beast Mode.'} />
        {crew ? (
          <dl className="soe-fields">
            <div><dt>Canals</dt><dd>Human caller. Call, step off, turn Beast and shock the station box.</dd></div>
            <div><dt>Waterfront &amp; Footlight</dt><dd>One Beast at each station. Keep the rail boxes blue as the tram moves.</dd></div>
            <div><dt>Junction</dt><dd>Fourth player. Shock the three Keepers after the worm disappears.</dd></div>
          </dl>
        ) : (
          <dl className="soe-fields">
            <div><dt>Character</dt><dd>Nero. His Keeper is in the same room as the book that unlocks the flag.</dd></div>
            <div><dt>Freckleston’s Mega pack</dt><dd>Reign Drops, Dead of Nuclear Winter (Nukes), Wall Power, Perkaholic and Anywhere But Here.</dd></div>
            <div><dt>Opening spin</dt><dd>Freckleston opens with Reign Drops. IlSteveIl also takes Dead of Nuclear Winter when it comes first. <a href="https://www.youtube.com/watch?v=wNWV61eRd6w">Runner’s notes ↗</a></dd></div>
            <div><dt>Weapon</dt><dd>Bring the KRM without its laser sight. Wall Power gives you an upgraded wall buy for the flag defenses.</dd></div>
          </dl>
        )}
        <Link className="soe-text-link" to={crew ? { pathname: BASE + '/step-details', search: detailsSearch, hash: '#step-7' } : { pathname: RUN, search, hash: '#shortcuts' }}>{crew ? 'Full finale instructions' : 'Symbol reads & shortcuts'} <span aria-hidden="true">→</span></Link>
      </details>
    </aside>
  );
}

function SplitBoard({ crew, stages, current, select }) {
  const stage = stages[current];
  return (
    <section className="soe-runbook" aria-labelledby="soe-route-title">
      <div className="soe-section-head">
        <h3 id="soe-route-title">{crew ? 'Four-player quest route' : 'Solo Megas route'}</h3>
        <p>{crew ? 'Start at fade-in. Keep the clock running through the Shadowman and take the four tram posts for the cutscene.' : 'Round targets follow Freckleston’s Easter Egg tutorial. Start the in-game clock at fade-in.'}</p>
      </div>
      <div className="soe-split-selector" role="group" aria-label="Choose a run split">
        {stages.map((split, index) => (
          <button key={split.title} type="button" aria-pressed={current === index}
            aria-description={split.marker + ', ' + split.title} onClick={() => select(index)}>{split.label}</button>
        ))}
      </div>
      <div className="soe-split-controls">
        <span>Split {current + 1} of {stages.length}</span>
        <button type="button" disabled={current === 0} onClick={() => select(current - 1)} aria-label="Previous split"><FiArrowLeft aria-hidden="true" /></button>
        <button type="button" disabled={current === stages.length - 1} onClick={() => select(current + 1)}>Next split <FiArrowRight aria-hidden="true" /></button>
      </div>
      <article className="soe-live-split" aria-live="polite" aria-atomic="true">
        <div className="soe-split-title"><span>{stage.marker}</span><h4>{stage.title}</h4></div>
        <p>{stage.action}</p>
        <div className="soe-exit-cue"><strong>{current === stages.length - 1 ? 'Timer stop' : 'Exit cue'}</strong><p>{stage.cue}</p></div>
      </article>
    </section>
  );
}

export default function SpeedRunPage() {
  useHashFocus();
  const [params, setParams] = useSearchParams();
  const { crew, stages, current, query } = readRun(params);
  query.set(query.has('from') ? 'via' : 'from', 'speed-run');
  const detailsSearch = query.toString();
  const selectSplit = (index) => {
    const next = new URLSearchParams(params);
    if (index === 0) next.delete('split');
    else next.set('split', String(index + 1));
    setParams(next, { preventScrollReset: true, replace: true, state: { inPlaceSelection: true } });
  };
  const chooseCrew = (four) => {
    if (four === crew) return;
    const next = new URLSearchParams(params);
    next.delete('split');
    if (four) next.set('crew', '4');
    else next.delete('crew');
    setParams(next, { preventScrollReset: true, state: { inPlaceSelection: true } });
  };
  return (
    <div className="soe-shell soe-speed">
      <div className="soe-intro">
        <div><h2>Speed Run</h2><p>From fade-in to the Shadowman solo or the tram finale with four.</p></div>
        <Link className="soe-jump" to={{ search: params.toString(), hash: '#timing' }}><FiClock aria-hidden="true" /> Timing &amp; records</Link>
      </div>
      <div className="soe-route-picker" role="group" aria-label="Choose a run route">
        <button type="button" aria-pressed={!crew} onClick={() => chooseCrew(false)}><FiUser aria-hidden="true" /><span>Solo</span><small>Shadowman</small></button>
        <button type="button" aria-pressed={crew} onClick={() => chooseCrew(true)}><FiUsers aria-hidden="true" /><span>Four players</span><small>Tram finale</small></button>
      </div>
      <div className="soe-columns">
        <SplitBoard crew={crew} stages={stages} current={current} select={selectSplit} />
        <RunKit crew={crew} search={params.toString()} detailsSearch={detailsSearch} />
      </div>
      <section className="soe-shortcuts" id="shortcuts" aria-labelledby="soe-shortcuts-title">
        <h2 id="soe-shortcuts-title">Symbol reads &amp; shortcuts</h2>
        <div className="soe-shortcuts__grid">
          <div><h3>Skip a tram ride</h3><p>Read Canals from the ledge, Footlight from the roof and Waterfront from the roof or stone ledge. If a symbol is unclear, ride Waterfront → Footlight, then Footlight → Canals. A wrong wall set costs a round.</p><a href={speedSources.canals}>Canals symbol photographs ↗</a></div>
          <div><h3>Keep the egg close</h3><p>At Footlight, face the wall beside the statue to funnel returning zombies through the nearby barrier. At Waterfront use the window near the statue. The trick redirects enemies that have already despawned.</p><a href={speedSources.tutorial}>Watch Freckleston’s tutorial ↗</a></div>
          <div><h3>Travel through the Rift</h3><p>Smash each portal door as the Beast, then activate it as a human. If Anywhere But Here sends you to the wrong district, take the nearest open portal and continue the route.</p><Link to={{ pathname: BASE + '/step-details', search: detailsSearch, hash: '#step-1' }}>District openings &amp; train notes →</Link></div>
        </div>
      </section>
      <TimingBoard />
    </div>
  );
}
