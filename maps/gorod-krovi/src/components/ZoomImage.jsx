import React, { useLayoutEffect, useRef, useState } from 'react';
import '../../../../shared/ui/ZoomImage.css';
import './ZoomImage.css';

export function PhotoDialog({ dialog, src, alt, width, height, children, className = '', onDismiss, openOnMount = false }) {
  const viewport = useRef(null);
  const photo = useRef(null);
  const focalPoint = useRef([0.5, 0.5]);
  const [detailWidth, setDetailWidth] = useState(0);
  const close = () => dialog.current?.close();

  useLayoutEffect(() => {
    if (openOnMount && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [openOnMount, dialog]);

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
    <dialog ref={dialog} className={`zoom-image__dialog ${className}`.trim()} aria-label={alt}
      onClose={() => { setDetailWidth(0); onDismiss?.(); }}>
      <div ref={viewport} className="zoom-image__viewport" data-detail={Boolean(detailWidth)}
        onClick={event => { if (event.target === event.currentTarget) close(); }}>
        <img ref={photo} src={src} alt={alt} width={width} height={height} loading={openOnMount ? 'eager' : 'lazy'} decoding="async"
          onClick={toggleZoom} style={detailWidth ? { width: detailWidth } : undefined} />
      </div>
      {children}
      <div className="zoom-image__tools">
        <button type="button" onClick={toggleZoom} aria-pressed={Boolean(detailWidth)}>{detailWidth ? 'Fit image' : 'Zoom in'}</button>
        <button type="button" className="zoom-image__close" onClick={close} autoFocus>Close</button>
      </div>
    </dialog>
  );
}

export default function ZoomImage({ src, alt, width, height, caption, triggerLabel, className = '' }) {
  const dialog = useRef(null);
  return (
    <figure className={`zoom-image ${className}`.trim()}>
      <button type="button" className={triggerLabel ? "zoom-image__text" : "zoom-image__open"} onClick={() => dialog.current?.showModal()} aria-label={triggerLabel ? undefined : `Enlarge: ${alt}`}>
        {triggerLabel || <>
          <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
          <span className="zoom-image__hint" aria-hidden="true">Tap to enlarge</span>
        </>}
      </button>
      {caption && <figcaption>{caption}</figcaption>}
      <PhotoDialog {...{ dialog, src, alt, width, height }} />
    </figure>
  );
}
