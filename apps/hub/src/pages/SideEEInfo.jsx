import React from 'react';
import { useParams, useLocation, useNavigate, Link, Navigate } from 'react-router-dom';
import sideEEArtwork from '../data/sideEEArtwork';
import sideEEs from '../data/sideEE';
import GuideFilm from '../components/GuideFilm';
import SideEECard from '../components/SideEECard';
import NotFound from '../../../../shared/ui/NotFound';
import GuideSteps from '../../../../shared/guide/GuideSteps';
import { kinoSteps } from '../data/sideEE/Kino';
import { soeSteps, soeSources } from '../data/sideEE/SOE';
import { gkSteps, gkSources } from '../data/sideEE/GK';
import { deSteps, deSources } from '../data/sideEE/DE';
import { mobSteps, mobSources } from '../data/sideEE/MOB';
import { znsSteps, znsSources } from '../data/sideEE/ZNS';
import { revSteps, revSources } from '../data/sideEE/REV';
import '../styles/SideEE/SideEEInfo.css';

// Maps whose side eggs are also a checked step list above the video (each item confirmed by two or more guides).
const SIDE_EE_STEPS = {
  gk: { steps: gkSteps, sources: gkSources },
  de: { steps: deSteps, sources: deSources },
  soe: { steps: soeSteps, sources: soeSources },
  mob: { steps: mobSteps, sources: mobSources },
  zns: { steps: znsSteps, sources: znsSources },
  rev: { steps: revSteps, sources: revSources },
};

// Embed URLs (youtube.com or youtube-nocookie.com /embed/<id>) -> a normal YouTube watch page.
// youtube-nocookie.com has no /watch page, so a plain '/embed/' swap gave a 404 for Shadows of Evil.
const youtubeWatchUrl = (embedUrl) => {
  const id = embedUrl.match(/\/embed\/([\w-]{11})/)?.[1];
  return id ? `https://www.youtube.com/watch?v=${id}` : embedUrl;
};

const SIDE_EE_META = {
  'origins-speedrun': { label: 'Origins Speed Run', artwork: sideEEArtwork['origins-speedrun'] },
  kino: { label: 'Kino der Toten', artwork: sideEEArtwork.kino },
  gk: { label: 'Gorod Krovi', artwork: sideEEArtwork.gk },
  de: { label: 'Der Eisendrache', artwork: sideEEArtwork.de },
  soe: { label: 'Shadows of Evil', artwork: sideEEArtwork.soe },
  mob: { label: 'Mob of the Dead', artwork: sideEEArtwork.mob },
  zns: { label: 'Zetsubou No Shima', artwork: sideEEArtwork.zns },
  rev: { label: 'Revelations', artwork: sideEEArtwork.rev },
};

export default function SideEEInfo() {
  const { mapKey } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const reference = SIDE_EE_STEPS[mapKey];
  const requested = location.hash.slice(1) || new URLSearchParams(location.search).get('secret');
  const selected = reference?.steps.find(step => step.id === requested) ?? reference?.steps[0];
  const choose = event => {
    const params = new URLSearchParams(location.search);
    params.set('secret', event.target.value);
    navigate({ pathname: location.pathname, search: params.toString(), hash: '' },
      { replace: true, preventScrollReset: true, state: { inPlaceSelection: true } });
  };
  const meta = SIDE_EE_META[mapKey];
  const entries = sideEEs[mapKey] || [];

  if (!meta) {
    return (
      <NotFound />
    );
  }

  // The speed run moved into the Origins guide; keep the old address working.
  if (mapKey === 'origins-speedrun') {
    return <Navigate to="/maps/origins/speed-run" replace />;
  }

  if (entries.length === 0 && !SIDE_EE_STEPS[mapKey]) {
    return <Navigate to="/coming-soon" replace />;
  }

  return (
    <div className="side-ee-info-page">
      <div className={`side-ee-info${reference ? ' side-reference' : ''}`} data-map={mapKey}>
        <div className="side-ee-info__header" style={{ backgroundImage: `url(${meta.artwork.src})`, backgroundPosition: meta.artwork.bannerFocus ?? meta.artwork.focus }}>
          <h1 className="side-ee-info__title">{meta.label}</h1>
        </div>

        <div className="side-ee-info__body">
          {reference && <label className="side-reference__picker">Map secret
            <select value={selected.id} onChange={choose}>
              {reference.steps.map(step => <option key={step.id} value={step.id}>{step.title}</option>)}
            </select>
          </label>}
          {mapKey === 'kino' ? (
            // The reels and radios as a plain step list: every room, reel spot and radio location on the page.
            <div className="side-ee-info__guide">
              <GuideSteps label="Kino der Toten side Easter Eggs" steps={kinoSteps} />
            </div>
          ) : (
            <>
            {reference && (
              <div className="side-ee-info__guide">
                <GuideSteps label={`${meta.label} side Easter Eggs`} steps={reference.steps} activeStepId={selected.id} />
                <p>
                  Checked against{' '}
                  {reference.sources.map((source, index) => (
                    <React.Fragment key={source.href}>
                      {index > 0 && ', '}
                      <a href={source.href} target="_blank" rel="noopener noreferrer">{source.label}</a>
                    </React.Fragment>
                  ))}.
                </p>
              </div>
            )}
            {entries.map((ee) => (
              ee.videoUrl ? (
                <section key={ee.id} className="side-ee-info__section">
                  <h2 className="side-ee-info__section-title">{ee.title}</h2>
                  {ee.description && <p>{ee.description}</p>}
                  <GuideFilm title={ee.title} artwork={meta.artwork.src}
                    embedUrl={ee.videoUrl + (ee.videoUrl.includes('?') ? '&' : '?') + 'autoplay=1&playsinline=1'} />
                  <p><a href={youtubeWatchUrl(ee.videoUrl)} target="_blank" rel="noopener noreferrer">Open the walkthrough on YouTube</a> if the embedded video is unavailable.</p>
                </section>
              ) : (
                <SideEECard key={ee.id} title={ee.title} description={ee.description} />
              )
            ))}
            </>
          )}

          <Link to="/side-easter-eggs" className="side-ee-info__back-link">← Back to Side Easter Eggs</Link>
        </div>
      </div>
    </div>
  );
}
