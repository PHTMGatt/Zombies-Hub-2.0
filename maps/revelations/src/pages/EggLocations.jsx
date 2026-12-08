import React, { useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { huntFrame } from '../data/fieldPhotos';
import GuideVideoPlayer from '../components/GuideVideoPlayer';
import RevReferenceDesk from '../components/RevReferenceDesk';
import RevSectionHeader from '../components/RevSectionHeader';
import RevOptionList, { RevRegionPicker } from '../components/RevOptionList';
import RevShotSection from '../components/RevShotSection';
import { boneSpots, turretShot } from '../data/revReferenceShots';
import { bones, eggs, eggSets } from '../data/huntData';
import '../styles/Reference.css';

const regions = eggSets.map(set => {
  const spots = eggs.filter(record => record.set === set.name).map(record => ({
    key: record.id, title: record.landmark, start: record.video.start, end: record.video.end,
    ...huntFrame(record),
  }));
  return { title: set.name, start: set.video.start, end: set.video.end, spots,
    photo: (spots.find(spot => spot.photoLabel === 'Location photo') ?? spots[0]).photo, photoLabel: 'Region overview' };
});

const refs = [
  {
    id: 'egg-clips', label: 'Egg clips', kicker: 'Step 08 · Gateworms',
    intro: 'One egg spawns in each region. Check its four possible spots, then hatch the egg in a yellow nest inside the Giant Apothicon.',
  },
  {
    id: 'bone-spots', label: 'Bone spots', kicker: 'Step 06 · Audio reel 3',
    intro: 'Reveal each of the six bones with a Pack-a-Punched bullet weapon, then absorb it with the upgraded Apothicon Servant.',
  },
  {
    id: 'turret-shot', label: 'Turret shot', kicker: 'Step 07 · S.O.P.H.I.A.',
    intro: 'Use the laser turrets at Spawn, Der Eisendrache, Verrückt and Mob of the Dead to materialize S.O.P.H.I.A.',
  },
];

function EggClips() {
  const videoRef = useRef(null);
  const landmark = useRef(null);
  const [selection, setSelection] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem('rev-egg-sighting')) || {}; }
    catch { return {}; }
  });
  const region = regions.find(item => item.title === selection.region) ?? regions[0];
  const spot = region.spots.find(item => item.key === selection.spot);
  function remember(regionName, spotKey) {
    const next = { region: regionName, spot: spotKey };
    setSelection(next);
    try { sessionStorage.setItem('rev-egg-sighting', JSON.stringify(next)); } catch { /* The viewer works without storage. */ }
    videoRef.current?.showPhoto();
  }

  function selectRegion(name) {
    remember(name, null);
  }

  function selectSpot(next) {
    remember(region.title, next.key);
    if (window.matchMedia('(max-width: 700px)').matches) {
      requestAnimationFrame(() => {
        const frame = landmark.current;
        if (frame && frame.getBoundingClientRect().top < 0) {
          frame.focus({ preventScroll: true });
          frame.scrollIntoView({ block: 'center' });
        }
      });
    }
  }

  return (
    <RevReferenceDesk media={
      <div className="rev-egg-sighting" ref={landmark} tabIndex={-1} role="group" aria-label={spot?.title ?? region.title}>
      <GuideVideoPlayer
        ref={videoRef}
        title="Revelations egg locations"
        poster={spot?.photo ?? region.photo}
        clip={spot ? { ...spot, headline: spot.title, title: `${region.title} · ${spot.title}` } : region}
      />
      </div>
    }>
      <RevRegionPicker regions={regions.map((item) => item.title)} current={region.title} onSelect={selectRegion} />
      <RevOptionList
        label={`${region.title} egg locations`}
        heading="Egg spawns"
        options={region.spots}
        activeKey={spot?.key}
        onSelect={selectSpot}
      />
    </RevReferenceDesk>
  );
}

// Conflicting source landmarks for these two captures are kept out of the directions.
const captureDirections = {
  origins: 'Look beyond the playable area. Match the rock and your sightline to the capture.',
  de: 'Activate anti-gravity and look outside the map during the wall run.',
  absorb: 'Fire the upgraded Servant at each revealed bone. Once all six are upstairs in Nacht, shoot the pile and then the body with the upgraded Servant.',
};

function BoneCaptures() {
  const [capture, setCapture] = useState(boneSpots[0]);
  const directions = captureDirections[capture.id] ?? bones.find((bone) => bone.id === capture.id)?.landmark;
  return (
    <RevReferenceDesk media={<RevShotSection title={capture.label} images={capture.images} />}>
      <div>
        <h3 className="rev-panel-heading">Bone captures</h3>
        <div className="rev-regions" role="group" aria-label="Bone captures">
          {boneSpots.map((bone) => (
            <button key={bone.id} type="button" aria-pressed={capture.id === bone.id} onClick={() => setCapture(bone)}>
              {bone.id === 'absorb' ? 'Absorbing the bones' : bone.label}
            </button>
          ))}
        </div>
      </div>
      <p className="rev-field-note">{directions}</p>
    </RevReferenceDesk>
  );
}

function TurretCapture() {
  return (
    <RevReferenceDesk media={<RevShotSection title="Turret shot" images={[turretShot]} />}>
      <div>
        <h3 className="rev-panel-heading">S.O.P.H.I.A. turret alignment</h3>
        <ol className="rev-turret-steps">
          <li>Mount the laser turret at a Corruption Engine and face the portal to Nacht.</li>
          <li>Find the two blue rocks above the portal. Sweep the laser across the <strong>left rock</strong> until the turret kicks you off.</li>
          <li>Repeat at all four engines, then activate S.O.P.H.I.A. upstairs in Nacht.</li>
        </ol>
      </div>
    </RevReferenceDesk>
  );
}

export default function EggLocations() {
  const { pathname, search, hash } = useLocation();
  const current = refs.find((reference) => hash === `#${reference.id}`) ?? refs[0];
  return (
    <div className="rev-page rev-reference-page egg-locations-page">
      <section className="rev-shell">
        <RevSectionHeader
          kicker={current.kicker}
          title="Egg Locations"
          intro={current.intro}
        />
        <nav className="rev-reference-nav" aria-label="Egg Locations references">
          {refs.map(({ id, label }) => (
            <Link
              key={id}
              id={id}
              to={{ pathname, search, hash: `#${id}` }}
              aria-current={current.id === id ? 'location' : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        {current.id === 'egg-clips' && <EggClips />}
        {current.id === 'bone-spots' && <BoneCaptures />}
        {current.id === 'turret-shot' && <TurretCapture />}
      </section>
    </div>
  );
}
