import React from 'react';
import { Block, Detail, MobTabPage } from '../components/MobTab';
import { detailFor } from '../data/stepDetails';

// Steps 4, 6 and 7: feed the heads, take Hell's Retriever, then the skulls (free Blundergat) and the required spoon.
export default function RetrieverSkulls() {
  return (
    <MobTabPage title="Hell’s Retriever, skulls and spoon" layout="retriever">
      <Block id="heads" title="Cerberus heads" area="heads">
        <Detail entry={detailFor('retriever')} />
      </Block>
      <Block id="skulls" title="Five blue skulls" area="skulls">
        <Detail entry={detailFor('skulls')} order={['how', 'refs', 'problems']} />
      </Block>
      <Block id="spoon" title="The spoon" area="spoon">
        <Detail entry={detailFor('spoon')} />
      </Block>
    </MobTabPage>
  );
}
