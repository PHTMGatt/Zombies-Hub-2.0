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
    area: 'Spawn / Quick Revive', target: 'Phone',
    object: 'Phone on the table in front of the Quick Revive side of spawn.',
    photo: quickRevive, width: 540, height: 317,
  },
  {
    area: 'Spawn → Double Tap', target: 'Back tire',
    object: 'The back tire of the wrecked car on the way to Double Tap.',
    photo: wheel, width: 1837, height: 1080,
  },
  {
    area: 'Above Double Tap', target: 'Cabinet',
    object: 'Cabinet / box in the room above Double Tap.',
    photo: box, width: 540, height: 316,
  },
  {
    area: 'Samantha / Richtofen Rooms', target: 'Globe',
    object: 'Globe in the bedroom / study area past Samantha’s room.',
    photo: globe, width: 540, height: 318,
  },
  {
    area: 'Power Room', target: 'Phone',
    object: 'Phone in the Power Switch room.',
    photo: power, width: 540, height: 317,
  },
  {
    area: 'Mission Control', target: 'Clock',
    object: 'Clock above / near the dragon in Mission Control.',
    photo: clock, width: 640, height: 377,
  },
  {
    area: 'Lower Mission Control', target: 'Radio',
    object: 'Radio / machinery object on the lower floor of Mission Control.',
    photo: radio, width: 540, height: 317,
  },
  {
    area: 'Courtyard / Clock Tower Route', target: 'Clock',
    object: 'Clock on the upstairs route out of the courtyard toward the Clock Tower.',
    photo: bridge, width: 540, height: 318,
  },
];

export default function Wisp() {
  const [selected, setSelected] = useState(0);
  const spot = locations[selected];
  const { pathname, search } = useLocation();
  const secondTrip = new URLSearchParams(search).get('from') === 'second-wisps';
  return (
    <div className="de-wisp-page">
      <div className="de-wisp-hunt">
        <header className="de-wisp-cue de-section-head">
          <span className="de-caption">Teleporter Puzzle · 4 hits per cycle</span>
          <h2>Wisp Cycles</h2>
          <p className="de-wisp-action"><strong>Look for sparks.</strong> Use an upgraded bow to shoot the active wisp object.</p>
          <p>Each hit resets the roughly two-minute timer. An object cannot repeat within one cycle.</p>
          <aside className="de-wisp-warning" aria-label="Cycle recovery">
            <strong>Missed the cycle?</strong>
            <p>Listen for the growl next round to retry. A wrong hit, a nearby Widow’s Wine grenade or ending the round can break the cycle.</p>
          </aside>
        </header>
        <section className="de-wisp-atlas" aria-labelledby="de-wisp-objects">
          <h3 id="de-wisp-objects"><label htmlFor="de-wisp-location">8 Possible Wisp Objects</label></h3>
          <select id="de-wisp-location" value={selected} onChange={event => setSelected(Number(event.target.value))}>
            {locations.map(({ area, target }, index) => (
              <option key={area} value={index}>{target} · {area}</option>
            ))}
          </select>
          <div className="de-wisp-plate" aria-live="polite">
            <ZoomImage src={spot.photo} width={spot.width} height={spot.height}
              alt={spot.photo === wheel ? 'Rear tire circled in green on the wrecked car beside the Double Tap stairs' : `${spot.target} circled in green at ${spot.area}`}
              caption={<><strong>{spot.area}</strong><span>{spot.object}</span></>} />
          </div>
          <div className="de-wisp-sources">
            <a href="https://codzombiesguides.com/main-quests/black-ops-3/der-eisendrache" target="_blank" rel="noreferrer">Photo · COD Zombies Guides</a>
            <a href="https://www.youtube.com/watch?v=YiHpYaKzxjg&t=48s" target="_blank" rel="noreferrer">All eight locations · SBZ vSylent</a>
          </div>
        </section>
        <section className="de-wisp-sequence" aria-labelledby="de-cycle-title">
          <h3 id="de-cycle-title">How the Cycle Works</h3>
          <ol>
            <li><strong>Prime the teleporter.</strong> Shoot all six teleporter prongs with the base Wrath of the Ancients until they glow orange/gold.</li>
            <li><strong>Follow the growl.</strong> The wisp moves after every hit. Find four total before the timer expires.</li>
            <li><strong>Travel together.</strong> After the fourth hit, the teleporter turns purple. Send the team through together.</li>
          </ol>
          <Link className="de-text-link de-trip-slip" to={{ pathname, search, hash: secondTrip ? '#second-lab-visit' : '#first-lab-visit' }}>
            {secondTrip ? 'Second trip · Keeper Stone' : 'First trip · canister, fuses and safe symbols'} ↓
          </Link>
        </section>
      </div>
      <div className="de-wisp-trips">
        <section id="first-lab-visit" tabIndex={-1}>
          <h3>First Trip</h3>
          <ul>
            <li>Collect the blue soul canister.</li>
            <li>Collect the small fuses.</li>
            <li>Memorize the three safe symbols top-to-bottom.</li>
          </ul>
          <SafeCodeNote />
          <p className="de-safe-deadline">Open the safe in the present during this same round.</p>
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
