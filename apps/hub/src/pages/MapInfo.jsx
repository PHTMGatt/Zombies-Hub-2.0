import React from 'react';
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom';
import { IoArrowBack, IoArrowForward, IoPlay } from 'react-icons/io5';
import NotFound from '../../../../shared/ui/NotFound';
import mapInfo from '../data/mapInfo';
import mapData from '../data/mapData';
import { mapArtwork } from '../data/mapArtwork';
import { mainEggStatus } from '../data/guideStatus';
import { sameMapSlugs } from '../data/sameMap';
import { canonicalSlug, mapVariant } from '../data/mapVariant';
import '../styles/pageStyles/MapInfo.css';

const sideGuides = {
  'kino-der-toten': 'kino', 'mob-of-the-dead': 'mob', 'shadows-of-evil': 'soe',
  'der-eisendrache': 'de', 'zetsubou-no-shima': 'zns', 'gorod-krovi': 'gk', revelations: 'rev',
};

export default function MapInfo() {
  const { slug } = useParams();
  const [params] = useSearchParams();
  const { state } = useLocation();
  const catalogSearch = typeof state?.catalogSearch === 'string' ? state.catalogSearch : '';
  const map = mapVariant(mapData, slug, params.get('game'));
  if (!map.slug) return <NotFound />;

  const chronicles = map.dlc === 'Zombies Chronicles';
  const info = (chronicles && mapInfo[map.slug + '-chronicles']) || mapInfo[map.slug];
  const art = mapArtwork(map);
  const status = map.isEasterEgg ? mainEggStatus(map) : null;
  const otherSlugs = sameMapSlugs(canonicalSlug(slug));
  const editions = mapData.filter(other => other !== map && (other.slug === map.slug || otherSlugs.includes(other.slug)));
  const release = chronicles ? 'Black Ops III: Zombies Chronicles (2017)'
    : map.dlc === 'DLC 4 – Rezurrection' ? 'Black Ops: Rezurrection DLC (2011)' : info?.releasedIn;
  const year = release?.match(/\b(?:19|20)\d{2}\b/)?.[0];
  const sharedVideo = status?.kind === 'video' && chronicles && status.to === '/easter-eggs/' + map.slug;
  const guideRoute = sharedVideo ? status.to + '?game=' + encodeURIComponent(map.game) : status?.to;
  const side = sideGuides[map.slug];
  const original = map.slug === 'origins' && map.game === 'Black Ops 2';

  return (
    <article className="release-page">
      <Link className="release-back" to={{ pathname: '/allmaps', search: catalogSearch }}><IoArrowBack aria-hidden="true" /> All maps</Link>
      <div className="release-sheet">
        <figure className="release-art" style={{ '--release-art': 'url(' + art.src + ')' }}>
          <img src={art.src} alt={map.name + ' cover art'} />
        </figure>
        <section className="release-copy">
          <p className="release-edition">{map.game}{year && <span>{year}</span>}</p>
          <h1>{map.name}{original && <small className="map-original-stamp">OG</small>}</h1>
          <p className="release-dlc">{map.dlc}</p>
          {info?.description && <p className="release-description">{info.description}</p>}
          {(status?.kind === 'tracked' || status?.kind === 'video' || side) && (
            <nav className="release-actions" aria-label={map.name + ' guides'}>
              {status && status.kind !== 'none' && <Link to={guideRoute}>{status.kind === 'video' ? <IoPlay aria-hidden="true" /> : null}
                {status.kind === 'video' ? 'Video guide' : 'Main guide'} <IoArrowForward aria-hidden="true" /></Link>}
              {side && <Link to={'/side-easter-eggs/' + side + (side === 'kino' ? '?game=' + encodeURIComponent(map.game) : '')}>Side Easter Eggs <IoArrowForward aria-hidden="true" /></Link>}
            </nav>
          )}
        </section>
        {editions.length > 0 && <nav className="same-map release-editions" aria-label="Other releases">
          <span>Other releases</span>
          {editions.map(other => <Link key={other.slug + other.game} state={catalogSearch ? { catalogSearch } : undefined} to={'/info/' + other.slug + '?game=' + encodeURIComponent(other.game)}>
            {other.name} · {other.game} <IoArrowForward aria-hidden="true" /></Link>)}
        </nav>}
      </div>
    </article>
  );
}
