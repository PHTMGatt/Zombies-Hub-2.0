import React from 'react';
import QuestReferenceLink from '../../../../shared/guide/QuestReferenceLink';
import references from '../data/stepDetails';
import keyPhoto from '../assets/images/motd-warden-s-key-cafeteria-spawn.webp';
import chairs from '../assets/images/motd-electric-chairs.webp';
import panel from '../assets/images/motd-num-pad-locked-behind-cage.webp';
import FlatGuide from '../../../../shared/guide/FlatGuide';
import { stepLinkHref } from '../../../../shared/guide/stepLinks';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import mobGuideSteps from '../data/mobGuideSteps';
import FlightLog from '../components/FlightLog';
import '../styles/MobMainFlat.css';

const photos = {
  key: { src: keyPhoto, alt: 'The key hanging above the Cafeteria entrance' },
  'trip-1': { src: chairs, alt: 'The electric chairs on the Golden Gate Bridge' },
  codes: { src: panel, alt: 'The Citadel number panel behind its gate' },
};

const linkedSteps = mobGuideSteps.map(({ title, links, ...step }) => ({
  ...step,
  title: <QuestReferenceLink map="mob-of-the-dead" reference={references.find(ref => ref.id === step.id)}
    photo={photos[step.id]} to={stepLinkHref(links[0], step.id)} data-step-link={links[0].section}>{title}</QuestReferenceLink>,
}));

const crossings = [
  { name: 'Escape Alcatraz', start: 0, end: 3, image: keyPhoto },
  { name: 'Return to the bridge', start: 3, end: 8, image: chairs },
  { name: 'Break the cycle', start: 8, end: 12, image: panel },
];

export default function MobMain() {
  return (
    <div className="mob-main-flat">
      <FlightLog />
      <div className="mob-ledger">
        <header className="mob-ledger__head">
          <h2>Escape plan</h2>
          <span>12 steps</span>
        </header>
        <p className="mob-ledger__requirements"><strong>Original difficulty.</strong> The finale needs 2+ players. In a two- or three-player game, bring Weasel.</p>
        <div className="mob-crossings">
          {crossings.map(({ name, start, end, image }) => (
            <section key={name}>
              <header className="mob-crossing-head">
                <img src={image} alt="" width="850" height="478" />
                <h3>{name}</h3>
              </header>
              <FlatGuide label={name} start={start + 1} steps={linkedSteps.slice(start, end)}
                footer={end === linkedSteps.length && <CompleteEasterEgg mapId="mob-of-the-dead" />} />
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
