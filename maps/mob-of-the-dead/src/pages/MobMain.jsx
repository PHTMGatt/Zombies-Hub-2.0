import React from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import FlatGuide from '../../../../shared/guide/FlatGuide';
import mobGuideSteps from '../data/mobGuideSteps';
import { prisonerNumbers } from '../data/mobGuide';
import ZoomImage from '../../../../shared/ui/ZoomImage';
import keySpawn from '../assets/images/motd-warden-s-key-cafeteria-spawn.webp';
import spoonPickup from '../../../../apps/hub/src/assets/images/Secrets/motd-second-spoon-location.webp';
import citadelPanel from '../assets/images/motd-num-pad-locked-behind-cage.webp';
import '../styles/MobMainFlat.css';

const oldCrossings = { 1: 'key', 2: 'retriever', 3: 'skulls', 4: 'codes' };

const landings = {
  key: 'Cellblock · Start here',
  retriever: 'Back from the first bridge trip',
  skulls: 'Back from the second bridge trip',
  codes: 'Back from the third bridge trip',
};

const sightings = {
  key: {
    src: keySpawn, alt: 'The hanging key circled above the Cafeteria entrance',
    caption: 'Cafeteria entrance', width: 850, height: 426,
  },
  spoon: {
    src: spoonPickup, alt: 'The second spoon marked on the table beyond the Cafeteria window',
    caption: 'Cafeteria window · second pickup', width: 860, height: 428,
  },
  codes: {
    src: citadelPanel, alt: 'Three number dials behind the cage at the bottom of the Citadel stairs',
    caption: 'Citadel Tunnels · number panel', width: 850, height: 422,
  },
};

function arrival(step) {
  const sighting = sightings[step.id];
  return <>
    {landings[step.id] && <p className="mob-landing">{landings[step.id]}</p>}
    {sighting && <ZoomImage className="mob-sighting" {...sighting} />}
    {step.id === 'codes' && <p className="mob-prisoner-numbers" aria-label={`Prisoner numbers: ${prisonerNumbers.join(', ')}`}>
      {prisonerNumbers.map((number, index) => <React.Fragment key={number}>
        {index > 0 && <i aria-hidden="true"> · </i>}<span>{number}</span>
      </React.Fragment>)}
    </p>}
  </>;
}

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
        <p className="mob-quest-setup"><strong>Original difficulty.</strong> Three bridge trips. Solo through the recordings. Finish with 2–4 players, including Weasel.</p>
        <Link className="mob-resume" to="#skulls">Back from trip two? <strong>Skulls &amp; spoon ↓</strong></Link>
      </header>
      <FlatGuide label="Pop Goes the Weasel, full quest in order" steps={mobGuideSteps} renderStepLead={arrival}
        footer={<CompleteEasterEgg mapId="mob-of-the-dead" />} />
    </section>
  );
}
