import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { FiMaximize2, FiPlay, FiRotateCcw } from 'react-icons/fi';
import { HUNT_VIDEO } from '../data/huntData';
import RevPhotoDialog from './RevPhotoDialog';
import { formatTime } from './RevOptionList';

function TimedClip({ clip, title, onStatus }) {
  const container = useRef(null);
  const { start, end } = clip;

  useEffect(() => {
    const host = document.createElement('div');
    container.current.appendChild(host);
    let player;
    let ready;
    let disposed = false;
    let finished = false;
    let needsNativePlay = false;
    let previousTime;
    let waitingSince = performance.now();

    function loadSegment(target) {
      target.loadVideoById({ videoId: HUNT_VIDEO.id, startSeconds: start, endSeconds: end });
    }

    function fail() {
      if (!disposed) onStatus('Unavailable');
    }

    function connect() {
      player = new window.YT.Player(host, {
        width: '100%', height: '100%', videoId: HUNT_VIDEO.id,
        playerVars: {
          controls: 1, playsinline: 1, rel: 0, start, end,
          ...(window.location.protocol.startsWith('http') ? { origin: window.location.origin } : {}),
        },
        events: {
          onReady: ({ target }) => {
            if (disposed) return;
            ready = target;
            target.getIframe().title = title;
            waitingSince = performance.now();
            loadSegment(target);
          },
          onStateChange: ({ data, target }) => {
            if (disposed) return;
            if (data === 0) {
              finished = true;
              onStatus('Finished');
            } else if (data === 1) {
              if (needsNativePlay) waitingSince = performance.now();
              needsNativePlay = false;
              if (finished) {
                finished = false;
                waitingSince = performance.now();
                loadSegment(target);
              }
              onStatus('Playing');
            } else if (data === 3 && needsNativePlay) {
              needsNativePlay = false;
              waitingSince = performance.now();
              onStatus('Loading');
            } else if (data === 2 && !finished) {
              onStatus('Paused');
            }
          },
          onAutoplayBlocked: () => {
            if (disposed) return;
            needsNativePlay = true;
            onStatus('Press play');
          },
          onError: fail,
        },
      });
    }

    // Load only after Play. An unavailable script can be requested afresh on Retry.
    let script;
    if (!window.YT?.Player) {
      script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.onerror = fail;
      document.head.appendChild(script);
    }

    function checkClock() {
      if (!player && window.YT?.Player) connect();
      if (finished || needsNativePlay) return;
      const time = ready?.getCurrentTime();
      const state = ready?.getPlayerState();
      if ((state === 1 || state === 2) && time >= end) {
        finished = true;
        if (state === 1) ready.pauseVideo();
        onStatus('Finished');
        return;
      }
      if (state === 2 || (time > start && time !== previousTime)) waitingSince = performance.now();
      if (performance.now() - waitingSince >= 15000) fail();
      previousTime = time;
    }
    checkClock();
    const clock = window.setInterval(checkClock, 100);
    return () => {
      disposed = true;
      window.clearInterval(clock);
      if (script) { script.onerror = null; script.remove(); }
      player?.destroy();
      host.remove();
    };
  }, [start, end, title, onStatus]);

  return <div className="rev-video__embed" ref={container} />;
}

const GuideVideoPlayer = forwardRef(function GuideVideoPlayer({ title, poster, filmPoster, clip }, ref) {
  const [status, setStatus] = useState('Ready');
  const [attempt, setAttempt] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const photoLabel = clip.photoLabel ?? 'Location photo';
  const photoTitle = clip.photoTitle ?? (photoLabel.includes('Area view') ? photoLabel : clip.title);
  const showCover = status === 'Ready' || status === 'Unavailable';

  function showPhoto() {
    setAttempt(0);
    setStatus('Ready');
    setZoomed(false);
  }
  function play() {
    setZoomed(false);
    setStatus('Loading');
    setAttempt(value => value + 1);
  }

  useImperativeHandle(ref, () => ({ showPhoto, play }), []);

  return (
    <figure className="rev-video">
      <div className="rev-video__frame">
        {showCover ? (
          <button className="rev-video__cover" type="button" onClick={play}
            aria-label={`${status === 'Unavailable' ? 'Retry' : 'Play'} ${clip.title} from ${formatTime(clip.start)} to ${formatTime(clip.end)}`}>
            <img className="rev-video__poster" src={filmPoster ?? poster} alt="" />
            <span className="rev-film-play" aria-hidden="true"><FiPlay /></span>
            {!filmPoster && photoLabel !== 'Location photo' && <span className="rev-video__plate">{photoLabel}</span>}
          </button>
        ) : (
          <TimedClip key={attempt} clip={clip} title={`${title} · ${clip.title}`} onStatus={setStatus} />
        )}
      </div>
      <figcaption className="rev-video__caption">
        <span className="rev-video__time">{formatTime(clip.start)} – {formatTime(clip.end)}</span>
        <div className="rev-video__now" role="status">
          <strong>{clip.headline ?? clip.title}</strong>
          {clip.headline && clip.title !== clip.headline && <span className="rev-sr-only"> {clip.title}</span>}
          {status !== 'Ready' && <span className="rev-video__label">{status === 'Unavailable' ? 'Video unavailable · retry' : status}</span>}
        </div>
        <div className="rev-video__tools">
          {!showCover && <button type="button" onClick={play} aria-label={`Replay ${clip.title}`}><FiRotateCcw aria-hidden="true" /></button>}
          <button type="button" className="rev-photo-open" onClick={() => { showPhoto(); setZoomed(true); }} aria-label={`Enlarge photo: ${photoTitle}`}>
            <FiMaximize2 aria-hidden="true" /><span>{filmPoster ? 'Location photo' : 'Photo'}</span>
          </button>
        </div>
      </figcaption>
      {zoomed && <RevPhotoDialog image={{ src: poster, alt: photoTitle }} onClose={() => setZoomed(false)} />}
    </figure>
  );
});

export default GuideVideoPlayer;
