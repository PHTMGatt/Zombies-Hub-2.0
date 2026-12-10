import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import FieldPhoto from '../components/FieldPhoto';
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
    id: 'quick-revive-phone', area: 'Spawn / Quick Revive', target: 'Phone',
    object: 'Look on the red table to the left of Quick Revive. The green ring marks the phone.',
    photo: quickRevive, focus: [38.7, 58, 1.8], width: 540, height: 317,
  },
  {
    id: 'rear-tire', area: 'Spawn → Double Tap', target: 'Back tire',
    object: 'The back tire of the wrecked car on the way to Double Tap.',
    photo: wheel, focus: [54.1, 50, 1.65], width: 1837, height: 1080,
  },
  {
    id: 'cabinet', area: 'Above Double Tap', target: 'Cabinet',
    object: 'Cabinet / box in the room above Double Tap.',
    photo: box, focus: [51.2, 44.3, 1.65], width: 540, height: 316,
  },
  {
    id: 'globe', area: 'Samantha / Richtofen Rooms', target: 'Globe',
    object: 'Globe in the bedroom / study area past Samantha’s room.',
    photo: globe, focus: [50.4, 49.4, 1.75], width: 540, height: 318,
  },
  {
    id: 'power-phone', area: 'Power Room', target: 'Phone',
    object: 'Phone in the Power Switch room.',
    photo: power, focus: [53.7, 50, 1.75], width: 540, height: 317,
  },
  {
    id: 'church-clock', area: 'Mission Control', target: 'Clock',
    object: 'Clock above / near the dragon in Mission Control.',
    photo: clock, focus: [52.5, 36.5, 1.6], width: 640, height: 377,
  },
  {
    id: 'radio', area: 'Lower Mission Control', target: 'Radio',
    object: 'Radio / machinery object on the lower floor of Mission Control.',
    photo: radio, focus: [53, 49, 1.75], width: 540, height: 317,
  },
  {
    id: 'bridge-clock', area: 'Courtyard / Clock Tower Route', target: 'Clock',
    object: 'Clock on the upstairs route out of the courtyard toward the Clock Tower.',
    photo: bridge, focus: [53.9, 46.8, 1.65], width: 540, height: 318,
  },
];

// A lab jump lands keyboard focus on its section too, so the next Tab continues from there. The
// shared hash landing still owns the scroll; preventScroll keeps this from moving the page itself.
// Modified or non-primary clicks open elsewhere and leave focus alone.
function focusLabVisit(id: string) {
  return (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) return;
    document.getElementById(id)?.focus({ preventScroll: true });
  };
}

export default function Wisp() {
  const { pathname, search, hash, state } = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(search);
  const spot = locations.find(location => location.id === params.get('spot')) ?? locations[0];
  // Lab links select the visit. The originating quest step stays in the query for the return.
  const secondTrip = hash === '#second-lab-visit'
    || (hash !== '#first-lab-visit' && params.get('from') === 'second-wisps');
  function selectSpot(id: string) {
    const next = new URLSearchParams(search);
    next.set('spot', id);
    navigate({ pathname, search: next.toString(), hash }, {
      replace: true, preventScrollReset: true, state: { ...state, inPlaceSelection: true },
    });
  }
  return (
    <div className="de-wisp-page">
      <div className="de-wisp-hunt">
        <header className="de-wisp-cue de-section-head">
          <span className="de-caption">Teleporter Puzzle · 4 hits per cycle</span>
          <h2>Wisp Cycles</h2>
          <div className="de-wisp-trip-links" role="group" aria-label="Lab visits">
            <Link to={{ pathname, search, hash: '#first-lab-visit' }} aria-current={!secondTrip ? 'location' : undefined} onClick={focusLabVisit('first-lab-visit')}>First trip · safe code</Link>
            <Link to={{ pathname, search, hash: '#second-lab-visit' }} aria-current={secondTrip ? 'location' : undefined} onClick={focusLabVisit('second-lab-visit')}>Second trip · Keeper Stone</Link>
          </div>
          <p className="de-wisp-action"><strong>Look for sparks.</strong> Use an upgraded bow to shoot the active wisp object.</p>
          <p>Each hit resets the roughly two-minute timer. An object cannot repeat within one cycle.</p>

        </header>
        <section className="de-wisp-atlas" aria-labelledby="de-wisp-objects">
          <h3 id="de-wisp-objects"><label htmlFor="de-wisp-location">8 Possible Wisp Objects</label></h3>
          <select id="de-wisp-location" value={spot.id} onChange={event => selectSpot(event.target.value)}>
            {locations.map(({ id, area, target }) => (
              <option key={id} value={id}>{target} · {area}</option>
            ))}
          </select>
          <div className="de-wisp-plate" aria-live="polite">
            <FieldPhoto focus={spot.focus} src={spot.photo} width={spot.width} height={spot.height}
              alt={spot.photo === wheel ? 'Rear tire circled in green on the wrecked car beside the Double Tap stairs' : `${spot.target} circled in green at ${spot.area}`}
              caption={<><strong>{spot.area}</strong><span>{spot.object}</span></>} />
          </div>
          <aside className="de-wisp-warning" aria-label="Cycle recovery">
            <strong>Missed the cycle?</strong>
            <p>Listen for the growl next round to retry. A wrong hit, a nearby Widow’s Wine grenade or ending the round can break the cycle.</p>
          </aside>
          <div className="de-wisp-sources">
            <a href="https://codzombiesguides.com/main-quests/black-ops-3/der-eisendrache" target="_blank" rel="noreferrer">Photo · COD Zombies Guides</a>
            <a href="https://www.youtube.com/watch?v=YiHpYaKzxjg&t=48s" target="_blank" rel="noreferrer">All eight locations · SBZ vSylent</a>
          </div>
        </section>
        <section className="de-wisp-sequence" aria-labelledby="de-cycle-title">
          <h3 id="de-cycle-title">How the Cycle Works</h3>
          <ol>
            <li><strong>{secondTrip ? 'Wait for the next-round growl.' : 'Prime the teleporter.'}</strong> {secondTrip ? 'Start the next four-wisp hunt with an upgraded bow.' : 'Complete an elemental bow upgrade first. Use uncharged base-bow shots on all six teleporter prongs until they glow orange/gold.'}</li>
            <li><strong>Follow the growl.</strong> The wisp moves after every hit. Find four total before the timer expires.</li>
            <li><strong>Travel together.</strong> After the fourth hit, the teleporter turns purple. Send the team through together.</li>
          </ol>
          <Link className="de-text-link de-trip-slip" to={{ pathname, search, hash: secondTrip ? '#second-lab-visit' : '#first-lab-visit' }}
            onClick={focusLabVisit(secondTrip ? 'second-lab-visit' : 'first-lab-visit')}>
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
            <li>Listen for the next-round growl and shoot four active wisps with an upgraded bow.</li>
            <li>Use the key card at the past-lab computer to open the Keeper Stone case.</li>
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
