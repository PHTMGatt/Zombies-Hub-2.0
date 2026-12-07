import React, { useState } from 'react';
import { IoPlay } from 'react-icons/io5';
import '../styles/compStyles/EggGuideCard.css';

export default function GuideFilm({ title, author, artwork, embedUrl, watchUrl, time, caption }) {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className="egg-film">
      <div className="egg-guide__video">
        {playing ? (
          <iframe src={embedUrl} title={title + ' video guide'} referrerPolicy="strict-origin-when-cross-origin" allowFullScreen
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen" />
        ) : (
          <button className="egg-film__play" type="button" aria-label={'Play ' + title + ' video guide' + (time ? ', ' + time : '')}
            onClick={() => setPlaying(true)}>
            {artwork && <img src={artwork} alt="" />}
            <span><IoPlay aria-hidden="true" /></span>
            {time && <small className="egg-film__time" aria-hidden="true">{time}</small>}
          </button>
        )}
      </div>
      {(caption || author || watchUrl) && <figcaption>
        {caption && <strong>{caption}</strong>}
        {author && <span>Video by <strong>{author}</strong></span>}
        {watchUrl && <a style={playing ? undefined : { visibility: 'hidden' }} href={watchUrl} target="_blank" rel="noreferrer">Watch on YouTube ↗</a>}
      </figcaption>}
    </figure>
  );
}
