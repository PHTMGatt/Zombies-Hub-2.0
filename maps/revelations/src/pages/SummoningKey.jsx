import React, { useRef, useState } from 'react';
import poster from '../assets/images/RevRed.jpg';
import GuideVideoPlayer from '../components/GuideVideoPlayer';
import RevSectionHeader from '../components/RevSectionHeader';
import RevOptionList, { formatRange } from '../components/RevOptionList';
import { RevAreaPicker } from '../components/RevIslandMap';
import SummoningKeyData from '../data/SummoningKey';
import { THROW_ISLANDS } from '../data/revIslands';
import '../styles/Reference.css';

// Data names read "Throw 3: Shangri-La Focusing Stone"; the list already numbers each throw.
const options = SummoningKeyData.map((entry) => ({
  ...entry,
  key: entry.name,
  title: entry.name.replace(/^Throw \d+:\s*/, ''),
  meta: formatRange(entry.start, entry.end),
}));

// Each throw's target sits on one island; the map name leads each title ("Mob Cell Poster").
const islandOf = (option) => THROW_ISLANDS[option.title.split(' ')[0]];
const areas = options.map((option) => ({ key: option.key, label: option.title, islands: [islandOf(option)] }));
// The video's order, as a small number on each island. Any order works in game; only Nacht has to be last.
const throwOrder = Object.fromEntries(options.map((option, index) => [islandOf(option), index + 1]));
// A screen reader hears the badge too: "Throw 5, Mob of the Dead: Cell Poster".
const throwLabel = (isle, area) => `Throw ${throwOrder[isle.id]}, ${isle.name}: ${area.label.split(' ').slice(1).join(' ')}`;

function SummoningKey() {
  const videoRef = useRef(null);
  const [selected, setSelected] = useState(null);

  const handleTimestampClick = (entry) => {
    setSelected(entry);
    videoRef.current?.playSegment(entry.start, entry.end);
  };

  return (
    <div className="rev-page rev-reference-page summoning-key-page">
      <section className="rev-shell">
        <RevSectionHeader
          kicker="Quick Reference · Step 11"
          title="Summoning Key Throws"
          intro="Seven throws, any order. Leave Nacht for last. Tap the target you need and jump straight to that throw."
        />

        <div className="rev-workspace">
          <div className="rev-workspace__media">
            <GuideVideoPlayer
              poster={poster}
              ref={videoRef}
              title="Revelations Summoning Key throws"
              caption="Choose a throw to play only that clip."
              nowPlaying={selected?.name}
            />
          </div>

          <div className="rev-workspace__panel">
            <RevAreaPicker
              kicker="Throw target"
              areas={areas}
              current={selected?.name}
              counts={throwOrder}
              pickLabel={throwLabel}
              hint="Tap an island to play its throw. Numbers are a suggested order: any order works, Nacht last."
              onPick={(key) => handleTimestampClick(options.find((option) => option.key === key))}
            />

            <div className="rev-panel-head">
              <span className="rev-kicker">Suggested order</span>
              <span className="rev-panel-count">{options.length}</span>
            </div>
            <RevOptionList
              label="Summoning Key throws"
              options={options}
              activeKey={selected?.name}
              onSelect={handleTimestampClick}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default SummoningKey;
