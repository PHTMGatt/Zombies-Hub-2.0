import VideoCard from '../../../../shared/ui/VideoCard';
import React, { useState } from 'react';
import upgradeData from '../data/ApothiconUpgradeData';
import '../styles/ApothiconUpgrade.css';

const ApothiconUpgrade = () => {
  const [selected, setSelected] = useState(upgradeData[0]);
  const [videoTimes, setVideoTimes] = useState({ start: selected.start, end: selected.end });
  const [autoplay, setAutoplay] = useState(false);

  const handlePlay = (item) => {
    setSelected(item);
    setVideoTimes({ start: item.start, end: item.end });
    setAutoplay(true);
  };

  return (
    <div className="rev-page">
      <div className="rev-background" />
      <div className="sk-container">
        <h1 className="sk-title">Apothicon Upgrade Locations</h1>
        {/* Hub (sourced 2026-12-03): what to do here; the buttons below name each rock's spot. */}
        <p className="sk-howto">
          Shoot the floating blue 115 rock at each spot with the Apothicon Servant (aim with its 2 center barbs), then Pack-a-Punch it.
        </p>

        <div className="rev-glow-box">
          <VideoCard
            video="tt3mpH7Rrfo"
            title="Apothicon upgrade"
            author="CodeNamePizza"
              note="(Click a section or location to play)"
            start={videoTimes.start}
            end={videoTimes.end}
            autoplay={autoplay}
          />

          <div className="sk-selected-label">{selected.name}</div>

          <div className="sk-buttons">
            {upgradeData.map((item, index) => (
              <button
                key={index}
                onClick={() => handlePlay(item)}
                className={`sk-button ${selected.name === item.name ? 'active' : ''}`}
              >
                {item.name}
                <span className="sk-where">{item.where}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApothiconUpgrade;
