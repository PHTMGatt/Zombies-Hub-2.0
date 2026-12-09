import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { IoArrowForward } from 'react-icons/io5';
import { mainEggStatus } from '../data/guideStatus';
import mobCover from '../assets/images/Featured/MOTD.webp';
import { mapArtwork } from '../data/mapArtwork';
import '../styles/compStyles/MapCard.css';

function OriginalStamp() {
  return <span className="map-original-stamp" aria-hidden="true">OG</span>;
}

function useNearViewport() {
  const ref = useRef(null);
  const [near, setNear] = useState(() => typeof IntersectionObserver === 'undefined');
  useEffect(() => {
    if (near || !ref.current) return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        setNear(true);
        observer.disconnect();
      }
    }, { rootMargin: '600px 0px' });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [near]);
  return [ref, near];
}

export default function MapCard({ map, isPreview = true, disableLink = false, to, badge, badgeKind, catalogState, artworkOnly = false }) {
  const [cardRef, near] = useNearViewport();
  const [hover, setHover] = useState(false);
  const [decoded, setDecoded] = useState(null);
  const isOriginal = map.slug === 'origins' && map.game === 'Black Ops 2';
  const archiveCover = map.slug === 'mob-of-the-dead' ? mobCover : isOriginal ? map.layoutImage : map.coverImage;
  const { src, alternate, focus } = artworkOnly
    ? { src: archiveCover, alternate: isOriginal ? map.coverImage : map.layoutImage }
    : mapArtwork(map);
  const game = map.videoEditions ? map.videoEditions.map(edition => edition.game.replace('Black Ops ', '')).join(' / ') : null;
  const gameLabel = game ? 'Black Ops ' + game : map.game;
  const dlcLabel = game ? map.dlc + ' · Chronicles' : map.dlc;
  const activeArt = hover && alternate;
  useEffect(() => {
    if (!activeArt) return;
    let current = true;
    const image = new Image();
    image.src = activeArt;
    image.decode().then(() => { if (current) setDecoded(activeArt); }).catch(() => {});
    return () => { current = false; };
  }, [activeArt]);

  const status = (map.hasEasterEgg ?? map.isEasterEgg) ? mainEggStatus(map) : null;
  const detail = badge ?? status?.badge;
  const Wrapper = disableLink ? 'div' : Link;
  const target = to ?? `/info/${map.slug}?game=${encodeURIComponent(map.game)}`;
  const link = disableLink ? {} : { to: target, state: to ? undefined : catalogState, 'aria-label': [map.name, gameLabel, isOriginal && 'Original guide', detail].filter(Boolean).join(' — ') };
  return (
    <Wrapper {...link} ref={cardRef} className={`map-card ${isPreview ? 'preview-card' : 'lore-card'}`}
      data-map={map.slug} data-game={map.game}
      onPointerEnter={event => setHover(event.pointerType !== 'touch')}
      onPointerLeave={() => setHover(false)}
      onFocus={event => setHover(event.target.matches(':focus-visible'))} onBlur={() => setHover(false)}>
      <div className="map-card__picture" aria-hidden="true" style={near && src ? { '--cover': `url(${src})` } : undefined}>
        {artworkOnly && <div className="map-card__art-backdrop" style={near && src ? { backgroundImage: `url(${src})` } : undefined} />}
        <div className="bg-main" style={near && src ? { backgroundImage: `url(${src})`, backgroundPosition: focus } : undefined} />
        <div className={`map-card__alternate${activeArt && decoded === activeArt ? ' is-visible' : ''}`}
          style={decoded ? { backgroundImage: `url(${decoded})` } : undefined} />
      </div>
      {artworkOnly ? <h2 className="map-card__art-title">{map.name}</h2> : <>
        <div className="map-card__meta" aria-hidden="true">
          <span className="map-game-chip">{gameLabel}</span>
          {detail && <span className={`map-ee-chip map-ee-chip--${badgeKind ?? status?.kind}`}>{isOriginal && detail === '✓ Complete' ? 'Full guide ✓' : detail}</span>}
        </div>
        <div className="map-info">
          <div><h2>{map.name}{isOriginal && <OriginalStamp />}</h2><p className="map-dlc">{dlcLabel}</p></div>
          {!disableLink && <IoArrowForward className="map-card__arrow" aria-hidden="true" />}
        </div>
      </>}
    </Wrapper>
  );
}
