import React, { useState } from 'react';
import './VideoCard.css';

// One video card for the whole hub (Bryen 2026-12-04: "every card is different they should be uniformed").
// 16:9 frame + one caption bar: title, source, an optional "Playing m:ss – m:ss" chip and one "Watch on YouTube" action.
// - `lite`: single-video pages show the poster and one play button; the player loads on tap (faster page, one target).
// - `children`: a page that drives its own player (react-youtube seekTo) renders it inside the frame.
// - otherwise an iframe at `start`/`end`, autoplaying when `autoplay` is set (timestamp pickers).

export const youtubeId = (url = '') => url.match(/(?:\?v=|\/embed\/|\.be\/)([a-zA-Z0-9_-]{11})/)?.[1] ?? url;

const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export default function VideoCard({
  video, title, author, note, start, end, autoplay = false, lite = false, nocookie = false, children, className = '',
}) {
  const id = youtubeId(video);
  const [playing, setPlaying] = useState(false);
  const host = nocookie ? 'https://www.youtube-nocookie.com' : 'https://www.youtube.com';
  const params = new URLSearchParams({ rel: '0' });
  if (start != null) params.set('start', String(start));
  if (end != null) params.set('end', String(end));
  if (autoplay || playing) params.set('autoplay', '1');
  const watch = `https://www.youtube.com/watch?v=${id}${start ? `&t=${start}s` : ''}`;
  const segment = start != null && end != null ? `${clock(start)} – ${clock(end)}` : null;

  let frame;
  if (children) frame = children;
  else if (lite && !playing) {
    frame = (
      <button type="button" className="zh-video__poster" onClick={() => setPlaying(true)} aria-label={`Play: ${title}`}>
        <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" decoding="async" />
        <span className="zh-video__play" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="26" height="26"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
        </span>
      </button>
    );
  } else {
    frame = (
      <iframe
        key={`${start}-${end}-${autoplay}`}
        src={`${host}/embed/${id}?${params}`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }

  return (
    <figure className={`zh-video ${className}`.trim()}>
      <div className="zh-video__frame">{frame}</div>
      <figcaption className="zh-video__bar">
        <span className="zh-video__text">
          <strong className="zh-video__title">{title}</strong>
          <span className="zh-video__source">
            {author ? `${author} · YouTube` : 'YouTube'}
            {segment && <span className="zh-video__segment">Playing {segment}</span>}
          </span>
          {note && <span className="zh-video__note">{note}</span>}
        </span>
        <a className="zh-video__action" href={watch} target="_blank" rel="noopener noreferrer">
          Watch on YouTube <span aria-hidden="true">↗</span>
        </a>
      </figcaption>
    </figure>
  );
}
