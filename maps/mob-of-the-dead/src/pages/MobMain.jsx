import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import FlatGuide from '../../../../shared/guide/FlatGuide';
import mobGuideSteps from '../data/mobGuideSteps';
import '../styles/MobMainFlat.css';

const oldCrossings = { 1: 'key', 2: 'retriever', 3: 'skulls', 4: 'codes' };

export default function MobMain() {
  const { pathname, search, hash } = useLocation();
  const params = new URLSearchParams(search);
  if (params.has('crossing')) {
    const step = oldCrossings[params.get('crossing')];
    params.delete('crossing');
    return <Navigate replace to={{ pathname, search: params.toString(), hash: hash || (typeof step === 'string' ? '#' + step : '') }} />;
  }

  return (
    <section className="mob-main-quest" aria-labelledby="mob-quest-title">
      <header className="mob-quest-intro">
        <h2 id="mob-quest-title">Pop Goes the Weasel</h2>
        <p>Build Icarus, make three bridge trips and follow the recordings to Weasel’s showdown.</p>
        <p className="mob-quest-setup"><strong>Original difficulty.</strong> Solo through the recordings. The ending needs 2–4 players, including Weasel.</p>
      </header>
      <FlatGuide label="Pop Goes the Weasel, full quest in order" steps={mobGuideSteps}
        footer={<CompleteEasterEgg mapId="mob-of-the-dead" />} />
    </section>
  );
}
