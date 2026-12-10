import React from 'react';
import { Link } from 'react-router-dom';
import { IoArrowForward } from 'react-icons/io5';
import featuredMaps from '../data/featuredMaps';
import mapData from '../data/mapData';
import { ACHIEVEMENTS, MAPS } from '../../../../shared/achievements/achievements';
import { useLastGuide } from '../app/lastGuide';
import SearchBox from '../../../../shared/search/SearchBox';
import '../styles/pageStyles/Home.css';

const quests = ACHIEVEMENTS.filter(item => item.kind === 'main-ee' && MAPS[item.map]).map(item => ({
  ...MAPS[item.map],
  title: item.map === 'shadows-of-evil' ? 'Apocalypse Averted' : item.title,
}));

export default function Home() {
  const resume = useLastGuide();
  const [allMapsEntry, ...featuredRoutes] = featuredMaps;

  return (
    <section className="home">
      <div className="home-shell">
        {resume && <Link to={resume.to} className="home-text-link home-resume" data-home-entry="resume">
          Resume {resume.title}<IoArrowForward aria-hidden="true" />
        </Link>}
        <section className="home-search" aria-label="Search the guides">
          <SearchBox compact />
        </section>
        <div className="home-directory">
          <header className="home-cover" style={{ backgroundImage: `url(${allMapsEntry.image})` }}>
            <div className="home-cover__copy">
              <h1>Zombies field guide</h1>
              <Link to="/allmaps" data-home-entry="catalog-cover">Browse all {mapData.length} map editions <span aria-hidden="true">→</span></Link>
            </div>
          </header>
          <nav className="home-quests" aria-labelledby="main-quests-title">
            <h2 id="main-quests-title">Main quests</h2>
            {quests.map(quest => <Link key={quest.route} to={quest.route} data-home-entry="quest">
              <strong>{quest.name}</strong>
              <span>{quest.title}</span>
              <IoArrowForward aria-hidden="true" />
            </Link>)}
          </nav>
        </div>

        <section className="home-featured" aria-labelledby="featured-routes-title">
          <div className="home-section-heading">
            <h2 id="featured-routes-title">Featured guides</h2>
            <Link to="/allmaps" className="home-text-link" data-home-entry="catalog-featured">
              All maps <IoArrowForward aria-hidden="true" />
            </Link>
          </div>

          <div className="home-grid">
            {featuredRoutes.map(({ name, route, image, focus }) => (
              <Link
                key={name}
                to={route}
                className="home-card"
                data-home-entry="featured"
                style={{ backgroundImage: `url(${image})`, backgroundPosition: focus }}
              >
                <div className="home-card-overlay" />
                <div className="home-card-content">
                  <span>Open guide</span>
                  <h3>{name}</h3>
                  <IoArrowForward aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </section>

      </div>
    </section>
  );
}
