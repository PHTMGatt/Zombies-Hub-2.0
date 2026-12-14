import React, { useLayoutEffect, useRef, useState } from 'react';
import './ZoomImage.css';

export default function ZoomImage({ src, fullSrc, alt, width, height, caption, triggerLabel, className = '' }) {
  const dialog = useRef(null);
  const viewport = useRef(null);
  const photo = useRef(null);
  const focalPoint = useRef([0.5, 0.5]);
  const [isOpen, setIsOpen] = useState(false);
  const [detailWidth, setDetailWidth] = useState(0);
  const close = () => dialog.current?.close();

  function toggleZoom(event) {
    if (detailWidth) {
      setDetailWidth(0);
      return;
    }
    const image = photo.current;
    const rect = image.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    focalPoint.current = event.target === image
      ? [(event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height]
      : [0.5, 0.5];
    setDetailWidth(Math.max(image.naturalWidth, Math.ceil(rect.width * 2)));
  }

  useLayoutEffect(() => {
    const view = viewport.current;
    if (!detailWidth || !view) return;
    const [x, y] = focalPoint.current;
    view.scrollTo({
      left: photo.current.offsetLeft + x * photo.current.clientWidth - view.clientWidth / 2,
      top: photo.current.offsetTop + y * photo.current.clientHeight - view.clientHeight / 2,
      behavior: 'instant',
    });
  }, [detailWidth]);

  return (
    <figure className={`zoom-image ${className}`.trim()}>
      <button type="button" className={triggerLabel ? "zoom-image__text" : "zoom-image__open"} onClick={() => { dialog.current?.showModal(); setIsOpen(true); }} aria-label={`${triggerLabel || 'Enlarge'}: ${alt}`}>
        {triggerLabel || <>
          <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
          <span className="zoom-image__hint" aria-hidden="true">Tap to enlarge</span>
        </>}
      </button>
      {caption && <figcaption>{caption}</figcaption>}
      <dialog ref={dialog} className="zoom-image__dialog" aria-label={alt} onClose={() => { setDetailWidth(0); setIsOpen(false); }}>
        <div ref={viewport} className="zoom-image__viewport" data-detail={Boolean(detailWidth)}
          onClick={event => { if (event.target === event.currentTarget) close(); }}>
          <img ref={photo} src={isOpen && fullSrc ? fullSrc : src} alt={alt} width={width} height={height} loading="lazy" decoding="async"
            onClick={toggleZoom} style={detailWidth ? { width: detailWidth } : undefined} />
        </div>
        <div className="zoom-image__tools">
          <button type="button" onClick={toggleZoom} aria-pressed={Boolean(detailWidth)}>{detailWidth ? 'Fit image' : 'Zoom in'}</button>
          <button type="button" className="zoom-image__close" onClick={close} autoFocus>Close</button>
        </div>
      </dialog>
    </figure>
  );
}
