import React, { useRef, useState } from 'react';
import GuideVideoPlayer from '../components/GuideVideoPlayer';
import RevReferenceDesk from '../components/RevReferenceDesk';
import RevSectionHeader from '../components/RevSectionHeader';
import RevOptionList from '../components/RevOptionList';
import { servantRocks } from '../data/revReferenceShots';
import upgradeData from '../data/ApothiconUpgradeData';
import '../styles/Reference.css';

const shotIds = {
  'Spawn Corruption Engine': 'spawn',
  'Der Eisendrache / Shangri-La Stairs': 'shang',
  'Verrückt': 'verruckt',
  'Mob of the Dead Corruption Engine': 'motd',
  'Nacht der Untoten': 'nacht',
};

const locations = upgradeData.map(({ name, start, end }) => {
  const rock = servantRocks.find(item => item.id === shotIds[name]);
  return { key: name, title: name, start, end, rock, photo: rock.images[0].src };
});

export default function ApothiconUpgrade() {
  const videoRef = useRef(null);
  const [location, setLocation] = useState(locations[0]);

  const [view, setView] = useState(0);
  const shot = location.rock.images[view];

  function selectLocation(next) {
    setView(0);
    setLocation(next);
    videoRef.current?.showPhoto();
  }

  return (
    <div className="rev-page rev-reference-page apothicon-upgrade-page">
      <section className="rev-shell">
        <RevSectionHeader
          kicker="Step 03 · Weapon upgrade"
          title="Apothicon Servant Upgrade"
          intro="Shoot all five blue rocks with the Servant, then upgrade it at Pack-a-Punch inside the Giant Apothicon."
        />
        <RevReferenceDesk panelId="servant-rocks" media={
          <GuideVideoPlayer
            ref={videoRef}
            title="Apothicon Servant upgrade locations"
            poster={shot.src}
            clip={{ ...location, photoLabel: shot.caption, photoTitle: shot.alt }}
          />
        }>
          <RevOptionList label="Apothicon upgrade locations" heading="Rock locations" options={locations} activeKey={location.key} onSelect={selectLocation} />
          <div className="rev-viewfinder" role="group" aria-label={`${location.rock.label} camera views`}>
            {location.rock.images.map((image, index) => (
              <button key={image.src} type="button" aria-pressed={view === index} onClick={() => {
                setView(index);
                videoRef.current?.showPhoto();
              }}>
                <img src={image.src} alt="" />
                <span>{image.caption}</span>
              </button>
            ))}
          </div>
        </RevReferenceDesk>
      </section>
    </div>
  );
}
