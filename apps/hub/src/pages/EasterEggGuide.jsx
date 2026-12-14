import React from 'react';
import GuideFilm from '../components/GuideFilm';
import { useParams, useSearchParams, Navigate, Link } from 'react-router-dom';
import guides from '../data/EasterEggGuides';
import { getDedicatedGuideRoute } from '../data/dedicatedGuides';
import NotFound from '../../../../shared/ui/NotFound';
import mapData from '../data/mapData';
import { videoGuideRoute } from '../data/guideStatus';
import { mapVariant } from '../data/mapVariant';
import { mapArtwork } from '../data/mapArtwork';
import questFilmStills from '../data/questFilmStills';
import mapInfo from '../data/mapInfo';
import ComingSoon from './ComingSoon';
import { comingSoonSlugs, videoTodoSlugs } from '../data/videoTodo';
import '../styles/compStyles/EggGuideCard.css';

// A main Easter Egg with no video guide yet: title, one line, a clearly empty video card and related maps.
// Facts come from the map's own data; no video id is invented (see data/videoTodo.js).
function VideoPending({ map, slug, guide }) {
  const info = mapInfo[slug];
  const title = guide?.title ?? map?.name ?? info?.name ?? slug;
  const line = (guide?.description ?? map?.description ?? info?.description ?? '').split(/(?<=\.)\s/)[0];
  const game = guide?.game ?? map?.game;
  const related = mapData
    .filter(item => item.isEasterEgg && item.slug !== slug && item.game === game)
    .filter((item, index, all) => all.findIndex(other => other.slug === item.slug) === index)
    .slice(0, 4);
  return (
    <div className="egg-card guide-page">
      <header className="egg-guide__header">
        <span>MAIN EASTER EGG{game ? ` · ${game}` : ''}</span>
        <h1>{title}</h1>
        {line && <p>{line}</p>}
      </header>
      <div className="egg-guide__layout">
        <div className="egg-guide__pending" role="note">Video guide coming soon</div>
        <aside className="egg-guide__sidebar">
          {game && <div className="egg-guide__meta-row"><span>Game</span><strong>{game}</strong></div>}
          {map?.dlc && <div className="egg-guide__meta-row"><span>DLC</span><strong>{map.dlc}</strong></div>}
          {related.length > 0 && (
            <nav className="egg-guide__related" aria-label="Related maps">
              {related.map(item => (
                <Link key={item.slug} to={getDedicatedGuideRoute(item.slug, item.game) ?? `/easter-eggs/${item.slug}`} className="egg-card__link">
                  {item.name} →
                </Link>
              ))}
            </nav>
          )}
          <Link to="/easter-eggs" className="egg-card__link">← Easter Egg Maps</Link>
        </aside>
      </div>
    </div>
  );
}

export default function EasterEggGuide() {
  const { slug: requestedSlug } = useParams();
  const slug = requestedSlug.replace(/-chronicles$/, '');
  const [params] = useSearchParams();
  const game = requestedSlug.endsWith('-chronicles') ? 'Black Ops 3' : params.get('game');
  const dedicatedRoute = getDedicatedGuideRoute(slug, game);

  if (dedicatedRoute) {
    return <Navigate to={dedicatedRoute} replace />;
  }

  // One route per game for a map in two games: `<slug>` is the original, `<slug>-chronicles` the BO3 remaster.
  const variant = mapVariant(mapData, requestedSlug, game);
  const editionRoute = variant.slug && videoGuideRoute(variant);
  if (game && editionRoute && editionRoute.split('?')[0] !== '/easter-eggs/' + requestedSlug) {
    return <Navigate replace to={editionRoute} />;
  }
  if (comingSoonSlugs.includes(requestedSlug)) return <ComingSoon map={variant} />;
  if (videoTodoSlugs.includes(requestedSlug) && variant?.isEasterEgg) return <VideoPending map={variant} slug={slug} />;

  // The BO3 remaster has its own guide entry (`<slug>-chronicles`); otherwise the entry for the original slug.
  const guide = guides.find(g => g.slug === requestedSlug) ?? guides.find(g => g.slug === slug);
  if (!guide) {
    const map = mapData.find(item => item.slug === slug && item.isEasterEgg);
    return map ? <VideoPending map={map} slug={slug} /> : <NotFound />;
  }

  const match = guide.videoUrl?.match(/(?:\?v=|\/embed\/|\.be\/)([a-zA-Z0-9_-]{11})/);
  const embedUrl = match ? `https://www.youtube.com/embed/${match[1]}?autoplay=1&playsinline=1&rel=0` : null;

  if (!embedUrl) {
    return <VideoPending map={mapData.find(item => item.slug === slug)} slug={slug} guide={guide} />;
  }

  const art = mapArtwork(variant);
  const capture = questFilmStills[guide.slug];
  const still = !capture?.game || capture.game === variant.game ? capture : undefined;
  return (
    <article className="egg-card guide-page egg-screening" data-map={requestedSlug} style={{ '--screening-scene': `url(${art.src})` }}>
      <header className="egg-guide__header">
        <span>VIDEO GUIDE · {variant.game ?? guide.game}</span>
        <h1>{guide.title}</h1>
      </header>

      <div className="egg-guide__layout">
        <GuideFilm key={requestedSlug} title={guide.title} author={guide.author} watchUrl={guide.videoUrl} artwork={still?.src ?? art.alternate ?? art.src}
          referenceLabel={still?.label} caption={still?.label} embedUrl={embedUrl} />
        <aside className="egg-guide__sidebar">
          <p className="egg-screening__brief">{variant.game && variant.game !== guide.game
            ? (mapInfo[slug + '-chronicles'] ?? mapInfo[slug])?.description : guide.description}</p>
          <dl className="egg-screening__credits">
            <div><dt>DLC</dt><dd>{variant.game && variant.game !== guide.game ? variant.dlc : guide.dlc}</dd></div>
            {guide.released && variant.game === guide.game && <div><dt>Released</dt><dd>{guide.released}</dd></div>}
          </dl>
          <Link to="/easter-eggs" className="egg-card__link">← Easter Egg Maps</Link>
        </aside>
      </div>
    </article>
  );
}
