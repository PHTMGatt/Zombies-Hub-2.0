import React from 'react';
import { Link } from 'react-router-dom';
import { IoArrowForward, IoMapOutline } from 'react-icons/io5';
import featuredMaps from '../data/featuredMaps';
import mapData, { catalogGames } from '../data/mapData';
import { useLastGuide } from '../app/lastGuide';
import SearchBox from '../../../../shared/search/SearchBox';
import '../styles/pageStyles/Home.css';

export default function Home() {
  const resume = useLastGuide();
  const [allMapsEntry, ...featuredRoutes] = featuredMaps;
  // World at War is out of the hub (Bryen, 2026-12-19): count only the Black Ops 1–3 catalog.
  const catalog = mapData.filter(map => catalogGames.includes(map.game));
  const easterEggCount = catalog.filter(map => map.isEasterEgg).length;

  return (
    <section className="home">
      <div className="home-shell">
        {resume && <Link to={resume.to} className="home-text-link home-resume" data-home-entry="resume">
          Resume {resume.title}<IoArrowForward aria-hidden="true" />
        </Link>}
        <section className="home-search" aria-label="Search the guides">
          <SearchBox compact />
        </section>
        <section
          className="home-hero-panel"
          style={{ '--home-hero-image': `url(${allMapsEntry?.image})` }}
        >
          <div className="home-hero-overlay" aria-hidden="true" />
          <div className="home-hero-copy">
            <span className="home-kicker">Call of Duty Zombies</span>
            <h1 className="home-title">Every map. Every hunt. One hub.</h1>
            <p className="home-subtitle">
              Main quests, side eggs and puzzle references.
            </p>

            <div className="home-actions">
              <Link to="/allmaps" className="home-cta home-cta-primary" data-home-entry="hero-catalog">
                <IoMapOutline aria-hidden="true" />
                Browse every map
                <IoArrowForward aria-hidden="true" />
              </Link>
              <Link to="/easter-eggs" className="home-cta home-cta-secondary" data-home-entry="hero-eggs">
                Main Easter eggs
              </Link>
            </div>
          </div>

          <div className="home-stats" aria-label="Zombies Hub coverage summary">
            <div>
              <strong>{catalog.length}</strong>
              <span>map releases</span>
            </div>
            <div>
              <strong>{easterEggCount}</strong>
              <span>main EE releases</span>
            </div>
            <div>
              <strong>{catalogGames.length}</strong>
              <span>Black Ops eras</span>
            </div>
          </div>
        </section>

        <section className="home-featured" aria-labelledby="featured-routes-title">
          <div className="home-section-heading">
            <div>
              <span className="home-kicker">Featured routes</span>
              <h2 id="featured-routes-title">Pick your next run.</h2>
            </div>
            <Link to="/allmaps" className="home-text-link" data-home-entry="featured-catalog">
              All maps <IoArrowForward aria-hidden="true" />
            </Link>
          </div>

          <div className="home-grid">
            {featuredRoutes.map(({ name, route, image, game, context }) => (
              <Link
                key={name}
                to={route}
                className="home-card" data-home-entry="featured"
                style={{ '--card-art': `url(${image})` }}
              >
                <div className="home-card-overlay" />
                <div className="home-card-content">
                  <span>{[game, context].filter(Boolean).join(' · ')}</span>
                  <h3>{name}</h3>
                  <IoArrowForward aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="home-utility-strip" aria-label="Quick access">
          <div>
            <span className="home-kicker">Quick access</span>
            <h2>Know what you need?</h2>
          </div>
          <div className="home-utility-actions">
            <Link to="/side-easter-eggs" data-home-entry="utility-side">Side Easter eggs</Link>
            <Link to="/allmaps" data-home-entry="utility-catalog">Map index</Link>
            <Link to="/easter-eggs" data-home-entry="utility-eggs">Main quest guides</Link>
          </div>
        </section>
      </div>
    </section>
  );
}
