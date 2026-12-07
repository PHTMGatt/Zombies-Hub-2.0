import React, { useState } from 'react';
import { IoPlay } from 'react-icons/io5';
import '../styles/compStyles/EggGuideCard.css';

export default function GuideFilm({ title, author, artwork, embedUrl }) {
  const [playing, setPlaying] = useState(false);
  return (
    <figure className="egg-film">
      <div className="egg-guide__video">
        {playing ? (
          <iframe src={embedUrl} title={title + ' Easter Egg guide'} allowFullScreen
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen" />
        ) : (
          <button className="egg-film__play" type="button" aria-label={'Play ' + title + ' video guide'}
            onClick={() => setPlaying(true)}>
            {artwork && <img src={artwork} alt="" />}
            <span><IoPlay aria-hidden="true" /></span>
          </button>
        )}
      </div>
      {author && <figcaption>Video by <strong>{author}</strong></figcaption>}
    </figure>
  );
}
