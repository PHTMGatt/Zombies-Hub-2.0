import { Link } from 'react-router-dom';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import steps from '../data/deLeanSteps';
import bowArt from '../assets/stage/base-bow.webp';
import wispArt from '../assets/stage/first-wisps.webp';
import keeperArt from '../assets/stage/keeper-ritual.webp';
import '../styles/pages/QuestPage.css';

const bows = [['Storm', 'electric'], ['Wolf', 'wolf'], ['Fire', 'fire'], ['Void', 'void']];
const parts = [
  { title: 'Bows and gear', art: bowArt, ids: ['base-bow', 'upgrade-bow', 'gear'] },
  { title: 'Wisps and the past', art: wispArt, ids: ['first-wisps', 'past-lab-1', 'death-ray-safe', 'simon-vril', 'second-wisps'] },
  { title: 'The Keeper', art: keeperArt, ids: ['keeper-ritual', 'mpd-prep', 'keeper-boss', 'ending'] },
];
const number = Object.fromEntries(steps.map((s, i) => [s.id, i + 1]));
const byId = Object.fromEntries(steps.map(s => [s.id, s]));

// Tab 1: the whole quest on one page, in three parts, each beside one painting.
export default function QuestPage() {
  useHashFocus();
  return <div className="deq">
    <h2 className="visually-hidden">Main quest</h2>
    {parts.map((part, p) => <section key={part.title} className="deq__part" aria-labelledby={'deq-part-' + p}>
      <div className="deq__art" aria-hidden="true"><img src={part.art} alt="" loading={p ? 'lazy' : 'eager'} /></div>
      <div className="deq__steps">
        <p className="deq__kicker">Part {p + 1} of {parts.length}</p>
        <h3 id={'deq-part-' + p}>{part.title}</h3>
        <ol start={number[part.ids[0]]}>
          {part.ids.map(id => { const step = byId[id]; return <li id={id} key={id}>
            <span className="deq__n" aria-hidden="true">{String(number[id]).padStart(2, '0')}</span>
            <div>
              <h4 aria-label={`Step ${number[id]}: ${step.title}`}>{step.title}</h4>
              <p>{step.goal}</p>
              {id === 'upgrade-bow' && <p className="deq__bows">
                {bows.map(([name, path]) => <Link key={path} to={'/maps/der-eisendrache/bows/' + path}>{name} bow</Link>)}
              </p>}
              {step.list && <dl>{step.list.map(([place, what]) => <div key={place}><dt>{place}</dt><dd>{what}</dd></div>)}</dl>}
            </div>
          </li>; })}
        </ol>
        {p === parts.length - 1 && <CompleteEasterEgg mapId="der-eisendrache" />}
      </div>
    </section>)}
  </div>;
}
