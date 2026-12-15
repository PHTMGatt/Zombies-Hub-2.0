import { Link } from 'react-router-dom';
import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import steps from '../data/deLeanSteps';
import '../styles/pages/QuestPage.css';

const bows = [['Storm', 'electric'], ['Wolf', 'wolf'], ['Fire', 'fire'], ['Void', 'void']];

// One page for the whole quest, like Origins: every step in order, the details live in the tabs.
export default function QuestPage() {
  useHashFocus();
  return <div className="deq">
    <section className="deq__quest" aria-labelledby="deq-heading">
      <h2 id="deq-heading">Main quest</h2>
      <ol>
        {steps.map((step, i) => <li id={step.id} key={step.id}>
          <span className="deq__n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          <h3 aria-label={`Step ${i + 1}: ${step.title}`}>{step.title}</h3>
          <div>
            <p>{step.goal}</p>
            {step.id === 'upgrade-bow' && <p className="deq__bows">
              {bows.map(([name, path]) => <Link key={path} to={'/maps/der-eisendrache/bows/' + path}>{name}</Link>)}
            </p>}
            {step.list && <dl>{step.list.map(([place, what]) => <div key={place}><dt>{place}</dt><dd>{what}</dd></div>)}</dl>}
          </div>
        </li>)}
      </ol>
      <CompleteEasterEgg mapId="der-eisendrache" />
    </section>
  </div>;
}
