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

  function playSpot(next) {
    setSpot(next);
    videoRef.current?.playSegment(next.start, next.end);
  }

  return (
    <div className="rev-page rev-reference-page sound-step-page">
      <section className="rev-shell">
        <RevSectionHeader
          kicker="Step 09 · Runes of Creation"
          title="Sound Step"
          intro="Carry a Gateworm to the three possible spots in each region. Listen for the beep to find its rune."
        />
        <RevReferenceDesk media={
          <GuideVideoPlayer
            ref={videoRef}
            title="Revelations Rune of Creation sound-step locations"
            poster={spot.photo}
            clip={{ ...spot, headline: spot.title, title: `${spot.area} · ${spot.title}` }}
          />
        }>
          <RevRegionPicker regions={regions} current={spot.area} onSelect={(area) => playSpot(spots.find((item) => item.area === area))} />
          <RevOptionList
            label={`${spot.area} sound step locations`}
            heading="Rune spots"
            options={spots.filter((item) => item.area === spot.area)}
            activeKey={spot.key}
            onSelect={playSpot}
          />
        </RevReferenceDesk>
      </section>
    </div>
  );
}
