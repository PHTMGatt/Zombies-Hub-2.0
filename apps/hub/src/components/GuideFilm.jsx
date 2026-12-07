import React, { useState } from 'react';
import { IoPlay, IoReload } from 'react-icons/io5';
import '../styles/compStyles/EggGuideCard.css';

export default function GuideFilm({ title, author, artwork, embedUrl, watchUrl, time, caption }) {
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
            {time && <small className="egg-film__time" aria-hidden="true">{time}</small>}
          </button>
        )}
      </div>
      {(caption || author || watchUrl) && <figcaption>
        {caption && <strong>{caption}</strong>}
        {author && <span>Video by <strong>{author}</strong></span>}
        <span className="egg-film__actions" style={playing ? undefined : { visibility: 'hidden' }}>
          <button type="button" onClick={play} aria-label={'Replay ' + title + (time ? ', ' + time : '')}><IoReload aria-hidden="true" /></button>
          {watchUrl && <a href={watchUrl} target="_blank" rel="noreferrer">Watch on YouTube ↗</a>}
        </span>
      </figcaption>}
    </figure>
  );
}
