import React, { useRef, useState } from 'react';
import { huntFrame } from '../data/fieldPhotos';
import GuideVideoPlayer from '../components/GuideVideoPlayer';
import RevReferenceDesk from '../components/RevReferenceDesk';
import RevSectionHeader from '../components/RevSectionHeader';
import ThrowJumpList from '../components/ThrowJumpList';
import filmPoster from '../assets/rev-ref/codenamepizza-tt3mpH7Rrfo.jpg';
import { HUNT_VIDEO, throwsTargets } from '../data/huntData';
import '../styles/Reference.css';

const targets = throwsTargets.map(record => ({
  key: record.id, title: record.landmark, start: record.video.start, end: record.video.end,
  ...huntFrame(record),
}));

const savedThrowKey = 'rev-summoning-key-target';

function lastTarget() {
  try {
    const saved = window.sessionStorage.getItem(savedThrowKey);
    return targets.find(target => target.key === saved) ?? targets[0];
  } catch {
    return targets[0];
  }
}

export default function SummoningKey() {
  const videoRef = useRef(null);
  const [target, setTarget] = useState(lastTarget);

  function selectTarget(next) {
    setTarget(next);
    try {
      window.sessionStorage.setItem(savedThrowKey, next.key);
    } catch { /* Keep the selection available for this visit when storage is blocked. */ }
    videoRef.current?.play();
  }

  return (
    <div className="rev-page rev-reference-page summoning-key-page">
      <section className="rev-shell">
        <RevSectionHeader
          kicker="Step 11 · Summoning Key"
          title="Summoning Key Throws"
          intro="Select a target to jump to its throw in the film. CodeNamePizza finishes at the red barrel in Nacht."
        />
        <RevReferenceDesk media={
          <div className="rev-throw-film">
            <GuideVideoPlayer ref={videoRef} title="Revelations Summoning Key throws"
              poster={target.photo} filmPoster={filmPoster} clip={target} />
            <a className="rev-throw-credit" href={`https://www.youtube.com/watch?v=${HUNT_VIDEO.id}&t=${target.start}s`}
              target="_blank" rel="noreferrer">Film by {HUNT_VIDEO.author}<span aria-hidden="true"> ↗</span></a>
          </div>
        }>
          <ThrowJumpList options={targets} activeKey={target.key} onSelect={selectTarget} />
        </RevReferenceDesk>
      </section>
    </div>
  );
}
