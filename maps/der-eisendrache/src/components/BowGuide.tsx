import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import { read, write } from '../../../../shared/storage';
import { armory } from '../data/armory';
import deGuideSteps from '../data/deGuideSteps';
import { bowGuides } from '../data/bowGuides';
import { bowRoutes } from '../data/bowRoutes';
import { bowLandmarks, bowLookups } from '../data/bowLandmarks';
import { readVoidName } from '../data/bowRun';
import BowFieldReference from './BowFieldReference';
import VoidName from './VoidName';
import '../styles/pages/BowWorkshop.css';

type Bow = keyof typeof armory;
type Guide = (typeof bowGuides)[keyof typeof bowGuides];
type Stage = { id: string; title: string; instruction: string; locations?: string[]; success?: string; recovery?: string };
const stageLabel = (stage: Stage) => bowLandmarks[stage.id] + ' — ' + stage.title;
const firstReference = { base: 'courtyard', storm: 'bonfires', wolf: 'paintings', fire: 'airborne-rings', void: 'skulls' };
const dragons = ['courtyard', 'church', 'pyramid'];

function fieldReference(bow: Bow, stage: string) {
  if (bow === 'base' && dragons.includes(stage)) {
    return <BowFieldReference bow="base" dragonIndex={dragons.indexOf(stage)} />;
  }
  if (stage === firstReference[bow]) return <BowFieldReference bow={bow} />;
  if (bow === 'fire' && ['fireplace', 'mounds'].includes(stage)) return <BowFieldReference bow="fire" mode="hearth" />;
  if (bow === 'fire' && stage === 'feed-rings') return <BowFieldReference bow="fire" mode="souls" />;
  if (bow === 'storm' && stage === 'electrify') return <BowFieldReference bow="storm" mode="charged" />;
  return null;
}

export default function BowGuide({ guide }: { guide: Guide }) {
  return <BowRoute key={guide.id} guide={guide} />;
}

