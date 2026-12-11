import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import FieldPhoto from '../components/FieldPhoto';
import SafeCodeNote from '../components/SafeCodeNote';
import deGuideSteps from '../data/deGuideSteps';
import useQuestRun from '../data/questRun';
import { wispLocations as locations } from '../data/wispLocations';
import '../styles/pages/Wisp.css';

const secondHuntSteps = deGuideSteps.slice(deGuideSteps.findIndex(step => step.id === 'second-wisps')).map(step => step.id);

function activeVisit(hash: string, params: URLSearchParams, lastStep: string) {
  if (hash === '#first-lab-visit') return 'first';
  if (hash === '#second-lab-visit') return 'second';
  const choice = params.get('hunt');
  if (choice === 'first' || choice === 'second') return choice;
  const origin = deGuideSteps.find(step => step.id === params.get('from'))?.id ?? lastStep;
  return secondHuntSteps.includes(origin) ? 'second' : 'first';
}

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
  const [showVideo, setShowVideo] = React.useState(false);
  const { run, recordHit, undoHit, retryHunt } = useQuestRun();
  const params = new URLSearchParams(search);
  const spot = locations.find(location => location.id === params.get('spot')) ?? locations[0];
  const labVisit = hash === '#first-lab-visit' || hash === '#second-lab-visit';
  const visit = activeVisit(hash, params, run.bookmark ?? run.last);
  const secondTrip = visit === 'second';
  const hits = run[visit];
  const hitNumber = hits.indexOf(spot.id) + 1;

  function selectReference(field: 'spot' | 'hunt', value: string) {
    const next = new URLSearchParams(search);
    next.set(field, value);
    // Keep the quest origin for Back to step. An explicit hunt switch leaves any previous lab anchor.
    const targetHash = field === 'hunt' && labVisit ? '#de-wisp-objects' : hash;
    navigate({ pathname, search: next.toString(), hash: targetHash }, {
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
          <div className="de-hunt-position">
            <select aria-label="Active Wisp hunt" value={visit} onChange={event => selectReference('hunt', event.target.value)}>
              <option value="first">First hunt</option>
              <option value="second">Second hunt</option>
            </select>
            <span role="status" aria-atomic="true">{hits.length} of 4 hits</span>
          </div>
          <select id="de-wisp-location" value={spot.id} onChange={event => selectReference('spot', event.target.value)}>
            {locations.map(({ id, area, target }) => {
              const position = hits.indexOf(id);
              return <option key={id} value={id}>{position >= 0 ? 'Hit ' + (position + 1) + ' · ' : ''}{target} · {area}</option>;
            })}
          </select>
          <div className="de-wisp-plate" aria-live="polite">
            <div className="de-wisp-bearing">
              <div className="de-wisp-detail" aria-hidden="true">
                <img src={spot.photo} alt="" style={{ left: '50%', top: '50%', transform: `translate(-${spot.point[0]}%, -${spot.point[1]}%)` }} />
              </div>
              <p><strong>{spot.area}</strong><br />{spot.object}</p>
            </div>
            <FieldPhoto src={spot.photo} fullSrc={spot.fullPhoto} width={spot.width} height={spot.height}
              alt={spot.id === 'rear-tire' ? 'Rear tire circled in green on the wrecked car beside the Double Tap stairs' : `${spot.target} circled in green at ${spot.area}`}
              caption={spot.target} />
          </div>
          <div className="de-wisp-log" role="group" aria-label={secondTrip ? 'Second hunt actions' : 'First hunt actions'}>
            <button type="button" className="de-wisp-log-hit" aria-disabled={hitNumber > 0 || hits.length === 4}
              onClick={() => recordHit(visit, spot.id)}>
              {hitNumber ? 'Hit ' + hitNumber + ' logged' : hits.length === 4 ? 'Four hits logged' : 'Log this hit'}
            </button>
            <button type="button" disabled={!hits.length} onClick={() => undoHit(visit)}>Undo hit</button>
            <button type="button" disabled={!hits.length} onClick={() => retryHunt(visit)}>Retry hunt</button>
          </div>
          {hits.length === 4 ? (
            <aside className="de-wisp-warning" aria-label="After the fourth hit">
              <strong>Check the teleporter for a purple glow.</strong>
              <p>Gather everyone on the pad before activating it.</p>
              <Link className="de-text-link" to={{ pathname, search, hash: secondTrip ? '#second-lab-visit' : '#first-lab-visit' }}
                onClick={focusLabVisit(secondTrip ? 'second-lab-visit' : 'first-lab-visit')}>
                {secondTrip ? 'Second trip · find the Keeper Stone' : 'First trip · pickups and safe symbols'}
              </Link>
            </aside>
          ) : (
            <aside className="de-wisp-warning" aria-label="Cycle recovery">
              <strong>Missed the cycle?</strong>
              <p>A wrong hit, a nearby Widow’s Wine grenade or ending the round can break the cycle. At the next-round growl, start a fresh four-hit hunt.</p>
            </aside>
          )}
          <div className="de-wisp-sources">
            <a href={spot.originalPhoto} target="_blank" rel="noreferrer">Original screenshot</a>
            <a href="https://codzombiesguides.com/main-quests/black-ops-3/der-eisendrache" target="_blank" rel="noreferrer">Source · COD Zombies Guides</a>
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
      <details className="de-wisp-video-reference" onToggle={event => setShowVideo(event.currentTarget.open)}>
        <summary>Watch the 1:49–2:30 wisp clip</summary>
        {showVideo && <div className="de-wisp-video">
          <iframe
            loading="lazy"
            src="https://www.youtube.com/embed/NhDv6R5YPEs?start=109&end=150&rel=0&modestbranding=1"
            title="Der Eisendrache wisp location reference"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>}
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
