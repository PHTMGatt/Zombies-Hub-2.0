import React, { useLayoutEffect, useRef, useState } from 'react';
import '../styles/EggLocations.css';
import eggData from '../data/eggData';

const EggLocations = () => {
  const [videoTimes, setVideoTimes] = useState({ start: 380, end: 540 });
  const [autoplay, setAutoplay] = useState(false);
  const [currentCard, setCurrentCard] = useState(null);
  const [tapCount, setTapCount] = useState(0);
  const answerRef = useRef(null);
  const playerRef = useRef(null);
  const areaRef = useRef(null);

  // Hub fix (not in the OG): the player and spots sit above the area cards, so a tap looked like it did nothing.
  // After each tap, bring both into view. If they can't both fit, show the player first. Already in view: no scroll.
  useLayoutEffect(() => {
    if (!tapCount) return;
    const answer = answerRef.current;
    const { scrollMarginTop, scrollMarginBottom } = getComputedStyle(answer);
    const room = window.innerHeight - parseFloat(scrollMarginTop) - parseFloat(scrollMarginBottom);
    const fits = answer.getBoundingClientRect().height <= room;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    (fits ? answer : playerRef.current).scrollIntoView({
      behavior: reduce ? 'auto' : 'smooth',
      block: fits ? 'nearest' : 'start',
    });
  }, [tapCount]);

  // The picked card leaves the list, so move focus to its area name. The next Tab reaches its first spot.
  useLayoutEffect(() => {
    if (currentCard) areaRef.current.focus({ preventScroll: true });
  }, [currentCard]);

  const handlePlaySection = (start, end) => {
    setVideoTimes({ start, end });
    setAutoplay(true);
    setTapCount((count) => count + 1);
  };

  const handleSelectCard = (section) => {
    setCurrentCard(section);
    handlePlaySection(section.sectionStart, section.sectionEnd);
  };

  return (
    <div className="rev-page rev-eggs">
      <div className="rev-background" />
      <div className="sk-container">
        <h1 className="sk-title" onClick={() => handlePlaySection(380, 400)}>
          Egg Locations
        </h1>

        <div className="rev-glow-box">
          <div className={`egg-answer ${currentCard ? 'has-spots' : ''}`} ref={answerRef}>
            <div className="video-card" ref={playerRef}>
              <iframe
                width="100%"
                height="400"
                src={`https://www.youtube.com/embed/tt3mpH7Rrfo?start=${videoTimes.start}&end=${videoTimes.end}&autoplay=${autoplay ? 1 : 0}&rel=0`}
                title="Egg Locations"
                frameBorder="0"
                allowFullScreen
              />
              <div className="video-caption">(Click a section or location to play)</div>
            </div>

            {currentCard && (
              <div className="egg-spots">
                <div className="sk-selected-label" ref={areaRef} tabIndex={-1}>{currentCard.section}</div>
                <div className="sk-buttons">
                  {currentCard.locations.map((loc, i) => (
                    <button
                      key={i}
                      className="sk-button"
                      onClick={() => handlePlaySection(loc.start, loc.end)}
                    >
                      {loc.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Below box: all selectable section cards */}
        <div className="egg-section-cards">
          {eggData.map((section, index) => (
            section !== currentCard && (
              <div
                key={index}
                className="egg-glass-card clickable"
                onClick={() => handleSelectCard(section)}
              >
                <h2 className="egg-subtitle">
                  {/* A real button so the card works from the keyboard; its click reaches the card. */}
                  <button type="button" className="egg-card-button">{section.section}</button>
                </h2>
                {section.locations.map((loc, idx) => (
                  <p key={idx} className="egg-text">- {loc.name}</p>
                ))}
              </div>
            )
          ))}
        </div>
      </div>
    </div>
  );
};

export default EggLocations;
