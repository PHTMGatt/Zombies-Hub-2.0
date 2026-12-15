import CompleteEasterEgg from '../../../../shared/achievements/CompleteEasterEgg';
import useHashFocus from '../../../../shared/guide/useHashFocus';
import steps from '../data/mobLeanSteps';
import '../styles/MobRows.css';

const art = import.meta.glob('../assets/stage/*.webp', { eager: true, import: 'default' });
const pic = id => art['../assets/stage/' + id + '.webp'];

// Tab 1, layout 10 (thumb rows): the whole quest on one page, a small painting per step, alternating sides.
export default function MobRows() {
  useHashFocus();
  return <div className="mobr">
    <header className="mobr__head">
      <h2>Pop Goes the Weasel</h2>
      <p>Original difficulty. Three bridge trips. Solo through the recordings; finish with 2–4 players, Weasel included.</p>
    </header>
    <ol className="mobr__list">
      {steps.map((step, i) => <li key={step.id} id={step.id} className="mobr__row">
        <div className="mobr__thumb" aria-hidden="true">{pic(step.id) && <img src={pic(step.id)} alt="" loading={i > 2 ? 'lazy' : 'eager'} />}</div>
        <div className="mobr__text">
          <span className="mobr__n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          <h3 aria-label={`Step ${i + 1}: ${step.title}`}>{step.title}</h3>
          <p>{step.goal}</p>
          {step.list && <dl>{step.list.map(([place, what]) => <div key={place}><dt>{place}</dt><dd>{what}</dd></div>)}</dl>}
        </div>
      </li>)}
    </ol>
    <CompleteEasterEgg mapId="mob-of-the-dead" />
  </div>;
}
