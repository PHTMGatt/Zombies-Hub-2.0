import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import RevPhotoDialog from './RevPhotoDialog';
import { FiExternalLink, FiMaximize2, FiPlay } from 'react-icons/fi';
import { HUNT_VIDEO } from '../data/huntData';
import { formatTime } from './RevOptionList';

export const PLAYER_READY_TIMEOUT_MS = 10000;

let apiPromise;
function getPlayerApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!apiPromise) {
    apiPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      const previous = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        previous?.();
        resolve(window.YT);
      };
      script.onerror = () => {
        script.remove();
        window.onYouTubeIframeAPIReady = previous;
        apiPromise = undefined;
        reject(new Error('YouTube player unavailable'));
      };
      document.head.appendChild(script);
    });
  }
  return apiPromise;
}

// The iframe owns the segment boundary. This also handles choosing an earlier clip while a later one plays.
function loadSegment(player, videoId, start, end) {
  player.loadVideoById({ videoId, startSeconds: start, endSeconds: end });
}

const GuideVideoPlayer = forwardRef(function GuideVideoPlayer({ title, poster, clip }, ref) {
  const embedRef = useRef(null);
  const playerRef = useRef(null);
  const pending = useRef(null);
  const [zoomed, setZoomed] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [state, setState] = useState('Ready');
  const videoId = HUNT_VIDEO.id;

  function playSegment(start, end) {
    if (!Number.isFinite(start) || start < 0) return false;
    setState('Loading');
    if (playerRef.current) {
      setFailed(false);
      loadSegment(playerRef.current, videoId, start, end);
    } else {
      pending.current = { start, end };
    }
    return true;
  }

  useImperativeHandle(ref, () => ({ playSegment }));

  useEffect(() => {
    const embed = embedRef.current;
    const host = document.createElement('div');
    embed.appendChild(host);
    let disposed = false;
    let player;
    const timer = window.setTimeout(() => {
      if (!playerRef.current) setFailed(true);
    }, PLAYER_READY_TIMEOUT_MS);

    getPlayerApi().then((api) => {
      if (disposed) return;
      player = new api.Player(host, {
        videoId, width: '100%', height: '100%',
        playerVars: { autoplay: 0, controls: 1, rel: 0, playsinline: 1 },
        events: {
          onReady: ({ target }) => {
            if (disposed) return;
            target.getIframe().title = title;
            playerRef.current = target;
            setReady(true);
            setFailed(false);
            if (pending.current) {
              loadSegment(target, videoId, pending.current.start, pending.current.end);
              pending.current = null;
            }
          },
          onStateChange: ({ data }) => {
            const label = { 0: 'Ended', 1: 'Playing', 2: 'Paused' }[data];
            if (!disposed && label) setState(label);
          },
          onError: () => { if (!disposed) setFailed(true); },
        },
      });
    }).catch(() => { if (!disposed) setFailed(true); });

    return () => {
      disposed = true;
      window.clearTimeout(timer);
      player?.destroy();
      embed.replaceChildren();
      playerRef.current = null;
      pending.current = null;
    };
  }, [title, videoId]);

  const showPoster = !ready || failed || state === 'Ready' || state === 'Ended';
  const youtubeHref = `https://www.youtube.com/watch?v=${videoId}&t=${clip.start}s`;

  const photoLabel = clip.photoLabel ?? 'Location photo';
  const photoTitle = photoLabel.includes('Area view') ? photoLabel : clip.title;
  const duration = clip.end - clip.start;

  function inspectPhoto() {
    if (state === 'Playing') playerRef.current?.pauseVideo?.();
    setZoomed(true);
  }

  return (
    <figure className="rev-video">
      <div className="rev-video__frame">
        <div className="rev-video__embed" inert={showPoster} ref={embedRef} />
        {showPoster && (
          <>
            <img className="rev-video__poster" src={poster} alt="" />
            <div className="rev-video__film-edge">
              <span className="rev-video__plate">{photoLabel}</span>
              {failed ? (
                <a className="rev-film-play rev-video__external" href={youtubeHref} target="_blank" rel="noopener noreferrer"
                  aria-label={`Play ${clip.title} on YouTube`}><FiExternalLink aria-hidden="true" /> Open clip</a>
              ) : (
                <button className="rev-film-play" type="button" aria-label={`Play ${clip.title}`}
                  onClick={() => playSegment(clip.start, clip.end)}>
                  <FiPlay aria-hidden="true" /> {state === 'Loading' ? 'Loading…' : 'Play clip'}
                </button>
              )}
            </div>
          </>
        )}
      </div>
      <figcaption className="rev-video__caption">
        <div className="rev-video__now" role="status">
          <span className="rev-video__slate">
            <span className="rev-video__label">{failed ? 'Selected' : state}</span>
            <span>{formatTime(clip.start)} – {formatTime(clip.end)}</span>
            {duration > 0 && <span>{duration}s</span>}
          </span>
          <strong className="rev-video__title">{clip.headline ?? clip.title}</strong>
          {clip.headline && clip.title !== clip.headline && <span className="rev-sr-only"> {clip.title}</span>}
          {clip.cue && <span className="rev-video__cue">{clip.cue}</span>}
          {failed && <span className="rev-sr-only">Player unavailable here. Open the clip on YouTube.</span>}
        </div>
        <div className="rev-video__tools">
          <button type="button" className="rev-photo-open" onClick={inspectPhoto} aria-label={`Enlarge photo: ${photoTitle}`}>
            <FiMaximize2 aria-hidden="true" /><span>Photo</span>
          </button>
          {!failed && <a className="rev-video__external" href={youtubeHref} target="_blank" rel="noopener noreferrer"
            aria-label={`Watch ${clip.title} at ${formatTime(clip.start)} on YouTube`}
            title={`Video by ${HUNT_VIDEO.author}`}>YouTube <FiExternalLink aria-hidden="true" /></a>}
        </div>
      </figcaption>
      {zoomed && <RevPhotoDialog image={{ src: poster, alt: photoTitle }} onClose={() => setZoomed(false)} />}
    </figure>
  );
});

export default GuideVideoPlayer;
