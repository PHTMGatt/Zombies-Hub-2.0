import React, { useState } from 'react';
import { IoPlay } from 'react-icons/io5';
import '../styles/compStyles/EggGuideCard.css';

export default function GuideFilm({ title, author, artwork, embedUrl, watchUrl }) {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className="egg-film">
      <div className="egg-guide__video">
        {playing ? (
          <iframe src={embedUrl} title={title + ' Easter Egg guide'} referrerPolicy="strict-origin-when-cross-origin" allowFullScreen
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen" />
        ) : (
          <button className="egg-film__play" type="button" aria-label={'Play ' + title + ' video guide'}
            onClick={() => setPlaying(true)}>
            {artwork && <img src={artwork} alt="" />}
            <span><IoPlay aria-hidden="true" /></span>
          </button>
        )}
      </div>
      {(author || (playing && watchUrl)) && <figcaption>
        {author && <span>Video by <strong>{author}</strong></span>}
        {playing && watchUrl && <a href={watchUrl} target="_blank" rel="noreferrer">Watch on YouTube ↗</a>}
      </figcaption>}
    </figure>
  );
}
