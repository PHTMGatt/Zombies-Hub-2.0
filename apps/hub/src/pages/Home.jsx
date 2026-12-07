import React from 'react';
import { Link } from 'react-router-dom';
import { IoArrowForward, IoMapOutline, IoSparklesOutline } from 'react-icons/io5';
import { heroImage, featuredGuides } from '../data/featuredMaps';
import { applyFilter } from '../data/mapFilters';
import mapData from '../data/mapData';
import MapCard from '../components/MapCard';
import { getDedicatedGuideRoute } from '../data/dedicatedGuides';
import SearchBox from '../../../../shared/search/SearchBox';
import '../styles/pageStyles/Home.css';

export default function Home() {
  const easterEggCount = applyFilter('easter-eggs', 'all', mapData.filter(map => map.isEasterEgg)).length;
  // "Black Ops eras": the World at War originals are indexed too but are not a Black Ops era.
  const gameCount = new Set(mapData.map(map => map.game).filter(game => game.startsWith('Black Ops'))).size;

  return (
    <section className="home">
      <div className="home-shell">
        <section
          className="home-hero-panel"
          style={{ '--home-hero-image': `url(${heroImage})` }}
        >
          <div className="home-hero-overlay" />
          <div className="home-hero-copy">
            <h1 className="home-title">Zombies field guide</h1>
            <p className="home-subtitle">
              Main quests, side Easter eggs and speed runs. World at War through Black Ops III.
            </p>

            <div className="home-actions">
              <Link to="/allmaps" className="home-cta home-cta-primary">
                <IoMapOutline aria-hidden="true" />
                Browse maps
                <IoArrowForward aria-hidden="true" />
              </Link>
              <Link to="/easter-eggs" className="home-cta home-cta-secondary">
                <IoSparklesOutline aria-hidden="true" />
                Main Easter eggs
              </Link>
            </div>
          </div>

        </section>
        <div className="home-directory">
          <section className="home-search" aria-label="Search the guides"><SearchBox compact /></section>
          <div className="home-stats" aria-label="Zombies Hub coverage summary">
            <div>
              <strong>{mapData.length}</strong>
              <span>map releases</span>
            </div>
            <div>
              <strong>{easterEggCount}</strong>
              <span>quest entries</span>
            </div>
            <div>
              <strong>{gameCount}</strong>
              <span>Black Ops eras</span>
            </div>
          </div>
        </div>

        <section className="home-featured" aria-labelledby="featured-routes-title">
          <div className="home-section-heading">
            <div>
              <h2 id="featured-routes-title">Full guides</h2>
            </div>
            <nav className="home-guide-links" aria-label="More guides">
              <Link to="/easter-eggs?show=video-guides">Video guides</Link>
              <Link to="/side-easter-eggs#side-runs-heading">Speed runs <IoArrowForward aria-hidden="true" /></Link>
            </nav>
          </div>

          <div className="home-grid">
            {featuredGuides.map(map => (
              <MapCard key={map.slug} map={map} to={getDedicatedGuideRoute(map.slug, map.game)} />
            ))}
          </div>
        </section>
        <nav className="home-guide-links home-index-links" aria-label="Browse the catalogue">
          <Link to="/allmaps">All maps <IoArrowForward aria-hidden="true" /></Link>
          <Link to="/side-easter-eggs">Side Easter Eggs <IoArrowForward aria-hidden="true" /></Link>
        </nav>
      </div>
    </section>
  );
}
