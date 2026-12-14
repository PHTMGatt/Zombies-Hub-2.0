import React from 'react';
import { Link } from 'react-router-dom';
import PlateHeading from '../components/PlateHeading';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import { stepLinkHref } from '../../../../shared/guide/stepLinks';
import originsGuide, { originsTips } from '../data/originsGuide';
import originsStepDetails from '../data/stepDetails';
import Audio1 from '../assets/audio/origins_robot.mp3';
import Audio2 from '../assets/audio/zombie_intro.mp3';
import '../Styles/PageStyles/MainGuide.css';

export default function MainGuide() {
  useHashFocus();
  return <div className="main-guide origins-guide">
    <div className="origins-guide__inner origins-width">
      <section className="origins-quest origins-surface" aria-labelledby="quest-heading">
        <PlateHeading id="quest-heading">Main quest</PlateHeading>
        <ol className="quest-sequence" aria-label="Little Lost Girl">
          {originsGuide.map((step, i) => {
            const detail = originsStepDetails.find(item => item.id === step.id);
            const timing = detail?.refs?.find(ref => ref.label === 'Timing');
            const horde = step.id === 'unleash-horde' && detail?.refs?.find(ref => ref.type === 'facts')?.items[0];
            return <li id={step.id} key={step.id}>
              <span className="quest-index" aria-hidden="true">{String(i+1).padStart(2,'0')}</span>
              <h3 aria-label={`Step ${i + 1}: ${step.title}`}>{step.title}</h3>
              <div><p>{step.goal}</p>
                {step.id === 'upgrade-staffs' && <p className="origins-staff-links">
                  {detail.links.map(link => <Link key={link.to} to={stepLinkHref(link, step.id)}
                    aria-label={link.label}>{link.label.split(' ')[0]}</Link>)}
                </p>}
                {horde && <p className="origins-horde-count">{horde.v}.</p>}
                {timing && <details><summary>Solo timing &amp; retries</summary>
                  <dl>{timing.items.map(item => <div key={item.k}><dt>{item.k}</dt><dd>{item.v}</dd></div>)}</dl>
                </details>}
              </div>
            </li>;
          })}
        </ol>
        <CompleteEasterEgg mapId="origins" />
      </section>
      <aside className="origins-field-notes origins-surface" aria-labelledby="tips-heading">
        <div className="origins-field-notes__photo"><h2 id="tips-heading">Run tips</h2></div>
        <ul>{originsTips.map(tip => <li key={tip}>{tip}</li>)}</ul>
        <h3>Radio recordings</h3>
        <div className="audio-players">
          <label>Robot radio<audio controls aria-label="Origins robot radio message" src={Audio1} preload="none" /></label>
          <label>Zombie intro<audio controls aria-label="Origins zombie intro" src={Audio2} preload="none" /></label>
        </div>
        <p className="origins-guide__credits credits">Staff charts by MrRoflWaffles · <a href="https://kronorium.com/" target="_blank" rel="noreferrer">Kronorium ↗</a></p>
      </aside>
    </div>
  </div>;
}
