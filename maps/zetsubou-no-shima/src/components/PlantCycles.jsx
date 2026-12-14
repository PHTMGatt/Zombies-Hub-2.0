import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { stepLinkHref } from '../../../../shared/guide/stepLinks';
import { BASE, FieldImage } from './IslandField';
import { useIslandRun } from './IslandRun';

const crops = [
  { name: 'Flak shell', water: 'Blue water', file: 'blue-water', alt: 'The blue-water pool near Lab A', location: 'Blue-water pool · Lab A',
    instruction: 'Give a planted seed blue water and one KT-4 or Masamune shot each round for a chance at a flak shell.',
    action: 'Log water + shot', harvest: 'Open the mature pod. If it holds a shell, take it to the AA cannon.', done: 'Shell harvested. Load it at the rear of the bunker’s AA cannon.', link: '/cogs/2', guide: 'AA cannon guide' },
  { name: 'Masamune plant', water: 'Rainbow water', file: 'sewer-pipe-fast-travel', alt: 'The sewer pipe for the rainbow-water pickup', location: 'Sewer pipe · Bunker to Lab B',
    setup: 'With the Skull, Mesmerize the torn Living Quarters blueprint, then the wall to the right of the original underwater KT-4 plant. Plant one seed there.',
    instruction: 'Collect rainbow water just after the second blue section of the sewer pipe. Water the same seed on three consecutive rounds.',
    action: 'Log rainbow water', harvest: 'Return to the hidden underwater planter and collect the grown ingredient.', done: 'Ingredient harvested. Take it with the spider fang and Divinium vial to the second workbench.', link: '/buildables#masamune', guide: 'Masamune parts' },
];

export default function PlantCycles({ initialCrop = 0, compact = false }) {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const { rounds, record, shellBed, selectBed, mainCrop, selectMainCrop } = useIslandRun();
  const [referenceCrop, selectReferenceCrop] = useState(initialCrop);
  const atMasamune = compact && (hash === '' || hash === '#masamune');
  const cropIndex = atMasamune ? 1 : compact ? mainCrop : referenceCrop;
  function selectCrop(index) {
    if (!compact) return selectReferenceCrop(index);
    selectMainCrop(index);
    if (atMasamune && index !== 1) {
      navigate({ pathname, search, hash: '#plant-cycles' }, { state: { inPlaceSelection: true }, preventScrollReset: true });
    }
  }
  const origin = atMasamune ? 'masamune' : compact ? 'plant-cycles' : new URLSearchParams(search).get('from');
  const crop = crops[cropIndex];
  const plot = cropIndex === 0 ? shellBed : 3;
  const count = rounds[plot];
  const watered = Math.min(3, count);
  return (
    <section className="growth-log" id="plant-cycles" aria-labelledby="growth-title">
      <div className="growth-head"><h2 id="growth-title">Plant cycles</h2><span>3 growth rounds</span></div>
      <div className="growth-tabs" role="group" aria-label="Select plant recipe">
        {crops.map((plant, i) => <button type="button" aria-pressed={cropIndex === i} onClick={() => selectCrop(i)} key={plant.name}>
          <span className={`island-water island-water--${i ? 'rainbow' : 'blue'}`} aria-hidden="true" />{plant.name}
        </button>)}
      </div>
      <div className={compact ? "growth-body growth-body--compact" : "growth-body"}>
        {!compact && <figure><FieldImage file={crop.file} alt={crop.alt} /><figcaption>{crop.location}</figcaption></figure>}
        <div className="growth-notes">
          <div className="growth-recipe"><h3>{cropIndex === 1 ? 'Hidden underwater planter' : compact ? crop.location : crop.water}</h3>
          </div>
          <p>{cropIndex === 1 && count > 0 && count < 3 && 'Return to the seed beside the original KT-4 plant. '}{count > 0 && count < 3 && <strong>Next round · watering {count + 1} of 3. </strong>}{count === 0 && crop.setup && crop.setup + ' '}{count === 4 ? crop.done : count === 3 ? crop.harvest : crop.instruction}</p>
        </div>
      </div>
      {cropIndex === 0 && <fieldset className="growth-plots">
        <legend>Shell plant plots</legend>
        <div>
          {rounds.slice(0, 3).map((round, i) => <label key={i}>
            <input type="radio" name="shell-plot" checked={plot === i} onChange={() => selectBed(i)} />
            <span>Plot {i + 1}</span>
            <small>{round === 4 ? 'Harvested' : round === 3 ? 'Check pod' : round + ' / 3'}</small>
          </label>)}
        </div>
      </fieldset>}
      <div className="growth-record">
        <div className="growth-meter" aria-live="polite">
          <span>{count === 4 ? 'Harvested' : `${watered} of 3 rounds logged`}</span>
          <div aria-hidden="true">{[1, 2, 3].map(n => <i key={n} className={n <= watered ? 'filled' : ''} />)}</div>
        </div>
        <button type="button" className="growth-log-action" onClick={() => record(plot, count === 4 ? 0 : count + 1)}>
          {count === 4 ? 'Start new plant' : count === 3 ? (cropIndex === 0 ? 'Shell found' : 'Mark harvested') : crop.action}
        </button>
        {count > 0 && <div className="growth-actions">
          <button type="button" className="growth-undo" onClick={() => record(plot, count - 1)}>Undo</button>
          {count === 3 && cropIndex === 0 && <button type="button" className="growth-undo" onClick={() => record(plot, 0)}>No shell · replant</button>}
        </div>}
      </div>
      <Link className="growth-link" to={stepLinkHref({ to: BASE + crop.link }, origin)}>
        {crop.guide} <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
}
