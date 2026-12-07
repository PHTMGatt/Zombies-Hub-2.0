import React, { forwardRef, useImperativeHandle, useState } from 'react';
import { FiMaximize2, FiPlay, FiRotateCcw } from 'react-icons/fi';
import { HUNT_VIDEO } from '../data/huntData';
import RevPhotoDialog from './RevPhotoDialog';
import { formatTime } from './RevOptionList';

const GuideVideoPlayer = forwardRef(function GuideVideoPlayer({ title, poster, clip }, ref) {
  const [attempt, setAttempt] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const photoLabel = clip.photoLabel ?? 'Location photo';
  const photoTitle = photoLabel.includes('Area view') ? photoLabel : clip.title;
  const duration = clip.end - clip.start;

  useImperativeHandle(ref, () => ({
    showPhoto() {
      setAttempt(0);
      setZoomed(false);
    },
  }), []);

  const params = new URLSearchParams({
    start: String(clip.start), end: String(clip.end), autoplay: '1', playsinline: '1', controls: '1', rel: '0',
  });
  const embedUrl = `https://www.youtube-nocookie.com/embed/${HUNT_VIDEO.id}?${params}`;

  function inspectPhoto() {
    setAttempt(0);
    setZoomed(true);
  }

  return (
    <figure className="rev-video">
      <div className="rev-video__frame">
        {attempt ? (
          <iframe key={attempt} className="rev-video__embed"
            src={embedUrl} title={`${title} · ${clip.title}`}
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
        ) : (
          <button className="rev-video__cover" type="button" onClick={() => setAttempt(1)}
            aria-label={`Play ${clip.title} from ${formatTime(clip.start)} to ${formatTime(clip.end)}`}>
            <img className="rev-video__poster" src={poster} alt="" />
            <span className="rev-video__film-edge" aria-hidden="true">
              <span className="rev-video__plate">{photoLabel}</span>
              <span className="rev-film-play"><FiPlay /> Play</span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="rev-video__caption">
        <div className="rev-video__now" role="status">
          <span className="rev-video__slate">
            <span className="rev-video__label">{attempt ? 'Clip' : 'Selected'}</span>
            <span>{formatTime(clip.start)} – {formatTime(clip.end)}</span>
            {duration > 0 && <span>{duration}s</span>}
          </span>
          <strong className="rev-video__title">{clip.headline ?? clip.title}</strong>
          {clip.headline && clip.title !== clip.headline && <span className="rev-sr-only"> {clip.title}</span>}
          {clip.cue && <span className="rev-video__cue">{clip.cue}</span>}
        </div>
        <div className="rev-video__tools">
          {attempt > 0 && <button type="button" onClick={() => setAttempt(value => value + 1)}
            aria-label={`Replay ${clip.title}`}><FiRotateCcw aria-hidden="true" /> Replay</button>}
          <button type="button" className="rev-photo-open" onClick={inspectPhoto} aria-label={`Enlarge photo: ${photoTitle}`}>
            <FiMaximize2 aria-hidden="true" /><span>Photo</span>
          </button>
        </div>
      </figcaption>
      {zoomed && <RevPhotoDialog image={{ src: poster, alt: photoTitle }} onClose={() => setZoomed(false)} />}
    </figure>
  );
});

export default GuideVideoPlayer;