function BowRoute({ guide }: { guide: Guide }) {
  const bow = guide.id as Bow;
  const item = armory[bow];
  const { prerequisite, stages } = bowRoutes[item.path as keyof typeof bowRoutes] as { prerequisite: string; stages: Stage[] };
  const { pathname, search, hash, state } = useLocation();
  const params = new URLSearchParams(search);
  const lookup = params.get('lookup') === '1';
  params.delete('lookup');
  const routeSearch = params.toString();
  const lookupSearch = new URLSearchParams(params);
  lookupSearch.set('lookup', '1');
  const landmarks = bowLookups[item.path as keyof typeof bowLookups];
  const key = 'zh-de-bow-place-' + bow;
  const [name, setName] = useState(readVoidName);
  useEffect(() => {
    if (bow !== 'void') return;
    const sync = (event: StorageEvent) => {
      if (event.key === 'zh-de-void-name' || event.key === null) setName(readVoidName());
    };
    window.addEventListener('storage', sync);
    setName(readVoidName());
    return () => window.removeEventListener('storage', sync);
  }, [bow]);
  const [showVideo, setShowVideo] = useState(false);
  const reference = hash === '#bow-route' ? state?.bowStage : hash.slice(5);
  const requested = hash === '#bow-ritual' ? firstReference[bow] : hash.startsWith('#bow-') ? reference : '';
  const saved = read(key, '');
  const stage = stages.find(s => s.id === requested)
    ?? stages.find(s => s.id === saved) ?? stages[0];
  const index = stages.indexOf(stage);
  const origin = deGuideSteps.find(s => s.id === params.get('from')) ?? deGuideSteps[bow === 'base' ? 0 : 1];
  const returnStage = lookup ? stages.find(s => s.id === saved) : undefined;
  const field = fieldReference(bow, stage.id);
  const personalName = bow === 'void' && ['crawlers', 'crests', 'glyphs', 'name'].includes(stage.id);
  const stageUrl = (target: Stage, keepLookup = false) => ({
    pathname, search: keepLookup && returnStage ? search : routeSearch, hash: '#bow-' + target.id,
  });
  const inPlace = { inPlaceSelection: true };
  useHashFocus(!state?.inPlaceSelection);
  useEffect(() => {
    if (lookup) return;
    write('zh-de-last-bow', bow);
    write(key, stage.id);
  }, [bow, key, stage.id, lookup]);

  return <div className="castle-bow" data-element={bow}>
    <article className="castle-bow__route de-bow-guide" aria-labelledby="bow-title">
      <header className="castle-bow__head" id="bow-route">
        <div>
          <Link className="castle-bow__change" to={{ pathname: '/maps/der-eisendrache/bows', search: routeSearch }}>‹ All bows</Link>
          <div className="castle-bow__identity">
            <h2 className="zh-guide-title" id="bow-title">{guide.shortName}</h2>
            <small>{guide.name}</small>
          </div>
          <p>{prerequisite}</p>
        </div>
        <img className="castle-bow__weapon" src={item.art} alt="" width="280" height="140" />
      </header>
      <nav className="castle-stages" aria-label={guide.shortName + ' steps'}>
        {stages.map((s, i) => <Link key={s.id} to={stageUrl(s)} state={inPlace} replace
          aria-label={'Step ' + (i + 1) + ': ' + stageLabel(s)} aria-current={s === stage ? 'step' : undefined}>
          {bowLandmarks[s.id]}</Link>)}
      </nav>
      <section className="castle-task" id={'bow-' + stage.id} data-with-reference={Boolean(field || personalName)}
        data-stage={stage.id} aria-labelledby="bow-current-step">
        <div className="castle-task__copy" id={stage.id === firstReference[bow] ? 'bow-ritual' : undefined}>
          <p className="castle-task__place">
            {hash === '#bow-' + stage.id && <Link to={{ pathname, search, hash: '#bow-route' }} state={{ bowStage: stage.id }} replace aria-label={'View all ' + guide.shortName + ' steps'}>
              {guide.shortName} <span aria-hidden="true">↑</span>
            </Link>}
            <span>Step {index + 1} of {stages.length}</span>
            {returnStage && <Link to={stageUrl(returnStage)} replace>{returnStage.id === stage.id ? "Continue route from here" : "Resume · " + bowLandmarks[returnStage.id]}</Link>}
          </p>
          <h3 id="bow-current-step" aria-live="polite">{stage.title}</h3>
          <p className="castle-task__instruction">{stage.instruction}</p>
          {stage.locations && !field && !personalName && <ol className="castle-task__locations">{stage.locations.map(location =>
            <li key={location}>{location.replace(/^\d+\. /, '')}</li>)}</ol>}
          {stage.success && <p className="castle-task__success">{stage.success}</p>}
          {(stage.id === 'altar' || (bow === 'base' && stage.id === 'tomb')) && <BowFieldReference bow={bow} mode="claim" />}
        </div>
        {(field || personalName) && <div className="castle-task__tool">
          {field}
          {personalName && <VoidName key={stage.id} stage={stage.id} name={name} onChange={setName} />}
        </div>}
        {!field && !personalName && <img className="castle-task__bow" src={item.art} alt="" width="500" height="300" />}
        {stage.recovery && <p className="castle-task__retry">{stage.recovery}</p>}
      </section>
      <nav className="castle-turn" aria-label="Continue the bow route">
        {index > 0 && <Link to={stageUrl(stages[index-1], true)} replace aria-label={'Previous: ' + stageLabel(stages[index-1])}>‹ {bowLandmarks[stages[index-1].id]}</Link>}
        {index + 1 < stages.length
          ? <Link to={stageUrl(stages[index+1], true)} replace rel="next">Next · {bowLandmarks[stages[index+1].id]} <span aria-hidden="true">→</span></Link>
          : <Link to={'/maps/der-eisendrache#' + origin.id}>Return to quest <span aria-hidden="true">→</span></Link>}
      </nav>
    </article>
    <footer id="bow-notes" className="castle-foot">
      <Link to={'/maps/der-eisendrache#' + origin.id}>Return to quest · {origin.title}</Link>
      {landmarks && <nav className="castle-lookup" aria-label="Puzzle lookups">
        {landmarks.map(id => <Link key={id} to={{ pathname, search: lookupSearch.toString(), hash: '#bow-' + id }}
          aria-label={bowLandmarks[id] + ' for ' + guide.shortName}>{bowLandmarks[id]}</Link>)}
      </nav>}
      <details onToggle={e => setShowVideo(e.currentTarget.open)}>
        <summary>{guide.shortName} walkthrough</summary>
        {showVideo && <iframe src={'https://www.youtube.com/embed/' + guide.video.id + '?start=' + guide.video.start + '&rel=0'}
          title={guide.shortName + ' walkthrough by ' + guide.video.author} allowFullScreen />}
        <a href={'https://www.youtube.com/watch?v=' + guide.video.id + '&t=' + guide.video.start + 's'} target="_blank" rel="noreferrer">Video by {guide.video.author}</a>
      </details>
    </footer>
  </div>;
}
