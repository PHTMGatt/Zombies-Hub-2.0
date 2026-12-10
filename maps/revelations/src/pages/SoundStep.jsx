import React, { useRef, useState } from 'react';
import { runes } from '../data/huntData';
import { huntFrame } from '../data/fieldPhotos';
import GuideVideoPlayer from '../components/GuideVideoPlayer';
import RevReferenceDesk from '../components/RevReferenceDesk';
import RevSectionHeader from '../components/RevSectionHeader';
import RevOptionList, { RevRegionPicker } from '../components/RevOptionList';
import '../styles/Reference.css';

const regions = [...new Set(runes.map(record => record.set))];
const spots = runes.map(record => {
  const [minutes, seconds] = record.time.split('-')[1].trim().split(':').map(Number);
  return { key: record.id, title: record.landmark, area: record.set, start: record.video.start,
    end: minutes * 60 + seconds, ...huntFrame(record) };
});

export default function SoundStep() {
  const videoRef = useRef(null);
  const [spot, setSpot] = useState(spots[0]);

  function selectSpot(next) {
    setSpot(next);
    videoRef.current?.showPhoto();
  }

  return (
    <div className="rev-page rev-reference-page sound-step-page">
      <section className="rev-shell">
        <RevSectionHeader
          kicker="Step 09 · Runes of Creation"
          title="Sound Step"
          intro="Carry a Gateworm to the three possible spots in each region. Listen for the beep to find its rune."
        />
        <RevReferenceDesk panelId="rune-spots" media={
          <GuideVideoPlayer
            ref={videoRef}
            title="Revelations Rune of Creation sound-step locations"
            poster={spot.photo}
            clip={{ ...spot, headline: spot.title, title: `${spot.area} · ${spot.title}` }}
          />
        }>
          <RevRegionPicker regions={regions} current={spot.area} onSelect={(area) => selectSpot(spots.find((item) => item.area === area))} />
          <RevOptionList
            label={`${spot.area} sound step locations`}
            heading="Rune spots"
            options={spots.filter((item) => item.area === spot.area)}
            activeKey={spot.key}
            onSelect={selectSpot}
          />
        </RevReferenceDesk>
      </section>
    </div>
  );
}
