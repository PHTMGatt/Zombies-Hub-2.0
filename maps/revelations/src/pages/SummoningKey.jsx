import React, { useRef, useState } from 'react';
import poster from '../assets/images/RevRed.jpg';
import GuideVideoPlayer from '../components/GuideVideoPlayer';
import RevReferenceDesk from '../components/RevReferenceDesk';
import RevSectionHeader from '../components/RevSectionHeader';
import RevOptionList from '../components/RevOptionList';
import { throwsTargets } from '../data/huntData';
import '../styles/Reference.css';

const targets = throwsTargets.map(({ id, landmark, sourceLandmark, video }) => ({
  key: id, title: landmark, instruction: sourceLandmark, start: video.start, end: video.end,
}));

export default function SummoningKey() {
  const videoRef = useRef(null);
  const [target, setTarget] = useState(targets[0]);

  function playTarget(next) {
    setTarget(next);
    videoRef.current?.playSegment(next.start, next.end);
  }

  return (
    <div className="rev-page rev-reference-page summoning-key-page">
      <section className="rev-shell">
        <RevSectionHeader
          kicker="Step 11 · Summoning Key"
          title="Summoning Key Throws"
          intro="Throw the key at the first six targets in any order. Save the red barrel at Nacht for the seventh throw."
        />
        <RevReferenceDesk media={
          <>
            <GuideVideoPlayer ref={videoRef} title="Revelations Summoning Key throws" poster={poster} clip={target} />
            <p className="rev-aim-note"><strong>Aim for</strong> {target.instruction}</p>
          </>
        }>
          <RevOptionList label="Summoning Key throws" heading="Throw targets" options={targets} activeKey={target.key} onSelect={playTarget} />
        </RevReferenceDesk>
      </section>
    </div>
  );
}
