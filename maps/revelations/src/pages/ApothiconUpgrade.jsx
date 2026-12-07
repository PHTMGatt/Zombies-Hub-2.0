import React, { useRef, useState } from 'react';
import GuideVideoPlayer from '../components/GuideVideoPlayer';
import RevReferenceDesk from '../components/RevReferenceDesk';
import RevSectionHeader from '../components/RevSectionHeader';
import RevOptionList from '../components/RevOptionList';
import RevShotSection from '../components/RevShotSection';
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

  function playLocation(next) {
    setLocation(next);
    videoRef.current?.playSegment(next.start, next.end);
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
            poster={location.photo}
            clip={location}
          />
        }>
          <RevOptionList label="Apothicon upgrade locations" heading="Rock locations" options={locations} activeKey={location.key} onSelect={playLocation} />
          <RevShotSection title={`${location.rock.label} · Aim & stance`} images={location.rock.images} />
        </RevReferenceDesk>
      </section>
    </div>
  );
}
