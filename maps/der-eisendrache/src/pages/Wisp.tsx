import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ZoomImage from '../../../../shared/ui/ZoomImage';
import SafeCodeNote from '../components/SafeCodeNote';
import quickRevive from '../assets/armory/quick-revive-phone-wisp.webp';
import wheel from '../assets/armory/double-tap-car-wisp.webp';
import box from '../assets/armory/double-tap-box-wisp.webp';
import globe from '../assets/armory/globe-wisp.webp';
import power from '../assets/armory/power-switch-phone-wisp.webp';
import clock from '../assets/armory/church-clock-wisp.webp';
import radio from '../assets/armory/church-radio-wisp.webp';
import bridge from '../assets/armory/bridge-clock-wisp.webp';
import '../styles/pages/Wisp.css';

const locations = [
  {
    area: 'Spawn / Quick Revive',
    object: 'Phone on the table in front of the Quick Revive side of spawn.',
    photo: quickRevive,
  },
  {
    area: 'Spawn → Double Tap',
    object: 'The back tire of the wrecked car on the way to Double Tap.',
    photo: wheel, width: 1837, height: 1080,
  },
  { area: 'Above Double Tap', object: 'Cabinet / box in the room above Double Tap.', photo: box },
  {
    area: 'Samantha / Richtofen Rooms',
    object: 'Globe in the bedroom / study area past Samantha’s room.',
    photo: globe,
  },
  { area: 'Power Room', object: 'Phone in the Power Switch room.', photo: power },
  { area: 'Mission Control', object: 'Clock above / near the dragon in Mission Control.', photo: clock },
  {
    area: 'Lower Mission Control',
    object: 'Radio / machinery object on the lower floor of Mission Control.',
    photo: radio,
  },
  {
    area: 'Courtyard / Clock Tower Route',
    object: 'Clock on the upstairs route out of the courtyard toward the Clock Tower.',
    photo: bridge,
  },
];

export default function Wisp() {
  const [selected, setSelected] = useState(0);
  const spot = locations[selected];
  const { pathname, search } = useLocation();
  const secondTrip = new URLSearchParams(search).get('from') === 'second-wisps';
  return (
    <div className="de-wisp-page de-reference">
      <header className="de-section-head">
        <span className="de-caption">Teleporter Puzzle · 4 hits per cycle</span>
        <h2>Wisp Cycles</h2>
        <p>
          Shoot all six teleporter prongs with the base Wrath of the Ancients until they glow orange/gold. Use an
          upgraded bow to shoot the active wisp object.
        </p>
        <Link className="de-text-link de-trip-slip" to={{ pathname, search, hash: secondTrip ? '#second-lab-visit' : '#first-lab-visit' }}>
          {secondTrip ? 'Second trip · Keeper Stone' : 'First trip · canister, fuses and safe symbols'} ↓
        </Link>
      </header>
      <section className="de-wisp-atlas" aria-labelledby="de-wisp-objects">
        <h3 id="de-wisp-objects">8 Possible Wisp Objects</h3>
        <div className="de-wisp-reference">
          <div className="de-wisp-choices" role="group" aria-label="Wisp location">
            {locations.map(({ area }, index) => <button type="button" key={area} aria-pressed={index === selected}
              onClick={() => setSelected(index)}><span>{String(index + 1).padStart(2, '0')}</span>{area}</button>)}
          </div>
          <label className="de-wisp-select">Location
            <select value={selected} onChange={event => setSelected(Number(event.target.value))}>
              {locations.map(({ area }, index) => <option key={area} value={index}>{index + 1} · {area}</option>)}
            </select>
          </label>
          <div className="de-wisp-plate" aria-live="polite">
            <ZoomImage src={spot.photo} alt={spot.photo === wheel ? 'Rear tire circled in green on the wrecked car beside the Double Tap stairs' : `Wisp location marked in ${spot.area}`}
              width={spot.width ?? 540} height={spot.height ?? 304} caption={<><strong>{spot.area}</strong>{spot.object}</>} />
          </div>
        </div>
      </section>
      <section className="de-cycle-notes">
        <h3>How the Cycle Works</h3>
        <p>
          The wisp moves after every hit. Find four total before the timer expires. Each hit resets the roughly
          two-minute timer. An object cannot repeat within one cycle. After the fourth hit, the teleporter turns
          purple. Send the team through together.
        </p>
        <p className="de-wisp-warning">
          Shoot only the sparking object. A wrong hit, a nearby Widow’s Wine grenade or ending the round can break
          the cycle. Listen for the growl next round to retry.
        </p>
      </section>
      <div className="de-wisp-trips">
        <section id="first-lab-visit" tabIndex={-1}>
          <h3>First Trip</h3>
          <ul>
            <li>Collect the blue soul canister.</li>
            <li>Collect the small fuses.</li>
            <li>Memorize the three safe symbols top-to-bottom.</li>
          </ul>
          <SafeCodeNote />
        </section>
        <section id="second-lab-visit" tabIndex={-1}>
          <h3>Second Trip</h3>
          <ul>
            <li>Repeat the six-prong + four-wisp cycle.</li>
            <li>Use the past-lab interaction to open the Keeper Stone case.</li>
            <li>Collect the Keeper Stone before you are returned.</li>
          </ul>
        </section>
      </div>
      <details className="de-wisp-video-reference">
        <summary>Watch the 1:49–2:30 wisp clip</summary>
        <div className="de-wisp-video">
          <iframe
            loading="lazy"
            src="https://www.youtube.com/embed/NhDv6R5YPEs?start=109&end=150&rel=0&modestbranding=1"
            title="Der Eisendrache wisp location reference"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <a
          className="de-text-link"
          href="https://www.youtube.com/watch?v=NhDv6R5YPEs&t=109s"
          target="_blank"
          rel="noreferrer"
        >
          1:49–2:30 · Wisp locations ↗
        </a>
      </details>
    </div>
  );
}
