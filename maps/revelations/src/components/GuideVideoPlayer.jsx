import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { FiExternalLink } from 'react-icons/fi';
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

  return (
    <figure className="rev-video">
      <div className="rev-video__frame">
        <div className="rev-video__embed" inert={showPoster} ref={embedRef} />
        {showPoster && (
          <>
            <img className="rev-video__poster" src={poster} alt="" />
            {failed ? (
              <a className="rev-video__start" href={youtubeHref} target="_blank" rel="noopener noreferrer"
                tabIndex={-1} aria-hidden="true" title={`Open ${clip.title} on YouTube`}>
                <span className="rev-video__play-icon"><FiExternalLink /></span>
              </a>
            ) : (
              <button
                type="button"
                className="rev-video__start"
                aria-label={`Play ${clip.title}`}
                onClick={() => playSegment(clip.start, clip.end)}
              >
                <span className="rev-video__play-icon" aria-hidden="true" />
              </button>
            )}
          </>
        )}
      </div>
      <figcaption className="rev-video__bar">
        <span className="rev-video__now" role="status">
          <span className="rev-video__label">{failed ? 'Selected' : state}</span>{' '}
          <span className="rev-video__title">{clip.title}</span>
          {failed && <span className="rev-video__warning">Player unavailable here. Open the clip on YouTube.</span>}
        </span>
        <a
          className="rev-video__external"
          href={youtubeHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Watch ${clip.title} at ${formatTime(clip.start)} on YouTube`}
          title={`Video by ${HUNT_VIDEO.author}`}
        >
          YouTube {formatTime(clip.start)} <FiExternalLink aria-hidden="true" />
        </a>
      </figcaption>
    </figure>
  );
});

export default GuideVideoPlayer;
