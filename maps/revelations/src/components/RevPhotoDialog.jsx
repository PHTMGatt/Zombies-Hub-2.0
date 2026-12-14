import React, { useLayoutEffect, useRef } from 'react';

export default function RevPhotoDialog({ image, onClose }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => { if (dialog.open) dialog.close(); };
  }, []);

  return (
    <dialog ref={ref} className="rev-shot-dialog" aria-label={image.alt}
      onClose={event => { if (!event.currentTarget.open) onClose(); }}
      onClick={event => { if (event.target === ref.current) ref.current.close(); }}>
      <div>
        <form method="dialog"><span>{image.alt}</span><button type="submit">Close</button></form>
        <img src={image.src} alt={image.alt} width={image.width} height={image.height} />
      </div>
    </dialog>
  );
}
