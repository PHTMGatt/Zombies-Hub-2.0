import React from 'react';
import ZoomImage from '../../../../shared/ui/ZoomImage';
import '../styles/components/FieldPhoto.css';

// Only the preview is cropped. The native dialog always receives the complete credited photograph.
export default function FieldPhoto({ src, alt, width, height, caption, focus, className = '' }) {
  return (
    <div className={`de-field-photo ${className}`.trim()} style={focus && {
      '--photo-center': `${focus[0]}% ${focus[1]}%`,
      '--photo-zoom': focus[2],
    }}>
      <ZoomImage src={src} alt={alt} width={width} height={height} caption={caption} />
    </div>
  );
}
