import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { FiArrowLeft, FiArrowRight, FiPlay } from 'react-icons/fi';
import TramLine from '../components/TramLine';
import { readRun } from '../data/speedRun';
import { beastRuns } from '../data/symbols';
import city from '../assets/morg-city.webp';
import altar from '../assets/stage/altar.webp';
import pap from '../assets/stage/pap.webp';
import upgrade from '../assets/stage/upgrade.webp';
import flag from '../assets/stage/flag.webp';
import shadowman from '../assets/stage/shadowman.webp';
import finale from '../assets/stage/finale.webp';
import '../styles/Sword.css';
import '../styles/Stage.css';

// The Speed Run tab: the main guide's stage, one step per stretch of rounds (Bryen, 2026-12-14: "do the speed run tab the same way").
const scenes = { setup: city, open: altar, eggs: pap, circles: upgrade, flag, boss: shadowman, rituals: city, swords: pap, tram: finale };

export default function SpeedRunPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { crew, stages, current } = readRun(params);
  const step = stages[current];
  const at = (i, four = crew) => {
    const next = new URLSearchParams(params);
    next.delete('split'); next.delete('crew');
    if (four) next.set('crew', '4');
    if (i > 0) next.set('split', String(i + 1));
    return { to: { search: next.toString() }, replace: true, preventScrollReset: true, state: { inPlaceSelection: true } };
  };
  const [shown, setShown] = useState(() => new Set([step.id]));
  if (!shown.has(step.id)) setShown(new Set([...shown, step.id]));

  useEffect(() => {
    const keys = event => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.target.closest?.('input, select, textarea')) return;
      const next = event.key === 'ArrowRight' ? current + 1 : event.key === 'ArrowLeft' ? current - 1 : -1;
      if (!stages[next]) return;
      const { to, ...options } = at(next);
      navigate(to, options);
    };
    window.addEventListener('keydown', keys);
    return () => window.removeEventListener('keydown', keys);
  });

  return (
    <div className="soe-stage soe-speed-stage" data-step={step.id}>
      <div className="soe-stage__scenes" aria-hidden="true">
        {stages.map((s, i) => (shown.has(s.id) || i === current + 1) && <img key={s.id} src={scenes[s.id]} alt="" data-at={i === current ? 'here' : i < current ? 'past' : 'ahead'} />)}
      </div>
      <section key={(crew ? 'crew-' : 'solo-') + step.id} className="soe-stage__step" aria-label={'Speed run step ' + (current + 1) + ': ' + step.title}>
        <div className="soe-stage__text">
          <div className="soe-switch" role="group" aria-label="Who is running">
            <Link {...at(0, false)} aria-pressed={!crew} role="button">Solo</Link>
            <Link {...at(0, true)} aria-pressed={crew} role="button">Four players</Link>
          </div>
          <p className="soe-stage__count">{step.label} · step {current + 1} of {stages.length}</p>
          <h2>{step.title}</h2>
          <p className="soe-step-goal">{step.goal}</p>
          {step.list && <dl className="soe-places">{step.list.map(([place, what], i) => { const clip = step.clips && beastRuns[i].clip; return (
            <div key={place}><dt>{place}</dt><dd>{what}</dd>{clip && <dd className="soe-places__watch"><a className="soe-watch" href={clip.href} target="_blank" rel="noreferrer" aria-label={'Watch ' + place + ' at ' + clip.time}><FiPlay aria-hidden="true" /> {clip.time}</a></dd>}</div>
          ); })}</dl>}
          {step.record && <p className="soe-record">Record <a href={'https://www.speedrun.com/bo3zombies/runs/' + step.record[1]} target="_blank" rel="noreferrer">{step.record[0]} ↗</a></p>}
        </div>
      </section>
      <div className="soe-stage__go">
        {current > 0 && <Link {...at(current - 1)} aria-description={'Back to ' + stages[current - 1].title}><FiArrowLeft aria-hidden="true" /> <span>Back</span></Link>}
        {stages[current + 1] && <Link className="soe-stage__next" {...at(current + 1)} aria-description={'Next: ' + stages[current + 1].title}><span>Next: {stages[current + 1].label}</span> <FiArrowRight aria-hidden="true" /></Link>}
      </div>
      <TramLine steps={stages} index={current} stop={i => at(i)} label="Speed run steps" />
    </div>
  );
}
