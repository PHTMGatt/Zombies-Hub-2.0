import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import { read, write } from '../../../../shared/storage';
import { armory } from '../data/armory';
import deGuideSteps from '../data/deGuideSteps';
import { bowGuides } from '../data/bowGuides';
import { bowRoutes } from '../data/bowRoutes';
import { readVoidName } from '../data/bowRun';
import BowNav from './BowNav';
import BowFieldReference from './BowFieldReference';
import VoidName from './VoidName';
import '../styles/pages/BowWorkshop.css';

type Guide = (typeof bowGuides)[keyof typeof bowGuides];
type Stage = { id: string; title: string; instruction: string; locations?: string[]; success?: string; recovery?: string };
const firstReference = { base: 'courtyard', storm: 'bonfires', wolf: 'paintings', fire: 'airborne-rings', void: 'skulls' };
const dragons = ['courtyard', 'church', 'pyramid'];

function fieldReference(bow: keyof typeof armory, stage: string) {
  if (bow === 'base' && dragons.includes(stage)) {
    return <BowFieldReference bow="base" dragonIndex={dragons.indexOf(stage)} />;
  }
  if (stage === firstReference[bow]) return <BowFieldReference bow={bow} />;
  if (bow === 'fire' && stage === 'fireplace') return <BowFieldReference bow="fire" mode="hearth" />;
  if (bow === 'storm' && stage === 'electrify') return <BowFieldReference bow="storm" />;
  return null;
}

export default function BowGuide({ guide }: { guide: Guide }) {
  return <BowRoute key={guide.id} guide={guide} />;
}

function BowRoute({ guide }: { guide: Guide }) {
  const bow = guide.id as keyof typeof armory;
  const slug = armory[bow].path as keyof typeof bowRoutes;
  const { prerequisite, stages } = bowRoutes[slug] as { prerequisite: string; stages: Stage[] };
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const key = 'zh-de-bow-place-' + bow;
  // Keep the return point stable while the player is using this page.
  const [last] = useState(() => read(key, ''));
  const [name, setName] = useState(readVoidName);
  const [showVideo, setShowVideo] = useState(false);
  const saved = stages.find(stage => stage.id === last);
  const from = new URLSearchParams(search).get('from');
  const origin = deGuideSteps.find(step => step.id === from) ?? deGuideSteps[bow === 'base' ? 0 : 1];
  useHashFocus();

  function remember(id: string) {
    if (read(key, '') !== id) write(key, id);
  }

  useEffect(() => { write('zh-de-last-bow', bow); }, [bow]);
  useEffect(() => {
    const stage = stages.find(item => '#bow-' + item.id === hash);
    if (stage) remember(stage.id);
  }, [hash, stages, key]);

  useEffect(() => {
    function storeReadingPlace() {
      const rail = document.querySelector('.armory-rail');
      if (!rail || rail.getBoundingClientRect().bottom > 0) return;
      const masthead = document.querySelector('.de-header');
      const pinned = Math.max(0, masthead?.getBoundingClientRect().bottom ?? 0,
        document.querySelector('.hub-header')?.getBoundingClientRect().bottom ?? 0);
      const first = stages.find(stage => {
        const box = document.getElementById('bow-' + stage.id)?.getBoundingClientRect();
        return box && box.bottom > pinned + 32 && box.top < window.innerHeight;
      });
      if (first) remember(first.id);
    }
    window.addEventListener('scrollend', storeReadingPlace);
    return () => window.removeEventListener('scrollend', storeReadingPlace);
  }, [key, stages]);

  function jump(id: string) {
    remember(id);
    const target = 'bow-' + id;
    if (hash !== '#' + target) navigate({ pathname, search, hash: '#' + target });
    else {
      const section = document.getElementById(target);
      section?.scrollIntoView({ block: 'start' });
      section?.focus({ preventScroll: true });
    }
  }

  return <div className="bow-workshop" data-element={bow}>
    <BowNav active={bow} />
    <article className="bow-manual de-bow-guide" aria-labelledby="bow-title">
      <header className="bow-manual__head" id="bow-route">
        <h2 id="bow-title" className="zh-guide-title">{guide.shortName}</h2>
        <div className="bow-travel">
          <select aria-label="Jump to a bow step" value="" onChange={event => jump(event.target.value)}>
            <option value="" disabled>Jump to a step</option>
            {stages.map((stage, i) => <option key={stage.id} value={stage.id}>{i + 1}. {stage.title}</option>)}
          </select>
          {saved && <Link to={{ pathname, search, hash: '#bow-' + saved.id }}
            aria-label={'Resume at ' + saved.title} title={saved.title}>Resume at step {stages.indexOf(saved) + 1}</Link>}
        </div>
        <p>{prerequisite}</p>
      </header>
      <ol className="bow-stages">{stages.map((stage, i) => {
        const field = fieldReference(bow, stage.id);
        const nameStage = bow === 'void' && ['crawlers', 'crests', 'name'].includes(stage.id);
        return <li key={stage.id} id={'bow-' + stage.id} tabIndex={-1}
          onClickCapture={() => remember(stage.id)} onFocusCapture={() => remember(stage.id)}>
          <span className="bow-folio" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          <section className="bow-stage" data-with-tool={Boolean(field || nameStage)} data-stage={stage.id}>
            <div className="bow-action">
              <h3>{stage.title}</h3><p>{stage.instruction}</p>
              {stage.success && <p className="bow-confirm">{stage.success}</p>}
              {stage.locations && !field && !nameStage && <ul>{stage.locations.map(item =>
                <li key={item}>{item.replace(/^\d+\. /, '')}</li>)}</ul>}
              {stage.recovery && <p className="bow-retry">{stage.recovery}</p>}
            </div>
            {(field || nameStage) && <div className="bow-instrument"
              id={stage.id === firstReference[bow] ? 'bow-ritual' : undefined}>
              {field}
              {nameStage && <VoidName stage={stage.id} name={name} onChange={setName} />}
            </div>}
          </section>
        </li>;
      })}</ol>
      <footer id="bow-notes" className="bow-foot">
        <Link to={'/maps/der-eisendrache#' + origin.id}>Return to quest · {origin.title}</Link>
        <details onToggle={event => setShowVideo(event.currentTarget.open)}>
          <summary>Watch the {guide.shortName} walkthrough</summary>
          {showVideo && <iframe src={'https://www.youtube.com/embed/' + guide.video.id + '?start=' + guide.video.start + '&rel=0'}
            title={guide.shortName + ' walkthrough by ' + guide.video.author} allowFullScreen />}
          <a href={`https://www.youtube.com/watch?v=${guide.video.id}&t=${guide.video.start}s`} target="_blank" rel="noreferrer">Video by {guide.video.author}</a>
        </details>
      </footer>
    </article>
  </div>;
}
