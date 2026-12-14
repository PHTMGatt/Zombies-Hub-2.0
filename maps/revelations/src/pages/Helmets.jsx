import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { IoChevronDown, IoOpenOutline, IoShieldHalfOutline } from 'react-icons/io5';
import helmets, { helmetRules } from '../data/helmets';
import al from '../assets/mannequins/als-hat.webp';
import wolf from '../assets/mannequins/dire-wolf.webp';
import siegfried from '../assets/mannequins/siegfried.webp';
import margwa from '../assets/mannequins/margwa.webp';
import fury from '../assets/mannequins/fury.webp';
import keeper from '../assets/mannequins/keeper-skull.webp';
import king from '../assets/mannequins/king.webp';
import apothicon from '../assets/mannequins/apothicon.webp';
import '../styles/Helmets.css';

// The navigator and selected exhibit use the same mannequin portrait.
const portraits = {
  'als-hat': [al, 'Al’s Hat'],
  'dire-wolf': [wolf, 'Dire Wolf'],
  siegfried: [siegfried, 'Siegfried'],
  margwa: [margwa, 'Margwa'],
  fury: [fury, 'Fury'],
  'keeper-skull': [keeper, 'Keeper'],
  king: [king, 'King'],
  apothicon: [apothicon, 'God Mask'],
};
const photoReference = 'https://zfrr.me/hub/revelations-hats-and-trials/';
const kingReference = 'https://www.youtube.com/watch?v=SzuDfrqBiLk';
const research = 'https://github.com/PHTMGatt/Zombies-Hub-2.0/blob/d26a72606d21dc88a040a85d34b07335870cfbaa/docs/sources/revelations.md#hats-and-helmets';

function MaskKills({ text }) {
  const [script, wiki] = text.split('. Wiki: ');
  const [condition, counts] = script.split(': ');
  return <>{condition}
    <ul className="rev-mask-kills" aria-label="PC script counters during green mist">
      {counts.replace(/\.$/, '').split(', ').map(entry => {
        const space = entry.indexOf(' ');
        return <li key={entry}><strong>{entry.slice(0, space)}</strong> {entry.slice(space + 1)}</li>;
      })}
    </ul>
    {wiki && 'Wiki: ' + wiki}
  </>;
}

function HelmetSteps({ steps, id }) {
  const route = [];
  for (const text of steps) {
    if (text.startsWith('Urn: ') && route.length) {
      route[route.length - 1].rooms.push(text);
    } else {
      route.push({ text, rooms: [] });
    }
  }
  return (
    <ol className="rev-helmet-steps">
      {route.map(({ text, rooms }) => (
        <li key={text}><div>{id === 'apothicon' && text.startsWith('PC script counters: ')
          ? <MaskKills text={text} /> : text}
          {rooms.length > 0 && <ul className="rev-urns">{rooms.map(room => <li key={room}>{room}</li>)}</ul>}
        </div></li>
      ))}
    </ol>
  );
}

export default function Helmets() {
  const [params] = useSearchParams();
  const selected = helmets.find(helmet => helmet.id === params.get('item')) ?? helmets.find(helmet => helmet.id === 'apothicon');
  const [src] = portraits[selected.id];
  const [firstStep, ...remainingSteps] = selected.steps;
  const hasUnorderedSteps = firstStep === 'Any order:';

  return (
    <section className="rev-page rev-helmets-page" aria-labelledby="rev-collection-heading">
      <div className="rev-collection">
        <h2 id="rev-collection-heading" className="rev-collection__heading">Masks &amp; Helmets</h2>
        <div className="rev-collection__display">
          <nav className="rev-portraits" aria-labelledby="rev-collection-heading">
            {helmets.map(item => {
              const [thumbnail, label] = portraits[item.id];
              const search = new URLSearchParams(params);
              search.set('item', item.id);
              return (
                <Link key={item.id} to={{ search: search.toString() }} preventScrollReset
                  className="rev-portrait" data-item={item.id} aria-label={item.name}
                  aria-current={item.id === selected.id ? 'true' : undefined}>
                  <img src={thumbnail} alt="" width="96" height="96" />
                  <span>{label}</span>
                </Link>
              );
            })}
          </nav>

          <article className="rev-exhibit" key={selected.id} data-item={selected.id} aria-labelledby="rev-helmet-name">
            <figure className="rev-exhibit__photo">
              <img src={src} alt={selected.name + ' on a mannequin'} decoding="async" />
            </figure>
            <header className="rev-exhibit__header">
              {selected.id === 'apothicon' && <span className="rev-mask-alias">God Mask</span>}
              <h3 id="rev-helmet-name">{selected.name}</h3>
            </header>
            <p className="rev-exhibit__effect"><IoShieldHalfOutline aria-hidden="true" />{selected.effect}</p>
            <div className="rev-exhibit__route">
              <h4>Unlock</h4>
              {hasUnorderedSteps && <p className="rev-exhibit__order">{firstStep}</p>}
              <HelmetSteps id={selected.id} steps={hasUnorderedSteps ? remainingSteps : selected.steps} />
              <details className="rev-helmet-notes">
                <summary>Field notes <IoChevronDown aria-hidden="true" /></summary>
                <ul>{selected.notes.map(note => <li key={note}>{note}</li>)}</ul>
                <a href={selected.id === 'king' ? kingReference : photoReference} target="_blank" rel="noreferrer">In-game reference <IoOpenOutline aria-hidden="true" /></a>
                {['apothicon', 'fury', 'margwa', 'keeper-skull', 'king'].includes(selected.id) && <>
                  <a href="https://github.com/shiversoftdev/t7-source/blob/main/scripts/zm/zm_genesis_wearables.gsc" target="_blank" rel="noreferrer">PC headgear script <IoOpenOutline aria-hidden="true" /></a>
                  <a href="https://github.com/colin969/bo3_archipelago/blob/main/SAVE_SYSTEM.md#revelations" target="_blank" rel="noreferrer">PC save reference <IoOpenOutline aria-hidden="true" /></a>
                </>}
                <a href={research} target="_blank" rel="noreferrer">Sources {selected.sources.join(' · ')} <IoOpenOutline aria-hidden="true" /></a>
              </details>
            </div>
          </article>
        </div>
        <details className="rev-collection__rules">
          <summary>Pickup, perks &amp; co-op <IoChevronDown aria-hidden="true" /></summary>
          <ul>{helmetRules.map(rule => <li key={rule}>{rule}</li>)}</ul>
        </details>
      </div>
    </section>
  );
}
