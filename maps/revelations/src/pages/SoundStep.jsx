import React, { useRef, useState } from 'react';
import poster from '../assets/images/Rev2.jpg';
import GuideVideoPlayer from '../components/GuideVideoPlayer';
import RevReferenceDesk from '../components/RevReferenceDesk';
import RevSectionHeader from '../components/RevSectionHeader';
import RevOptionList, { RevRegionPicker } from '../components/RevOptionList';
import soundStepData from '../data/SoundStepData';
import '../styles/Reference.css';

const regions = [...new Set(soundStepData.map((spot) => spot.area))];
const spots = soundStepData.map(({ area, label, start, time }) => {
  const [minutes, seconds] = time.split('-')[1].trim().split(':').map(Number);
  return { key: label, title: label, area, start, end: minutes * 60 + seconds };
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
            poster={poster}
            clip={{ ...spot, title: `${spot.area} · ${spot.title}` }}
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
