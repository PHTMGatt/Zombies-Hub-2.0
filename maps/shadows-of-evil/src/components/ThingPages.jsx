import React, { useState } from 'react';
import { FiPlay } from 'react-icons/fi';
import ZoomImage from '../../../../shared/ui/ZoomImage';
import { districts } from '../data/districts';
import { speedSources } from '../data/speedRun';
import { rides, rideTips, rideWindows, skips, statues } from '../data/symbols';
import city from '../assets/morg-city.webp';
import SymbolPicker from './SymbolPicker';

// The four parts of Symbols & sword. One part, and one place, on screen at a time. Facts come from districts.js and symbols.js.
function Choose({ label, items, children }) {
  const [at, setAt] = useState(0);
  return (
    <div className="soe-district soe-choose">
      <div className="soe-district-picker" role="group" aria-label={label} style={{ '--n': items.length }}>
        {items.map(({ name }, i) => <button key={name} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>{name}</button>)}
      </div>
      <div className="soe-choose__one" aria-live="polite" key={at}>{children(items[at])}</div>
    </div>
  );
}

function Clip({ place }) {
  const [clip, setClip] = useState(null);
  if (clip) return (
    <iframe className="soe-choose__media" title={clip.label + ', from ' + clip.time} referrerPolicy="strict-origin-when-cross-origin"
      src={`https://www.youtube-nocookie.com/embed/${clip.videoId}?start=${clip.seconds}&autoplay=1&rel=0`}
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
  );
  return (
    <div className="soe-choose__media soe-choose__play" style={{ backgroundImage: `linear-gradient(#09080c66, #09080c99), url(${city})` }}>
      <button type="button" onClick={() => setClip(place.clip)} aria-label={'Watch the ' + place.name + ' symbol'}><FiPlay aria-hidden="true" /> Watch it</button>
      <button type="button" className="soe-choose__slow" onClick={() => setClip(place.slow)} aria-label={'Watch the ' + place.name + ' symbol, slower'}>Slower video</button>
    </div>
  );
}

function FindSymbols() {
  const [train, setTrain] = useState(false);
  return (
    <>
      <div className="soe-switch" role="group" aria-label="How to read the symbols">
        <button type="button" aria-pressed={!train} onClick={() => setTrain(false)}>Skip the train</button>
        <button type="button" aria-pressed={train} onClick={() => setTrain(true)}>Ride the train</button>
      </div>
      {train
        ? <>
          <Choose key="ride" label="Choose a ride" items={rides}>{route => <Rows items={route.legs} />}</Choose>
          <div className="soe-ride-windows">
            <h3>The red windows</h3>
            <Rows items={rideWindows} />
            <p>{rideTips}</p>
          </div>
        </>
        : <Choose key="skip" label="Choose a district" items={skips}>{place => <><Clip place={place} /><p className="soe-choose__say">{place.how}
          {place.name === 'Canals' && <> <a href={speedSources.canals} target="_blank" rel="noreferrer">Window photos</a></>}</p></>}</Choose>}
    </>
  );
}

const Rows = ({ items }) => <dl className="soe-rows">{items.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>;

const Circles = () => (
  <Choose label="Choose a red circle" items={districts}>{({ name, photo, photoHeight, circle }) => (
    <><ZoomImage className="soe-landmark" src={photo} width={960} height={photoHeight} alt={'The red circle in ' + name} /><p className="soe-choose__say">{circle}</p></>
  )}</Choose>
);

export const pages = {
  'find-symbols': { step: 'rituals', title: 'Find your three symbols', say: 'One each in Canals, Footlight and Waterfront, in a red-lit window. You need all three for the sword.', Panel: FindSymbols },
  'pick-symbols': { step: 'sword', title: 'Your three symbols', Panel: SymbolPicker, whole: true },
  egg: { step: 'sword', title: 'Charge the egg', say: 'Take the egg from the open wall. Get 12 kills beside each statue, in any order, then trade it for your sword in the Rift.', Panel: () => <Rows items={statues} /> },
  circles: { step: 'upgrade', title: 'The four red circles', say: 'One circle a round, all four. Put the egg in and kill its Margwas, then go back to your Keeper.', Panel: Circles },
};

export function ThingPage({ id, eyebrow }) {
  const { title, say, Panel, whole } = pages[id];
  const text = <>{eyebrow}<h2>{title}</h2>{say && <p className="soe-step-goal">{say}</p>}</>;
  if (whole) return <section key={id} id={id} className="soe-stage__step soe-thing" data-whole aria-label={title}><Panel>{text}</Panel></section>;
  return (
    <section key={id} id={id} className="soe-stage__step soe-thing" aria-label={title}>
      <div className="soe-stage__text">{text}</div>
      <div className="soe-stage__side"><Panel /></div>
    </section>
  );
}
