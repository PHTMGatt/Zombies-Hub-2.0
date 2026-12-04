import React from 'react';
import { Block, Detail, MobTabPage } from '../components/MobTab';
import { detailFor } from '../data/stepDetails';

// Steps 1-3 and every refuel trip: the key, the five parts with what each one needs, the bridge cycle.
export default function Plane() {
  return (
    <MobTabPage title="Plane and bridge trips" layout="plane">
      <Block id="key" title="Warden’s Key" area="key">
        <Detail entry={detailFor('key')} />
      </Block>
      <Block id="parts" title="Five plane parts" area="parts">
        <Detail entry={detailFor('plane')} />
      </Block>
      <Block id="trips" title="Bridge trips" area="trips">
        <Detail entry={detailFor('trip-1')} />
        <Detail entry={detailFor('trip-2')} />
        <Detail entry={detailFor('trip-3')} />
      </Block>
    </MobTabPage>
  );
}
