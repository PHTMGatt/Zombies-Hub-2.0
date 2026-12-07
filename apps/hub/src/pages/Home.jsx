import React from 'react';
import { Link } from 'react-router-dom';
import { IoArrowForward, IoMapOutline, IoSparklesOutline } from 'react-icons/io5';
import featuredMaps from '../data/featuredMaps';
import mapData from '../data/mapData';
import MapCard from '../components/MapCard';
import { dedicatedGuideSlugs, getDedicatedGuideRoute } from '../data/dedicatedGuides';
import SearchBox from '../../../../shared/search/SearchBox';
import '../styles/pageStyles/Home.css';

export default function Home() {
  const [allMapsEntry, ...featuredRoutes] = featuredMaps;
  // Feature every standalone quest. Origins features the redesigned Chronicles guide.
  const orderedSlugs = [...new Set([
    ...featuredRoutes.map(entry => entry.route.split('/').pop()).filter(slug => dedicatedGuideSlugs.includes(slug)),
    ...dedicatedGuideSlugs,
  ])];
  const featuredGuides = orderedSlugs.map(slug => mapData.find(map => map.slug === slug && (slug !== 'origins' || map.game === 'Black Ops 3'))).filter(Boolean);
  const easterEggCount = mapData.filter(map => map.isEasterEgg).length;
  // "Black Ops eras": the World at War originals are indexed too but are not a Black Ops era.
  const gameCount = new Set(mapData.map(map => map.game).filter(game => game.startsWith('Black Ops'))).size;

  return (
    <section className="home">
      <div className="home-shell">
        <section className="home-search" aria-label="Search the guides">
          <SearchBox compact />
        </section>
        <section
          className="home-hero-panel"
          style={{ '--home-hero-image': `url(${allMapsEntry?.image})` }}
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

          <div className="home-stats" aria-label="Zombies Hub coverage summary">
            <div>
              <strong>{mapData.length}</strong>
              <span>maps indexed</span>
            </div>
            <div>
              <strong>{easterEggCount}</strong>
              <span>main EE maps</span>
            </div>
            <div>
              <strong>{gameCount}</strong>
              <span>Black Ops eras</span>
            </div>
          </div>
        </section>

        <section className="home-featured" aria-labelledby="featured-routes-title">
          <div className="home-section-heading">
            <div>
              <h2 id="featured-routes-title">Map guides</h2>
            </div>
            <Link to="/allmaps" className="home-text-link">
              All maps <IoArrowForward aria-hidden="true" />
            </Link>
          </div>

          <div className="home-grid">
            {featuredGuides.map(map => (
              <MapCard key={map.slug} map={map} to={getDedicatedGuideRoute(map.slug, map.game)} />
            ))}
            {featuredRoutes.filter(entry => entry.route === '/side-easter-eggs').map(entry => (
              <Link key={entry.route} className="map-card" to={entry.route}>
                <div className="map-card__picture" aria-hidden="true">
                  <div className="bg-main" style={{ backgroundImage: `url(${entry.image})` }} />
                </div>
                <div className="map-info">
                  <div><h2>{entry.name}</h2><p className="map-dlc">Music, unlocks and speed runs</p></div>
                  <IoArrowForward className="map-card__arrow" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </section>


      </div>
    </section>
  );
}
