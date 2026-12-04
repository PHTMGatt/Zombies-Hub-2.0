import React from 'react';
import { Block, Detail, MobTabPage } from '../components/MobTab';
import { detailFor } from '../data/stepDetails';

// Steps 9-12, everything after the third trip: the four prisoner numbers (the page's main attraction),
// the headphone trail, the final flight and the showdown.
export default function Ending() {
  const codes = detailFor('codes');
  const numbers = codes.refs.find((item) => item.label === 'Prisoner numbers').items;
  return (
    <MobTabPage title="Codes and the ending" layout="ending">
      <Block id="codes" title="Afterlife codes" area="codes">
        <ol className="mob-codes" aria-label="Prisoner numbers, any order">
          {numbers.map((number) => <li key={number}>{number}</li>)}
        </ol>
        <Detail entry={codes} order={['how', 'critical', 'problems']} />
      </Block>
      <Block id="audio" title="Audio trail" area="audio">
        <Detail entry={detailFor('audio')} order={['how', 'refs']} />
      </Block>
      <Block id="flight" title="Final Afterlife flight" area="flight">
        <Detail entry={detailFor('flight')} />
      </Block>
      <Block id="showdown" title="Showdown" area="showdown">
        <Detail entry={detailFor('showdown')} order={['refs', 'how']} />
      </Block>
    </MobTabPage>
  );
}
