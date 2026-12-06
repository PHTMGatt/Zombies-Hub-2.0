import React from 'react';
import FlatGuide from '../../../../shared/guide/FlatGuide';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import Marked from '../components/Marked';
import mobGuideSteps, { mobBeforeYouStart } from '../data/mobGuideSteps';
import '../styles/MobMain.css';

// The step data stays plain text (flat-guide rule); only the rendered line gets Mob's colour code.
const markedSteps = mobGuideSteps.map((step) => ({ ...step, goal: <Marked text={step.goal} /> }));

/*
 * The main guide: twelve bold steps with one line each, the whole egg on one desktop screen (two columns, read
 * across in pairs). The shared FlatGuide keeps the hub’s contract (step ids, "Step N:" headings, hash focus, the
 * completion button last); MobMain.css gives it Mob’s look.
 */
export default function MobMain() {
  return (
    <div className="mob-main mob-main-flat">
      <ul className="mob-start" aria-label="Before you start">
        {mobBeforeYouStart.map(({ k, v }) => (
          <li key={k}><strong>{k}</strong> {v}</li>
        ))}
      </ul>
      <FlatGuide
        label="Pop Goes the Weasel"
        steps={markedSteps}
        className="mob-steps"
        footer={<CompleteEasterEgg mapId="mob-of-the-dead" />}
      />
    </div>
  );
}
