import React, { useState } from 'react';
import { FiPlay } from 'react-icons/fi';
import ZoomImage from '../../../../shared/ui/ZoomImage';
import { districts } from '../data/districts';
import { speedSources } from '../data/speedRun';
import references from '../data/stepDetails';
import { rides, skips, statues } from '../data/symbols';
import station from '../assets/station-box.webp';
import city from '../assets/morg-city.webp';
import SymbolPicker from './SymbolPicker';

/*
 * One page per thing (Bryen, 2026-12-14): a step links to a page that holds that one thing and nothing else, the tram stays at
 * the foot, and one button goes back to the step. Each page belongs to one step. Places are shown one at a time.
 * Facts come from districts.js, symbols.js and stepDetails.js.
 */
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
        ? <Choose key="ride" label="Choose a ride" items={rides}>{place => <p className="soe-choose__say">{place.how}</p>}</Choose>
        : <Choose key="skip" label="Choose a district" items={skips}>{place => <><Clip place={place} /><p className="soe-choose__say">{place.how}
          {place.name === 'Canals' && <> <a href={speedSources.canals} target="_blank" rel="noreferrer">Window photos</a></>}</p></>}</Choose>}
    </>
  );
}

const Rows = ({ items }) => <dl className="soe-rows">{items.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>;

const order = ['Canals', 'Waterfront', 'Footlight', 'Junction'].map(name => districts.find(district => district.name === name));
const FlagSpots = () => (
  <Choose label="Choose a district" items={order}>{({ flagSpots, room }) => (
    <ol className="soe-choose__steps">{flagSpots.map(spot => <li key={spot}>{spot}</li>)}<li>Altar: {room}</li></ol>
  )}</Choose>
);

const posts = [
  { name: 'Canals', who: 'You call the tram', how: 'Call it as a human and step off. Then turn Beast and shock the station box.', box: true },
  { name: 'Waterfront', who: 'You keep the rail blue', how: 'As the Beast, shock the station box while the tram moves.', box: true },
  { name: 'Footlight', who: 'You keep the rail blue', how: 'As the Beast, shock the station box while the tram moves.', box: true },
  { name: 'Junction', who: 'You shock the Keepers', how: 'As the Beast, wait for the Gateworm to disappear. Then shock all three Keepers.' },
];
const Posts = () => (
  <Choose label="Choose your post" items={posts}>{({ who, how, box }) => (
    <>{box && <ZoomImage className="soe-landmark" src={station} alt="The electrical box above the station" width={960} height={475} />}
      <div className="soe-choose__say"><h3>{who}</h3><p>{how}</p></div></>
  )}</Choose>
);

const circles = references.find(step => step.id === 'upgrade').refs.find(ref => ref.key === 'keeper');

export const pages = {
  'find-symbols': { step: 'rituals', title: 'Find your three symbols', say: 'One each in Canals, Footlight and Waterfront, in a red-lit window. You need all three for the sword.', Panel: FindSymbols },
  'pick-symbols': { step: 'sword', title: 'Your three symbols', Panel: SymbolPicker, whole: true },
  egg: { step: 'sword', title: 'Charge the egg', say: 'Take the egg from the open wall. Get 12 kills beside each statue, in any order, then trade it for your sword in the Rift.', Panel: () => <Rows items={statues} /> },
  circles: { step: 'upgrade', title: 'The four red circles', say: 'One circle a round. Put the egg in, kill its Margwas, tick it off.', Panel: circles.render, className: 'soe-circles' },
  'flag-spots': { step: 'flag', title: 'Where to take the flag', say: 'Two spots, then the altar. About 30 seconds at each spot. If the flag breaks, pick it up again in the Rift by Widow’s Wine.', Panel: FlagSpots },
  fight: { step: 'shadowman', title: 'Fight tips', Panel: () => <Rows items={[
    ['Best weapons', 'Death Machine, or an upgraded Dingo or Ray Gun'],
    ['Using the table', 'Put the Death Machine away first'],
    ['Each shield break', 'A Margwa spawns'],
    ['Too slow', 'His shield returns. Use the Keepers again'],
  ]} /> },
  posts: { step: 'finale', title: 'Pick your post', say: 'Four players, one post each.', Panel: Posts },
  trouble: { step: 'finale', title: 'If it goes wrong', Panel: () => <Rows items={[
    ['Worm still there', 'Don’t shock the Keepers yet'],
    ['Magenta screen edge', 'You’re infected. Walk through the white wisps'],
    ['Beast pedestal off', 'Kill a purple Margwa to relight one'],
    ['Beast Mode draining', 'Get out of the purple circle'],
  ]} /> },
};

export function ThingPage({ id, eyebrow }) {
  const { title, say, Panel, whole, className = '' } = pages[id];
  const text = <>{eyebrow}<h2>{title}</h2>{say && <p className="soe-step-goal">{say}</p>}</>;
  if (whole) return <section key={id} id={id} className="soe-stage__step soe-thing" data-whole aria-label={title}><Panel>{text}</Panel></section>;
  return (
    <section key={id} id={id} className={'soe-stage__step soe-thing ' + className} aria-label={title}>
      <div className="soe-stage__text">{text}</div>
      <div className="soe-stage__side"><Panel /></div>
    </section>
  );
}
