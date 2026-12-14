import React, { useState } from 'react';
import RevPhotoDialog from './RevPhotoDialog';
import { FiMaximize2 } from 'react-icons/fi';

export default function RevShotSection({ title, images }) {
  const [zoomed, setZoomed] = useState(null);

  return (
    <section className="rev-shots" aria-label={title}>
      {images.length > 1 && <h3 className="rev-panel-heading">{title}</h3>}
      <div className="rev-shots__grid">
        {images.map((image) => (
          <figure className="rev-shots__fig" key={image.alt}>
            <button type="button" onClick={() => setZoomed(image)} aria-label={`Enlarge capture: ${image.alt}`}>
              <img src={image.src} alt={image.alt} width={image.width} height={image.height} decoding="async" />
              <span className="rev-shots__expand" aria-hidden="true"><FiMaximize2 /></span>
            </button>
            <figcaption>{image.caption}</figcaption>
          </figure>
        ))}
      </div>
      {zoomed && <RevPhotoDialog image={zoomed} onClose={() => setZoomed(null)} />}
    </section>
  );
}
