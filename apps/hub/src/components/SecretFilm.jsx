import React, { useState } from 'react';
import GuideFilm from './GuideFilm';

function seconds(clock) {
  const [minutes, seconds] = clock.split(':').map(Number);
  return minutes * 60 + seconds;
}

export default function SecretFilm({ step, walkthrough, artwork }) {
  const [showWalkthrough, setShowWalkthrough] = useState(false);
  const cue = showWalkthrough ? null : step?.film;
  if (!cue && !walkthrough) return null;

  const start = cue ? seconds(cue.start) : 0;
  const embed = new URL(cue ? 'https://www.youtube-nocookie.com/embed/' + cue.videoId : walkthrough.videoUrl);
  embed.searchParams.set('playsinline', '1');
  embed.searchParams.set('autoplay', '1');
  embed.searchParams.set('rel', '0');
  if (cue) embed.searchParams.set('start', start);
  if (cue?.end) embed.searchParams.set('end', seconds(cue.end));
  const videoId = embed.pathname.split('/').at(-1);
  const watchUrl = 'https://www.youtube.com/watch?v=' + videoId + (start ? '&t=' + start + 's' : '');
  const title = cue ? (cue.label ?? step.title) : walkthrough.title;
  const time = cue && (cue.end ? cue.start + '–' + cue.end : 'From ' + cue.start);

  return (
    <section className="side-reference__film" aria-label={title + ' video'}>
      <GuideFilm key={embed.href} title={title} artwork={cue?.artwork ?? artwork}
        embedUrl={embed.href} watchUrl={watchUrl} time={time} caption={cue ? (cue.caption ?? cue.label) : title}
        referenceLabel={cue?.artwork ? step.title : undefined} />
      {step?.film && walkthrough && (
        <button type="button" className="side-reference__film-choice" onClick={() => setShowWalkthrough(!showWalkthrough)}>
          {showWalkthrough ? 'Return to selected secret' : 'Full map walkthrough'}
        </button>
      )}
    </section>
  );
}
