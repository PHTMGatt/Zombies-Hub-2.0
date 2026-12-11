import React, { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { IoArrowForward } from 'react-icons/io5';
import { mainEggStatus } from '../data/guideStatus';
import { catalogCardArtwork, mapSelectCover } from '../data/catalogCardArtwork';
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
  const dlcId = useId();
  const [cardRef, near] = useNearViewport();
  const [preview, setPreview] = useState(null);
  const [decoded, setDecoded] = useState(null);
  const isOriginal = map.slug === 'origins' && map.game === 'Black Ops 2';
  const { src: catalogCover, alternate, focus, fit } = catalogCardArtwork(map);
  const originalFace = mapSelectCover(map);
  const src = originalFace || catalogCover;
  const game = map.videoEditions ? map.videoEditions.map(edition => edition.game.replace('Black Ops ', '')).join(' / ') : null;
  const gameLabel = game ? 'Black Ops ' + game : map.game;
  const dlcLabel = game ? map.dlc + ' · Chronicles' : map.dlc;
  const imageStyle = near && src ? { backgroundImage: `url(${src})` } : undefined;
  const coverStyle = artworkOnly || !imageStyle ? imageStyle : { ...imageStyle, backgroundPosition: focus, backgroundSize: fit };
  const scenePreview = map.slug !== 'origins' && alternate;
  const activeArt = preview === 'dlc' ? map.hoverImage : preview === 'scene' && scenePreview;
  const dlcText = <p id={dlcId} className="map-dlc" data-pack-art={map.hoverImage ? true : undefined}
    onPointerEnter={event => { if (event.pointerType !== 'touch' && map.hoverImage) setPreview('dlc'); }}
    onPointerLeave={event => { if (event.pointerType !== 'touch') setPreview('scene'); }}>
    {dlcLabel}
  </p>;
  useEffect(() => {
    if (!activeArt) return;
    let current = true;
    const image = new Image();
    image.src = activeArt;
    image.decode().then(() => { if (current) setDecoded(activeArt); }).catch(() => {});
    return () => { current = false; };
  }, [activeArt]);

  const showingAlternate = Boolean(activeArt && decoded === activeArt);
  const backdropStyle = showingAlternate ? { backgroundImage: `url(${decoded})` } : imageStyle;
  const status = (map.hasEasterEgg ?? map.isEasterEgg) ? mainEggStatus(map) : null;
  const detail = badge ?? status?.badge;
  const Wrapper = disableLink ? 'div' : Link;
  const target = to ?? `/info/${map.slug}?game=${encodeURIComponent(map.game)}`;
  const link = disableLink ? {} : { to: target, state: to ? undefined : catalogState, 'aria-label': [map.name, gameLabel, isOriginal && 'Original guide', detail].filter(Boolean).join(' — ') };
  return (
    <Wrapper {...link} ref={cardRef} className={`map-card ${artworkOnly ? 'map-card--art' : isPreview ? 'preview-card' : 'lore-card'}`}
      aria-describedby={dlcId} data-map={map.slug} data-game={map.game} data-nameplate={originalFace ? true : undefined}
      onPointerEnter={event => setPreview(event.pointerType === 'touch' ? null : 'scene')}
      onPointerLeave={() => setPreview(null)}
      onFocus={event => { if (event.target.matches(':focus-visible')) setPreview(map.hoverImage ? 'dlc' : 'scene'); }} onBlur={() => setPreview(null)}>
      <div className="map-card__picture" aria-hidden="true" style={near && src ? { '--cover': `url(${src})` } : undefined}>
        {artworkOnly && <div className="map-card__art-backdrop" style={backdropStyle} />}
        <div className="bg-main" hidden={artworkOnly && showingAlternate} style={coverStyle} />
        <div className={`map-card__alternate${showingAlternate ? ' is-visible' : ''}`}
          style={decoded ? { backgroundImage: `url(${decoded})` } : undefined} />
        {artworkOnly && !originalFace && !showingAlternate && <div className="map-card__art-title"><span>{map.name}</span></div>}
      </div>
      {artworkOnly ? <div className="map-card__release">
        <h2 className="map-card__accessible-name">{map.name}</h2>
        {dlcText}
        {detail && <span className={`map-ee-chip map-ee-chip--${badgeKind ?? status?.kind}`}>{detail}</span>}
      </div> : <>
        <div className="map-card__meta" aria-hidden="true">
          <span className="map-game-chip">{gameLabel}</span>
          {detail && <span className={`map-ee-chip map-ee-chip--${badgeKind ?? status?.kind}`}>{isOriginal && detail === '✓ Complete' ? 'Full guide ✓' : detail}</span>}
        </div>
        <div className="map-info">
          <div><h2>{map.name}{isOriginal && <OriginalStamp />}</h2>{dlcText}</div>
          {!disableLink && <IoArrowForward className="map-card__arrow" aria-hidden="true" />}
        </div>
      </>}
    </Wrapper>
  );
}
