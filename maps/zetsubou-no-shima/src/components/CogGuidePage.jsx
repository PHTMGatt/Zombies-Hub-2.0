import React from 'react';
import PlantCycles from './PlantCycles';
import { CollectCog } from './CogRack';
import { BASE, IslandReferenceLink, cogRoutes, FieldPhoto, FieldTitle } from './IslandField';

const photos = {
  1: [['cog-1', 'Pick up the cog on the floor above Lab A.']],
  2: [['blue-water', 'Fill the bucket at the blue-water pool near Lab A.'], ['flak-shell', 'The artillery shell in a mature plant.'], ['flak-cannon', 'Load the shell at the rear of the AA cannon.']],
  3: [['cog-3-shield', 'Hold out the Zombie Shield when the lightning strikes.'], ['cog-3', 'The cog sits on the dock beneath the zipline.']],
};
const smokeSites = [
  ['cog-2-bunker-location', 'Big tree outside the bunker'],
  ['cog-2-lab-a-location', 'Back stairs to the Lab A zipline'],
  ['cog-2-lab-b-location', 'Meteor behind Lab B'],
];

export default function CogGuidePage({ number, title, description, note, steps }) {
  return (
    <div className="zets-detail-page zets-cog-detail-page island-support island-frame">
      <FieldTitle label={`Cog 0${number} · ${cogRoutes[Number(number)-1].place}`} title={title}>{description}</FieldTitle>
      <div className="island-detail-columns">
        <div>
          <div className="island-callout"><strong>{note.label}</strong><p>{note.body}</p></div>
          <ol className="island-procedure">
            {steps.map(step => <li key={step.title}><h3>{step.title}</h3>{step.summary && <p>{step.summary}</p>}{step.details && <ul>{step.details.map(detail => <li key={detail}>{detail}</li>)}</ul>}</li>)}
          </ol>
          <div className="cog-detail-recovery"><CollectCog index={Number(number) - 1} /></div>
        </div>
        <aside className="island-captures" aria-label="Cog locations">
          {photos[number].map(([file, caption]) => <FieldPhoto key={file} file={file} caption={caption} />)}
        </aside>
      </div>
      {number === '2' && <PlantCycles />}
      {number === '2' && <section className="island-landings"><h3>Three smoke trails</h3><div className="island-photo-row">{smokeSites.map(([file, caption]) => <FieldPhoto key={file} file={file} caption={caption} />)}</div></section>}
      <IslandReferenceLink className="island-text-link" to={`${BASE}/cogs`}>← Back to all three cogs</IslandReferenceLink>
    </div>
  );
}
