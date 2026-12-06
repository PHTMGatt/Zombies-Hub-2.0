import React from 'react';
import VideoCard, { youtubeId } from '../../../../shared/ui/VideoCard';
import { useParams, Link, Navigate } from 'react-router-dom';
import sideEEArtwork from '../data/sideEEArtwork';
import sideEEs from '../data/sideEE';
import SideEECard from '../components/SideEECard';
import NotFound from '../../../../shared/ui/NotFound';
import GuideSteps from '../../../../shared/guide/GuideSteps';
import { kinoSteps } from '../data/sideEE/Kino';
import { soeSteps, soeSources } from '../data/sideEE/SOE';
import { gkSteps, gkSources } from '../data/sideEE/GK';
import { deSteps, deSources } from '../data/sideEE/DE';
import '../styles/SideEE/SideEEInfo.css';

// Maps whose side eggs are also a checked step list above the video (each item confirmed by two or more guides).
const SIDE_EE_STEPS = {
  gk: { steps: gkSteps, sources: gkSources },
  de: { steps: deSteps, sources: deSources },
  soe: { steps: soeSteps, sources: soeSources },
};

const SIDE_EE_META = {
  'origins-speedrun': { label: 'Origins Speed Run', artwork: sideEEArtwork['origins-speedrun'] },
  kino: { label: 'Kino der Toten', artwork: sideEEArtwork.kino },
  gk: { label: 'Gorod Krovi', artwork: sideEEArtwork.gk },
  de: { label: 'Der Eisendrache', artwork: sideEEArtwork.de },
  soe: { label: 'Shadows of Evil', artwork: sideEEArtwork.soe },
};

export default function SideEEInfo() {
  const { mapKey } = useParams();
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

  if (entries.length === 0) {
    return <Navigate to="/coming-soon" replace />;
  }

  return (
    <div className="side-ee-info-page">
      <div className="side-ee-info">
        <div className="side-ee-info__header" style={{ backgroundImage: `url(${meta.artwork.src})`, backgroundPosition: meta.artwork.focus }}>
          <h1 className="side-ee-info__title">{meta.label}</h1>
        </div>

        <div className="side-ee-info__body">
          {mapKey === 'kino' ? (
            // The reels and radios as a plain step list: every room, reel spot and radio location on the page.
            <div className="side-ee-info__guide">
              <GuideSteps label="Kino der Toten side Easter Eggs" steps={kinoSteps} />
            </div>
          ) : (
            <>
            {SIDE_EE_STEPS[mapKey] && (
              <div className="side-ee-info__guide">
                <GuideSteps label={`${meta.label} side Easter Eggs`} steps={SIDE_EE_STEPS[mapKey].steps} />
                <p className="side-ee-info__fallback">
                  Checked against{' '}
                  {SIDE_EE_STEPS[mapKey].sources.map((source, index) => (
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
                  <VideoCard
                    className="side-ee-info__video-card"
                    video={ee.videoUrl}
                    title={`${meta.label} side Easter Eggs`}
                    author={ee.author}
                    nocookie={ee.videoUrl.includes('nocookie')}
                    lite
                  />
                  {/* Fallback kept as a small muted line (Gandalf 2026-12-04: content kept, not removed). */}
                  <p className="side-ee-info__fallback"><a href={`https://www.youtube.com/watch?v=${youtubeId(ee.videoUrl)}`} target="_blank" rel="noopener noreferrer">Open the walkthrough on YouTube</a> if the embedded video is unavailable.</p>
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
