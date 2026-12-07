import React, { useRef, useState } from 'react';
import { FiMaximize2 } from 'react-icons/fi';

export default function RevShotSection({ title, images }) {
  const dialog = useRef(null);
  const [zoomed, setZoomed] = useState(null);

  function openCapture(image) {
    setZoomed(image);
    dialog.current.showModal();
  }

  return (
    <section className="rev-shots" aria-label={title}>
      {images.length > 1 && <h3 className="rev-panel-heading">{title}</h3>}
      <div className="rev-shots__grid">
        {images.map((image) => (
          <figure className="rev-shots__fig" key={image.alt}>
            <button type="button" onClick={() => openCapture(image)} aria-label={`Enlarge capture: ${image.alt}`}>
              <img src={image.src} alt={image.alt} width={image.width} height={image.height} decoding="async" />
              <span className="rev-shots__expand" aria-hidden="true"><FiMaximize2 /></span>
            </button>
            <figcaption>{image.caption}</figcaption>
          </figure>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="rev-shot-dialog"
        aria-label={zoomed?.alt ?? title}
        onClose={() => setZoomed(null)}
        onClick={(event) => { if (event.target === dialog.current) dialog.current.close(); }}
      >
        <div>
          <form method="dialog"><button type="submit">Close</button></form>
          {zoomed && <img src={zoomed.src} alt={zoomed.alt} width={zoomed.width} height={zoomed.height} />}
        </div>
      </dialog>
    </section>
  );
}
