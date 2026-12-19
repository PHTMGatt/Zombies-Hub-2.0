import React from 'react';
import { useParams, useLocation, useNavigate, Link, Navigate } from 'react-router-dom';
import sideEEArtwork, { kinoArtwork } from '../data/sideEEArtwork';
import sideEEs from '../data/sideEE';
import SecretFilm from '../components/SecretFilm';
import SideEECard from '../components/SideEECard';
import NotFound from '../../../../shared/ui/NotFound';
import { fragmentId } from '../../../../shared/guide/useHashLanding';
import GuideSteps from '../../../../shared/guide/GuideSteps';
import KinoProjection from '../components/KinoProjection';
import ZoomImage from '../../../../shared/ui/ZoomImage';
import { soeSteps, soeSources } from '../data/sideEE/SOE';
import { gkSteps, gkSources } from '../data/sideEE/GK';
import { deSteps, deSources } from '../data/sideEE/DE';
import { mobSteps, mobSources } from '../data/sideEE/MOB';
import { znsSteps, znsSources } from '../data/sideEE/ZNS';
import { revSteps, revSources } from '../data/sideEE/REV';
import '../styles/SideEE/SideEEInfo.css';

import castle from '../assets/images/Featured/DE.webp';
import docks from '../assets/images/Catalog/clean/BO2/mob-of-the-dead.webp';
import city from '../assets/images/Featured/Ruby-Rabbit.webp';
import dragon from '../assets/images/Featured/GK.webp';
import islands from '../assets/images/Featured/Rev.webp';
import facility from '../assets/images/Maps/Zetsubou_No_Shima.webp';

const banners = { de: castle, mob: docks, soe: city, gk: dragon, rev: islands, zns: facility };

// Maps whose side eggs are also a checked step list above the video (each item confirmed by two or more guides).
const SIDE_EE_STEPS = {
  gk: { steps: gkSteps, sources: gkSources },
  de: { steps: deSteps, sources: deSources },
  soe: { steps: soeSteps, sources: soeSources },
  mob: { steps: mobSteps, sources: mobSources, opening: 'golden-spork' },
  zns: { steps: znsSteps, sources: znsSources },
  rev: { steps: revSteps, sources: revSources, opening: 'hats' },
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
  const query = new URLSearchParams(location.search);
  // ?ref= is how links named a secret before the picker.
  const requested = fragmentId(location.hash) || query.get('secret') || query.get('ref');
  const selected = reference?.steps.find(step => step.id === (requested || reference.opening)) ?? reference?.steps[0];
  const choose = event => {
    const params = new URLSearchParams(location.search);
    params.delete('ref');
    params.set('secret', event.target.value);
    navigate({ pathname: location.pathname, search: params.toString(), hash: '' },
      { replace: true, preventScrollReset: true, state: { inPlaceSelection: true } });
  };
  const game = query.get('game');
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

  const headerArt = mapKey === 'kino' ? kinoArtwork(game) : meta.artwork;
  return (
    <div className="side-ee-info-page">
      <div className={`side-ee-info${reference ? ' side-reference' : ''}`} data-map={mapKey}>
        <div className="side-ee-info__header">
          <img src={banners[mapKey] ?? headerArt.src} alt="" />
          <h1 className="side-ee-info__title">{meta.label}</h1>
        </div>

        <div className="side-ee-info__body">
          {reference && <label className="side-reference__picker">Map secret
            <select value={selected.id} onChange={choose}>
              {reference.steps.map(step => <option key={step.id} value={step.id}>{step.title}</option>)}
            </select>
          </label>}
          {mapKey === 'kino' ? (
            <KinoProjection key={game} game={game} />
          ) : (
            <>
            {reference && (
              <div className="side-ee-info__guide">
                <GuideSteps label={`${meta.label} side Easter Eggs`} steps={reference.steps} activeStepId={selected.id} />
                {selected.artwork && <ZoomImage src={selected.artwork} alt={selected.title} />}
                <details className="side-reference__sources"><summary>Sources</summary>
                  Checked against{' '}
                  {reference.sources.map((source, index) => (
                    <React.Fragment key={source.href}>
                      {index > 0 && ', '}
                      <a href={source.href} target="_blank" rel="noopener noreferrer">{source.label}</a>
                    </React.Fragment>
                  ))}.
                </details>
              </div>
            )}
            <SecretFilm key={mapKey + '/' + (selected?.id ?? '')} step={selected} artwork={meta.artwork.src}
              walkthrough={entries.find(entry => entry.videoUrl)} />
            {entries.filter(entry => !entry.videoUrl).map(entry => (
              <SideEECard key={entry.id} title={entry.title} description={entry.description} />
            ))}
            </>
          )}

          <Link to="/side-easter-eggs" className="side-ee-info__back-link">← Back to Side Easter Eggs</Link>
        </div>
      </div>
    </div>
  );
}
