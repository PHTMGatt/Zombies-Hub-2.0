import React from 'react';
import ZoomImage from '../../../../shared/ui/ZoomImage';

const GUIDE = 'https://www.codzombiesguides.com/main-quests/black-ops-3/shadows-of-evil/';

export default function Landmark({ src, alt, height }) {
  return (
    <ZoomImage
      className="soe-landmark"
      src={src}
      alt={alt}
      width={960}
      height={height}
      caption={<>{alt} <a href={GUIDE}>COD Zombies Guides ↗</a></>}
    />
  );
}
