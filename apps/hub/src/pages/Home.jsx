import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { IoArrowForward } from 'react-icons/io5';
import mapData, { catalogGames } from '../data/mapData';
import { getDedicatedGuideRoute } from '../data/dedicatedGuides';
import { useLastGuide } from '../app/lastGuide';
import SearchBox from '../../../../shared/search/SearchBox';
import '../styles/pageStyles/Home.css';

const art = import.meta.glob('../assets/images/Wall/*.webp', { eager: true, import: 'default' });
// The seven full guides, in the order the maps came out. `focus` is the part of the painting a closed panel shows.
const wall = [
  ['mob-of-the-dead', 'Mob of the Dead', 'Black Ops 2', 40, '#d8c49a'],
  ['origins', 'Origins', 'Black Ops 2 and 3', 38, '#d9d4c8'],
  ['shadows-of-evil', 'Shadows of Evil', 'Black Ops 3', 16, '#ffc36b'],
  ['der-eisendrache', 'Der Eisendrache', 'Black Ops 3', 11, '#9fd3ff'],
  ['zetsubou-no-shima', 'Zetsubou No Shima', 'Black Ops 3', 62, '#a6e0a0'],
  ['gorod-krovi', 'Gorod Krovi', 'Black Ops 3', 42, '#ff9a4d'],
  ['revelations', 'Revelations', 'Black Ops 3', 40, '#8fd8ff'],
].map(([slug, name, game, focus, glow]) => ({ slug, name, game, focus, glow, to: getDedicatedGuideRoute(slug), image: art[`../assets/images/Wall/${slug}.webp`] }));

function MapWall({ resume }) {
  const last = wall.findIndex(({ to }) => resume && (resume.to + '/').startsWith(to + '/'));
  const [open, setOpen] = useState(last < 0 ? 2 : last);
  return (
    <ul className="home-wall">
      {wall.map(({ slug, name, game, focus, glow, to, image }, index) => (
        <li key={slug} data-open={index === open || undefined} style={{ '--focus': focus + '%', '--glow': glow }}
          onPointerEnter={event => event.pointerType === 'mouse' && setOpen(index)}>
          <Link to={index === last ? resume.to : to} data-home-entry={'wall-' + slug} onFocus={event => event.target.matches(':focus-visible') && setOpen(index)}
            onClick={event => { if (index !== open) { event.preventDefault(); setOpen(index); } }}>
            <img src={image} alt="" />
            <span className="home-wall__name">{name}</span>
            <span className="home-wall__more"><small>{game}</small><b>{index === last ? 'Pick up where you left off' : 'Start the Easter egg'} <IoArrowForward aria-hidden="true" /></b></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  const resume = useLastGuide();
  return (
    <section className="home">
      <div className="home-bar">
        <h1>Pick your map</h1>
        <SearchBox compact />
      </div>
      <MapWall resume={resume} />
      <section className="home-index" aria-labelledby="home-index-title">
        <div className="home-index__head">
          <h2 id="home-index-title">Every map</h2>
          <p><Link to="/easter-eggs" data-home-entry="eggs">Main Easter eggs</Link><Link to="/side-easter-eggs" data-home-entry="side">Side Easter eggs</Link><Link to="/allmaps" data-home-entry="catalog">Map art and details</Link></p>
        </div>
        <div className="home-index__games">
          {catalogGames.map(game => (
            <section key={game} aria-labelledby={'home-' + game.replaceAll(' ', '-')}>
              <h3 id={'home-' + game.replaceAll(' ', '-')}>{game}</h3>
              <ul>
                {mapData.filter(map => map.game === game).map(map => {
                  const guide = getDedicatedGuideRoute(map.slug, map.game);
                  return <li key={map.slug}><Link to={guide ?? `/info/${map.slug}?game=${encodeURIComponent(game)}`} data-guide={guide ? true : undefined} data-home-entry={'index-' + game + map.slug}>{map.name}{guide && <small>Full guide</small>}</Link></li>;
                })}
              </ul>
            </section>
          ))}
        </div>
      </section>
    </section>
  );
}

