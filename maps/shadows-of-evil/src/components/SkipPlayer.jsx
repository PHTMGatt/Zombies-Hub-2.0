import React, { useEffect, useRef } from 'react';
import { IoClose } from 'react-icons/io5';

// Plays one moment of a tutorial on the page. Nothing loads from YouTube until a time is pressed.
export default function SkipPlayer({ clip, onClose }) {
  const box = useRef(null);
  useEffect(() => {
    if (clip) box.current?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }, [clip]);
  if (!clip) return null;
  const { videoId, seconds, label, href, time } = clip;
  return (
    <div className="soe-player" ref={box}>
      <div className="soe-player__head">
        <strong>{label} <span>{time}</span></strong>
        <a href={href} target="_blank" rel="noreferrer">Open on YouTube</a>
        <button type="button" onClick={onClose} aria-label="Close the video"><IoClose aria-hidden="true" /></button>
      </div>
      <iframe key={videoId + seconds} title={label + ', from ' + time} referrerPolicy="strict-origin-when-cross-origin"
        src={`https://www.youtube-nocookie.com/embed/${videoId}?start=${seconds}&autoplay=1&rel=0`}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
    </div>
  );
}

// A plain click plays here; a middle or modified click still opens YouTube.
export const playHere = (clip, play) => (event) => {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  event.preventDefault();
  play(clip);
};
