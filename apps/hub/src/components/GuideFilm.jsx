import React, { useState } from 'react';
import { IoPlay, IoReload } from 'react-icons/io5';
import ZoomImage from '../../../../shared/ui/ZoomImage';
import '../styles/compStyles/EggGuideCard.css';

export default function GuideFilm({ title, author, artwork, embedUrl, watchUrl, time, caption, referenceLabel }) {
  const [attempt, setAttempt] = useState(0);
  const playing = attempt > 0;
  const play = () => setAttempt(value => value + 1);
  return (
    <figure className="egg-film">
      <div className="egg-guide__video">
        {playing ? (
          <iframe key={attempt} src={embedUrl} title={title + ' video guide'} referrerPolicy="strict-origin-when-cross-origin" allowFullScreen
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen" />
        ) : (
          <button className="egg-film__play" type="button" aria-label={'Play ' + title + ' video guide' + (time ? ', ' + time : '')}
            onClick={play}>
            {artwork && <img src={artwork} alt="" />}
            <span><IoPlay aria-hidden="true" /></span>
          </button>
        )}
      </div>
      {(caption || author || watchUrl) && <figcaption>
        {(time || caption) && <div className="egg-film__cue">
          {time && <span className="egg-film__clock">{time}</span>}
          {caption && <strong>{caption}</strong>}
        </div>}
        {author && <span>Video by <strong>{author}</strong></span>}
        <div className="egg-film__actions">
          {referenceLabel && <ZoomImage src={artwork} alt={referenceLabel} triggerLabel="View still" />}
          {playing && <>
            <button type="button" onClick={play} aria-label={'Replay ' + title + (time ? ', ' + time : '')}><IoReload aria-hidden="true" /></button>
            {watchUrl && <a href={watchUrl} target="_blank" rel="noreferrer">Watch on YouTube ↗</a>}
          </>}
        </div>
      </figcaption>}
    </figure>
  );
}
